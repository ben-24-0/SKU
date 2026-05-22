import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Lazy-loaded GoogleGenAI client to avoid startup crashes if key is initially absent in container.
let aiInstance: GoogleGenAI | null = null;
function getAI(): GoogleGenAI {
  if (!aiInstance) {
    const key = process.env.GEMINI_API_KEY;
    if (!key) {
      throw new Error("GEMINI_API_KEY is not configured in the workspace environments.");
    }
    aiInstance = new GoogleGenAI({
      apiKey: key,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiInstance;
}

// 1. SMART TAGGING ENDPOINT
app.post("/api/tag", async (req, res) => {
  try {
    const { description } = req.body;
    if (!description || typeof description !== "string") {
      res.status(400).json({ error: "Missing 'description' parameter in body." });
      return;
    }

    let tags = ["Household"]; // Default fallback

    try {
      const ai = getAI();
      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: `Categorize this item based on its description: "${description}". Select 1 to 2 fitting tags from this selection: [Tools, Outdoors, Electronics, Kitchen, Garden, Automotive, Party, Sports, Books, Hobby, Household, Clothes, Toys].`,
        config: {
          systemInstruction: "You are a smart tag generator for local neighborhood item lending. Respond with a strictly valid JSON array of strings containing only chosen categories from the list. E.g. [\"Tools\", \"Garden\"]. Do not output markdown, ticks, or comments. Just the raw JSON.",
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.ARRAY,
            items: {
              type: Type.STRING
            }
          }
        }
      });

      const responseText = response.text || "";
      const parsed = JSON.parse(responseText.trim());
      if (Array.isArray(parsed) && parsed.length > 0) {
        tags = parsed;
      }
    } catch (apiErr) {
      console.warn("AI Smart Tagging failed, resorting to static rule categorizer:", apiErr);
      // Fallback rule categorizer
      const descLower = description.toLowerCase();
      const fallbackTags: string[] = [];
      if (descLower.includes("tool") || descLower.includes("drill") || descLower.includes("saw") || descLower.includes("wrench") || descLower.includes("hammer")) {
        fallbackTags.push("Tools");
      }
      if (descLower.includes("camping") || descLower.includes("outdoor") || descLower.includes("tent") || descLower.includes("yard") || descLower.includes("party") || descLower.includes("cool")) {
        fallbackTags.push("Outdoors");
      }
      if (descLower.includes("cook") || descLower.includes("kitchen") || descLower.includes("blend") || descLower.includes("oven") || descLower.includes("pot") || descLower.includes("pan")) {
        fallbackTags.push("Kitchen");
      }
      if (descLower.includes("car") || descLower.includes("vehicle") || descLower.includes("scanner") || descLower.includes("wheel") || descLower.includes("tire")) {
        fallbackTags.push("Automotive");
      }
      if (descLower.includes("phone") || descLower.includes("camera") || descLower.includes("screen") || descLower.includes("electronics") || descLower.includes("charge")) {
        fallbackTags.push("Electronics");
      }
      tags = fallbackTags.length > 0 ? fallbackTags.slice(0, 2) : ["Household"];
    }

    res.json({ tags });
  } catch (error: any) {
    res.status(500).json({ error: error.message || "An error occurred during smart tagging." });
  }
});

// 2. TRUST & MODERATION ENDPOINT
app.post("/api/moderate", async (req, res) => {
  try {
    const { title, description } = req.body;
    if (!title || typeof title !== "string") {
      res.status(400).json({ error: "Missing 'title' parameter." });
      return;
    }

    let approved = true;
    let reason = "Item is certified safe for household lending.";

    try {
      const ai = getAI();
      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: `Evaluate this lended item title: "${title}" and description: "${description || 'No description provided.'}" for safe neighborhood lending. Flag forbidden items like hazardous chemicals, firearms, weapons, illegal substances, drugs, unsafe professional medical devices, extreme pornography, or stolen goods.`,
        config: {
          systemInstruction: "You are a community trust moderator for NeighborShare, where neighbors safely lend home goods to each other. Analyze the item. Return a valid JSON object of the form: {\"approved\": boolean, \"reason\": \"brief explanation of approval/rejection\"}. Be sensible but firm; normal yard equipment, household knives, and standard tools are approved.",
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              approved: { type: Type.BOOLEAN },
              reason: { type: Type.STRING }
            },
            required: ["approved", "reason"]
          }
        }
      });

      const responseText = response.text || "";
      const parsed = JSON.parse(responseText.trim());
      if (parsed && typeof parsed.approved === "boolean") {
        approved = parsed.approved;
        reason = parsed.reason || (approved ? "Passed platform guidelines." : "Item suspended by guidelines.");
      }
    } catch (apiErr) {
      console.warn("AI Trust Moderation failed, resorting to safe baseline rules:", apiErr);
      const combined = `${title.toLowerCase()} ${(description || "").toLowerCase()}`;
      // Rule moderation fallback
      const blacklistedTerms = ["gun", "handgun", "pistol", "rifle", "ammunition", "heroin", "cocaine", "crack", "meth", "marijuana", "drug", "weed", "grenade", "explosive", "dynamite", "acid", "poison", "stolen", "hack"];
      for (const term of blacklistedTerms) {
        if (combined.includes(term)) {
          approved = false;
          reason = `Lending suspended. Content contains sensitive keyword reference "${term}".`;
          break;
        }
      }
    }

    res.json({ approved, reason });
  } catch (error: any) {
    res.status(500).json({ error: error.message || "An error occurred during safety check." });
  }
});

// Setup development or production build streams
async function initServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    // Support modern index routing
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`NeighborShare service running at http://0.0.0.0:${PORT}`);
  });
}

initServer().catch((err) => {
  console.error("Critical error starting NeighborShare workspace server:", err);
});

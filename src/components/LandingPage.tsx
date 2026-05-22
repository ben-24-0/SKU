import React from "react";
import { Wrench, Compass, Share2, Award, Users, ShieldAlert, Sparkles, Flame, CheckCircle } from "lucide-react";

interface LandingPageProps {
  onNavigate: (view: "browser" | "dashboard") => void;
  itemsCount: number;
}

export default function LandingPage({ onNavigate, itemsCount }: LandingPageProps) {
  // Recent savings stories in brutalist style for Kerala
  const savingsStories = [
    { title: "Folding Ladder", saved: "₹1,500", user: "John D.", text: "to clean the high water-tank slab before Monsoon" },
    { title: "Wet & Dry Vacuum", saved: "₹800", user: "Lucy M.", text: "to dry-vacuum car mats after a Kakkanad trip water splash" },
    { title: "Brass Uruli", saved: "₹2,500", user: "Devon S.", text: "to make traditional Payasam for family housewarming" },
  ];

  return (
    <div className="w-full max-w-7xl mx-auto px-4 py-8 animate-fade-in">
      {/* Dynamic Brutallist Hero Announcement Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-12">
        {/* Left Column: Asymmetric Core Pitch (7 cols) */}
        <div className="lg:col-span-8 bg-white neo-border p-6 md:p-10 neo-shadow flex flex-col justify-between" id="hero-pitch">
          <div>
            <div className="inline-flex items-center gap-2 bg-neo-orange text-black font-mono font-bold text-xs px-3 py-1.5 neo-border-sm uppercase tracking-wider mb-6">
              <Flame className="w-4 h-4 text-black animate-bounce" /> സാധനം കയിൽ ഉണ്ടോ? — Kerala Local P2P Loop
            </div>
            
            <h1 className="font-display font-extrabold text-5xl md:text-7xl text-black tracking-tight leading-none mb-6">
              BORROW <span className="text-neo-blue underline decoration-black decoration-4 block md:inline">LOCAL.</span> <br className="hidden md:block"/>
              BUY <span className="bg-neo-yellow px-2 inline-block py-1 neo-border-sm rotate-1 text-black">LESS.</span>
            </h1>

            {/* Malayalam Neobrutallist subtext style banner */}
            <div className="bg-black text-[#FFDE4D] p-3.5 neo-border-sm mb-6 inline-block transform rotate-1">
              <p className="font-display font-black text-xl md:text-2xl tracking-wide uppercase">
                സാധനം കയിൽ ഉണ്ടോ? 🤝
              </p>
              <p className="font-mono text-[10px] text-zinc-300 tracking-widest uppercase mt-1 text-left">
                Sadanam Kayyil Undo? • KERALA'S NEIGHBORHOOD SHARING ECONOMIC PROTOCOL
              </p>
            </div>

            <p className="font-sans text-lg md:text-xl text-zinc-700 max-w-2xl font-medium leading-relaxed mb-8">
              Why spend <strong className="text-black text-xl">₹3,000+</strong> on a vacuum, ladder, or feast Uruli that you will only use once? Swap points, split cash down down the street, or barter directly with your immediate neighborhood circle in Kerala.
            </p>

            {/* Brutalist Hero CTA Group */}
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <button
                id="cta-start-browsing"
                onClick={() => onNavigate("browser")}
                className="bg-neo-yellow-light text-black font-display font-bold text-xl px-8 py-4 neo-border neo-shadow click-press flex items-center justify-center gap-3 hover:bg-neo-yellow"
              >
                <Compass className="w-6 h-6 stroke-[2.5]" /> Start Browsing Local Items
              </button>
              
              <button
                id="cta-dashboard"
                onClick={() => onNavigate("dashboard")}
                className="bg-white text-black font-display font-bold text-xl px-8 py-4 neo-border neo-shadow click-press flex items-center justify-center gap-2 hover:bg-neutral-100"
              >
                <Users className="w-6 h-6" /> Your Dashboard ({itemsCount} listed)
              </button>
            </div>
          </div>

          {/* Quick Platform Statistics banner */}
          <div className="grid grid-cols-3 gap-2 pt-6 neo-border-sm border-t-2 border-dashed border-black">
            <div className="text-center group">
              <p className="font-display font-black text-2xl md:text-4xl text-neo-blue">0.4 km</p>
              <p className="font-mono text-xs font-bold text-zinc-500 uppercase">Avg Distance</p>
            </div>
            <div className="text-center">
              <p className="font-display font-black text-2xl md:text-4xl text-neo-red">2,400+</p>
              <p className="font-mono text-xs font-bold text-zinc-500 uppercase">Handovers Completed</p>
            </div>
            <div className="text-center animate-pulse">
              <p className="font-display font-black text-2xl md:text-4xl text-neo-green">₹0 Fee</p>
              <p className="font-mono text-xs font-bold text-zinc-500 uppercase">Points Economy</p>
            </div>
          </div>
        </div>

        {/* Right Column: Dynamic Interactive Brutalist Illustration Canvas (4 cols) */}
        <div className="lg:col-span-4 bg-neo-blue text-white neo-border p-6 neo-shadow-lg flex flex-col justify-between" id="landing-illustration">
          <div className="space-y-4">
            <div className="bg-black text-white p-3 neo-border-sm font-mono text-sm leading-none flex items-center justify-between">
              <span>sku_system_vibe.sh</span>
              <div className="flex gap-1.5">
                <div className="w-2.5 h-2.5 bg-neo-red neo-border-sm rounded-full"></div>
                <div className="w-2.5 h-2.5 bg-neo-yellow neo-border-sm rounded-full"></div>
                <div className="w-2.5 h-2.5 bg-neo-green neo-border-sm rounded-full"></div>
              </div>
            </div>

            <div className="bg-neo-cream text-black p-4 neo-border-sm neo-shadow-sm space-y-3">
              <h3 className="font-display font-extrabold text-lg uppercase tracking-tight">
                🗲 Trust & Moderation
              </h3>
              <p className="font-sans text-xs font-medium text-zinc-600">
                AI scans listings instantly to suspend hazardous substances or prohibited items before they reach the local feed.
              </p>
              <div className="flex gap-2 items-center text-xs font-mono font-bold bg-white p-1.5 neo-border-sm">
                <CheckCircle className="w-4 h-4 text-neo-green stroke-[3]" />
                <span>Auto-Moderation Live</span>
              </div>
            </div>

            <div className="bg-neo-yellow text-black p-4 neo-border-sm neo-shadow-sm space-y-2">
              <h3 className="font-display font-extrabold text-lg uppercase tracking-tight">
                🏷️ AI Smart Tagging
              </h3>
              <p className="font-sans text-xs font-medium text-zinc-700">
                Type raw descriptions like "clamping steel coconut scraper with vacuum base" and Gemini auto-assigns tags like <span className="font-mono font-bold">[Kitchen]</span> or <span className="font-mono font-bold">[Traditional]</span>.
              </p>
            </div>
          </div>

          {/* Large Abstract Geometric Vector Art element */}
          <div className="relative border-4 border-black p-6 bg-neo-yellow-light text-black font-display font-extrabold text-center neo-shadow mt-6 space-y-4">
            <span className="block text-sm font-mono font-bold uppercase tracking-wider text-neo-blue text-left">
              ★ LOCAL KERALA ACTIVE NODES ★
            </span>
            <div className="flex justify-center">
              <div className="w-20 h-20 bg-neo-red neo-border rounded-full flex items-center justify-center animate-spin-slow">
                <Wrench className="w-10 h-10 text-white" />
              </div>
            </div>
            <p className="text-xl leading-none font-black uppercase text-center mt-2 font-display">
              ഉപകരണങ്ങൾ പങ്കിടാം, പണം ലാഭിക്കാം.
            </p>
          </div>
        </div>
      </div>

      {/* Dynamic Community Real-time Action ticker feed */}
      <h2 className="font-display font-extrabold text-3xl uppercase mb-6 tracking-tight flex items-center gap-3">
        <Sparkles className="w-8 h-8 text-neo-orange animate-bounce" /> Live Household Savings in Kerala
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        {savingsStories.map((story, idx) => (
          <div 
            key={idx}
            className={`p-6 neo-border neo-shadow bg-white hover:translate-x-1 hover:translate-y-1 hover:shadow-[2px_2px_0px_0px_#000] transition-all`}
          >
            <div className="flex justify-between items-start mb-4">
              <span className="font-mono text-xs font-black px-2 py-1 bg-neo-cream text-black neo-border-sm select-none">
                {story.title}
              </span>
              <span className="font-display font-black text-xl bg-neo-green text-white px-2 py-0.5 neo-border-sm text-center">
                Saved {story.saved}
              </span>
            </div>
            <p className="font-sans font-bold text-zinc-800 text-sm">
              &ldquo;Borrowed this {story.text} instead of paying commercial rental store markup. Smooth handoff!&rdquo;
            </p>
            <div className="mt-4 flex items-center gap-2">
              <div className="w-6 h-6 rounded-full bg-neo-blue neo-border-sm text-[10px] text-white flex items-center justify-center font-bold">
                {idx + 1}
              </div>
              <span className="font-mono text-xs font-bold text-zinc-500">Shared by {story.user}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Bottom Explainer: The Golden Triangle Rules */}
      <div className="bg-neo-dark text-white p-6 md:p-10 neo-border neo-shadow-lg grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <div className="w-12 h-12 bg-neo-yellow text-black neo-border font-display font-black text-2xl flex items-center justify-center mb-4 neo-shadow-sm">
            1
          </div>
          <h3 className="font-display font-black text-xl uppercase mb-2 text-neo-yellow-light">
            LIST WITH AUTO-TAGS
          </h3>
          <p className="font-sans text-sm text-zinc-300">
            Take a snap of that spare vacuum, double-sided ladder or bronze Uruli. Describe it briefly & our AI automatically filters and tags it correctly.
          </p>
        </div>

        <div>
          <div className="w-12 h-12 bg-neo-blue-light text-white neo-border font-display font-black text-2xl flex items-center justify-center mb-4 neo-shadow-sm">
            2
          </div>
          <h3 className="font-display font-black text-xl uppercase mb-2 text-neo-blue-light">
            ACCUMULATE TRUST POINTS
          </h3>
          <p className="font-sans text-sm text-zinc-300">
            Earn 10 points every time you safely lend out. Spend points to request specialized gear. Zero mandatory money transfers needed.
          </p>
        </div>

        <div>
          <div className="w-12 h-12 bg-neo-green text-white neo-border font-display font-black text-2xl flex items-center justify-center mb-4 neo-shadow-sm">
            3
          </div>
          <h3 className="font-display font-black text-xl uppercase mb-2 text-neo-green">
            SAFE LOCAL HANDOFF
          </h3>
          <p className="font-sans text-sm text-zinc-300">
            Chat inside our local interface, decide a handover spot (or coordinate porch lockbox), and check items out in a single tap.
          </p>
        </div>
      </div>
    </div>
  );
}

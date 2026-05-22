import React, { useState, useEffect } from "react";
import { 
  Search, 
  Filter, 
  MapPin, 
  Calendar, 
  MessageSquare, 
  User, 
  Plus, 
  Check, 
  AlertCircle, 
  TrendingUp, 
  Award, 
  ArrowLeft, 
  Star, 
  Smile, 
  Sparkles, 
  Compass, 
  Flame, 
  History, 
  CheckCircle,
  HelpCircle,
  Send,
  X,
  Coins
} from "lucide-react";
import { Item, BorrowRequest, PointsLedger, ChatMessage, CommunityRequest } from "./types";
import { INITIAL_ITEMS, INITIAL_BORROWS, INITIAL_LEDGERS, CATEGORIES } from "./data";
import LandingPage from "./components/LandingPage";

export default function App() {
  // Navigation State: "landing" | "browser" | "dashboard" | "profile"
  const [currentView, setCurrentView] = useState<"landing" | "browser" | "dashboard" | "profile">("landing");
  
  // Master lists in state with localStorage persistence
  const [items, setItems] = useState<Item[]>(() => {
    const saved = localStorage.getItem("kerala_grid_items");
    return saved ? JSON.parse(saved) : INITIAL_ITEMS;
  });
  const [borrows, setBorrows] = useState<BorrowRequest[]>(() => {
    const saved = localStorage.getItem("kerala_grid_borrows");
    return saved ? JSON.parse(saved) : INITIAL_BORROWS;
  });
  const [ledgers, setLedgers] = useState<PointsLedger[]>(() => {
    const saved = localStorage.getItem("kerala_grid_ledgers");
    return saved ? JSON.parse(saved) : INITIAL_LEDGERS;
  });

  // Community user requests (Wanted items: "സാധനം വേണം" or Sadanam Venam)
  const [communityRequests, setCommunityRequests] = useState<CommunityRequest[]>(() => {
    const saved = localStorage.getItem("kerala_grid_requests");
    const defaultRequests = [
      {
        id: "req-1",
        title: "Heavy Duty Garden Hose (20 meters)",
        description: "Need to wash front veranda and water curry leaves before monsoon hits Cochin. Happy to trade for homemade mango pickle or pay points.",
        category: "Garden",
        requesterName: "Megha K.",
        requestedDate: "Today",
        urgency: "Urgent",
        preferredExchange: "Barter",
        location: "Kadavanthra, Kochi (0.4 km away)",
        offersReceived: 1
      },
      {
        id: "req-2",
        title: "Traditional Jackfruit Cutter Knife (പ്ലാച്ചേക്കത്തി)",
        description: "Got a huge Varikka Chakka from the backyard tree, but normal kitchen knives are not strong enough. Need for just 1 day.",
        category: "Traditional",
        requesterName: "Madhavan Nair",
        requestedDate: "Yesterday",
        urgency: "Moderate",
        preferredExchange: "Points",
        location: "Thripunithura, Kochi (0.8 km away)",
        offersReceived: 0
      }
    ];
    return saved ? JSON.parse(saved) : defaultRequests;
  });
  
  // User balance details
  const [userPoints, setUserPoints] = useState<number>(() => {
    const saved = localStorage.getItem("kerala_grid_points");
    return saved ? Number(saved) : 12;
  });
  const maxPoints = 30; // matching 12/30 in mockup ticker

  // Dynamic profile configurations
  const [userAvatar, setUserAvatar] = useState<string>(() => {
    const saved = localStorage.getItem("kerala_grid_avatar");
    return saved || "https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fm.media-amazon.com%2Fimages%2FM%2FMV5BMjQ1MGExYTYtYjdkMi00MTg2LTlhZjktODhmNjI4ZTk2ZGM0XkEyXkFqcGc%40._V1_QL75_UX389_.jpg&f=1&nofb=1&ipt=84f4a3bc33d1aaf874eab453336dc5c0b2288f720634e86bc4270befbaf62874";
  });
  const [editingPhotoItemId, setEditingPhotoItemId] = useState<string | null>(null);
  const [tempItemImageUrl, setTempItemImageUrl] = useState<string>("");
  const [reqFormImage, setReqFormImage] = useState<string>("");

  // Sync state with localStorage
  useEffect(() => {
    localStorage.setItem("kerala_grid_items", JSON.stringify(items));
  }, [items]);

  useEffect(() => {
    localStorage.setItem("kerala_grid_borrows", JSON.stringify(borrows));
  }, [borrows]);

  useEffect(() => {
    localStorage.setItem("kerala_grid_ledgers", JSON.stringify(ledgers));
  }, [ledgers]);

  useEffect(() => {
    localStorage.setItem("kerala_grid_requests", JSON.stringify(communityRequests));
  }, [communityRequests]);

  useEffect(() => {
    localStorage.setItem("kerala_grid_points", String(userPoints));
  }, [userPoints]);

  useEffect(() => {
    localStorage.setItem("kerala_grid_avatar", userAvatar);
  }, [userAvatar]);

  // Single Item details overlay
  const [selectedItem, setSelectedItem] = useState<Item | null>(null);

  // Filter States
  const [searchQuery, setSearchQuery] = useState("");
  const [distanceFilter, setDistanceFilter] = useState<number>(15);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedPaymentTypes, setSelectedPaymentTypes] = useState<string[]>(["Points", "Barter", "Cash"]);

  // Multi-day calendar checkout simulator state (for detail page)
  const [selectedDates, setSelectedDates] = useState<number[]>([15, 16]); // standard days checked
  const [isLendingModalOpen, setIsLendingModalOpen] = useState(false);

  // Lend Item Form
  const [newItemTitle, setNewItemTitle] = useState("");
  const [newItemDesc, setNewItemDesc] = useState("");
  const [newItemPriceValue, setNewItemPriceValue] = useState("");
  const [newItemType, setNewItemType] = useState<"Points" | "Barter" | "Cash">("Points");
  const [newItemImage, setNewItemImage] = useState("https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&q=80&w=400");
  const [newItemCondition, setNewItemCondition] = useState("Excellent");
  const [newItemLocation, setNewItemLocation] = useState("Kadavanthra, Kochi (0.3 km)");

  // State for Placing a Request (Sadanam Venam!)
  const [reqFormTitle, setReqFormTitle] = useState("");
  const [reqFormDesc, setReqFormDesc] = useState("");
  const [reqFormCategory, setReqFormCategory] = useState("Household");
  const [reqFormUrgency, setReqFormUrgency] = useState<"Urgent" | "Moderate" | "Flexible">("Moderate");
  const [reqFormExchange, setReqFormExchange] = useState<"Points" | "Barter" | "Cash" | "Any">("Points");
  
  // Form AI metadata states
  const [newItemTags, setNewItemTags] = useState<string[]>([]);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [moderationResult, setModerationResult] = useState<{ approved: boolean; reason: string } | null>(null);
  const [toastMessage, setToastMessage] = useState<{ text: string, type: "success" | "error" | "info" } | null>(null);

  // Chat interface simulator inside Detail Page
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
    { id: "1", sender: "owner", text: "Hey! Let me know which hours you want this item. Keys can be left in the mailbox lockbox.", timestamp: "9:15 AM" },
  ]);
  const [chatInput, setChatInput] = useState("");

  const showToast = (text: string, type: "success" | "error" | "info" = "info") => {
    setToastMessage({ text, type });
    setTimeout(() => {
      setToastMessage(null);
    }, 5000);
  };

  const handleCompleteLease = (borrowId: string, itemTitle: string) => {
    setBorrows(prev => prev.filter(b => b.id !== borrowId));
    setUserPoints(prev => Math.min(prev + 10, maxPoints));
    setLedgers(prev => [
      {
        id: `ledger-${Date.now()}`,
        type: "Earn",
        description: `Lease completed: "${itemTitle}" returned cleanly by neighbor`,
        points: 10,
        date: "Just Now"
      },
      ...prev
    ]);
    showToast(`🎉 Lease completed! "${itemTitle}" returned. You earned +10 points!`, "success");
  };

  const handleRemoveListing = (itemId: string, itemTitle: string) => {
    setItems(prev => prev.filter(i => i.id !== itemId));
    showToast(`Removed listed item "${itemTitle}" from regional directory.`, "info");
  };

  const handleUpdateItemImage = (itemId: string, newImageUrl: string) => {
    setItems(prev => prev.map(item => {
      if (item.id === itemId) {
        return { ...item, image: newImageUrl };
      }
      return item;
    }));
    showToast("Listing photo updated successfully!", "success");
  };

  const handleUpdateProfileAvatar = (newAvatarUrl: string) => {
    setUserAvatar(newAvatarUrl);
    // Also update any of the user's active items that reference their old avatar
    setItems(prev => prev.map(item => {
      if (item.ownerName.includes("Meesha") || item.ownerName.includes("You")) {
        return { ...item, ownerAvatar: newAvatarUrl };
      }
      return item;
    }));
    showToast("Profile photo updated successfully!", "success");
  };

  const handleCancelWishRequest = (requestId: string, itemTitle: string) => {
    setCommunityRequests(prev => prev.filter(r => r.id !== requestId));
    showToast(`Wish request for "${itemTitle}" withdrawn from Kerala grid.`, "info");
  };

  const handleCreateCommunityRequest = (title: string, desc: string, category: string, urgency: "Urgent" | "Moderate" | "Flexible", exchange: "Points" | "Barter" | "Cash" | "Any", imgUrl?: string) => {
    if (!title.trim()) {
      showToast("Please specify the item you are searching for!", "error");
      return;
    }

    const newRequest: CommunityRequest = {
      id: `req-${Date.now()}`,
      title: title.trim(),
      description: desc.trim() || `Urgent requirement for ${title.trim()} in Kochi local neighborhood.`,
      category: category,
      requesterName: "Meesha Madavan (You)",
      requestedDate: "Just Now",
      urgency: urgency,
      preferredExchange: exchange,
      location: "Kadavanthra, Kochi (0.3 km away)",
      offersReceived: 0,
      image: imgUrl?.trim() || undefined
    };

    setCommunityRequests([newRequest, ...communityRequests]);
    showToast(`Your request for "${title.trim()}" has been posted to SKU network!`, "success");
    // clear request states
    setReqFormTitle("");
    setReqFormDesc("");
    setReqFormImage("");
    setCurrentView("dashboard");
  };

  const handleFulfillRequest = (requestId: string, itemTitle: string) => {
    setCommunityRequests(prev => prev.map(req => {
      if (req.id === requestId) {
        return { ...req, offersReceived: req.offersReceived + 1 };
      }
      return req;
    }));
    showToast(`🎉 You offered your "${itemTitle}"! A message draft was generated for coordination. Points Ledger unlocked (+10 pts)`, "success");
    setUserPoints(prev => Math.min(prev + 10, maxPoints));
    
    // Add points transaction to ledger
    setLedgers(prev => [
      {
        id: `ledger-${Date.now()}`,
        type: "Earn",
        description: `Offered item to fulfill "${itemTitle}" request`,
        points: 10,
        date: "Just Now"
      },
      ...prev
    ]);
  };

  // Run initial AI moderation or tag logic hints for premium prototype feel
  useEffect(() => {
    showToast("SKU (സാധനം കയിൽ ഉണ്ടോ?) — അയൽക്കൂട്ടം local protocol active. Welcome back, Meesha Madavan!", "success");
  }, []);

  // Check if item has an accurate provided image (Kerala traditional items)
  const isAccurateItem = (item: Item) => {
    const accurateImageUrls = [
      "https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcTbj7dgO9Oxg8JgigKbklgIr4fNh7ZQFs73wPz3ER1u6ddeA7C6QFgfFkZgzsTu",
      "https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcTzAaAyPuPcu6AxkG-Ne5SdbXasiYROcmB7kHtdeQYyLGu7X-Kt7XeNM0Zr2IvW",
      "https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcT0w2G7sFtTT2VeIakEK4BXMFFkVUQi9prwwTHhnozyQ7N1a82OKUMSn9kQnV6p",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTbBwVY-cV2iw2rpklG5g5G1Rzf5PhNMVTw48BNXrmd5jbhVc7pnuUM2lAChN92",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTUjTcnZBw0UPBdmZ66XVJSMiFM6TGDpRFMs9bFRK1INhZWbn8vLL9tsuxxNmpk",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSa9PZzTHkMpF32fJ13DrVO_vqlKEfwE6Zk0DR3GXDR4bbALr5UJJRbCpChhm3V",
      "https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcT6MJ1HIQbTJ41QSMyHZTqbiFSEHEHm0IhEr8cRYtfWyytSnh0x8QjDWjpYOY6b"
    ];
    return accurateImageUrls.includes(item.image) || item.image.includes("encrypted-tbn");
  };

  // Filter computation logic
  const filteredItems = items.filter(item => {
    const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          item.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === "All" || item.category === selectedCategory;
    const matchesDistance = item.distance <= distanceFilter;
    const matchesPayment = selectedPaymentTypes.includes(item.type);
    
    return matchesSearch && matchesCategory && matchesDistance && matchesPayment;
  }).sort((a, b) => {
    const aAcc = isAccurateItem(a) ? 1 : 0;
    const bAcc = isAccurateItem(b) ? 1 : 0;
    // Prioritize accurate images, then retain original ordering/id
    return bAcc - aAcc;
  });

  const handleTogglePaymentType = (type: string) => {
    if (selectedPaymentTypes.includes(type)) {
      if (selectedPaymentTypes.length > 1) {
        setSelectedPaymentTypes(selectedPaymentTypes.filter(t => t !== type));
      } else {
        showToast("Please keep at least one exchange medium selected", "info");
      }
    } else {
      setSelectedPaymentTypes([...selectedPaymentTypes, type]);
    }
  };

  // Perform Gemini AI auto-tagging and moderation concurrently
  const handleAIAnalyzeItem = async () => {
    if (!newItemTitle || !newItemDesc) {
      showToast("Please fill in both the Title and Description so Gemini can process tags & safety metrics.", "info");
      return;
    }

    setIsAnalyzing(true);
    setModerationResult(null);
    setNewItemTags([]);

    try {
      // 1. Fetch category tags
      const tagResponse = await fetch("/api/tag", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ description: newItemDesc }),
      });
      const tagData = await tagResponse.json();

      // 2. Fetch safety moderation flag
      const modResponse = await fetch("/api/moderate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: newItemTitle, description: newItemDesc }),
      });
      const modData = await modResponse.json();

      setIsAnalyzing(false);

      if (tagData.tags) {
        setNewItemTags(tagData.tags);
      }
      
      if (modData) {
        setModerationResult({ approved: modData.approved, reason: modData.reason });
        if (modData.approved) {
          showToast("Gemini successfully analyzed & approved item content for local feed!", "success");
        } else {
          showToast(`Gemini Moderation Flagged: ${modData.reason}`, "error");
        }
      }
    } catch (err) {
      setIsAnalyzing(false);
      console.error("AI microservices error:", err);
      showToast("Could not contact server API. Applied standard rules fallback.", "info");
      // Fallback
      setNewItemTags(["Tools"]);
      setModerationResult({ approved: true, reason: "Local safety bypass used." });
    }
  };

  // List Item Form submit
  const handleCreateListing = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newItemTitle || !newItemDesc) {
      showToast("Title and Description can't be empty.", "error");
      return;
    }

    // Auto-analyze if user forgot to execute AI preview
    const finalTags = newItemTags.length > 0 ? newItemTags : ["Household"];
    const finalApproved = moderationResult ? moderationResult.approved : true;
    const finalReason = moderationResult ? moderationResult.reason : "Verified safely listing on neighborhood grid.";

    if (!finalApproved) {
      showToast("This item has been flagged by safety guidelines and cannot be shared.", "error");
      return;
    }

    const priceLabel = newItemPriceValue ? newItemPriceValue : (newItemType === "Points" ? "10 pts" : newItemType === "Barter" ? "Barter" : "$10/day");

    const listedItem: Item = {
      id: `item-${Date.now()}`,
      title: newItemTitle,
      description: newItemDesc,
      ownerName: "Meesha Madavan (You)",
      ownerAvatar: userAvatar,
      ownerRating: 5.0,
      ownerRatingCount: 1,
      distance: 0.1,
      price: priceLabel,
      type: newItemType,
      category: finalTags[0] || "Household",
      image: newItemImage,
      available: true,
      location: newItemLocation,
      condition: newItemCondition,
      trustMetrics: finalReason
    };

    setItems([listedItem, ...items]);
    setIsLendingModalOpen(false);
    
    // Add point system bonus
    setUserPoints(prev => Math.min(maxPoints, prev + 5));
    setLedgers([
      {
        id: `ledger-${Date.now()}`,
        type: "Earn",
        description: `Listed new item: ${newItemTitle}`,
        points: 5,
        date: "Just now"
      },
      ...ledgers
    ]);

    showToast(`"${newItemTitle}" is now live on NeighborShare maps! +5 Points bonus!`, "success");

    // Clear form states
    setNewItemTitle("");
    setNewItemDesc("");
    setNewItemPriceValue("");
    setNewItemTags([]);
    setModerationResult(null);
  };

  // Submit borrow request
  const handleRequestBorrow = (item: Item) => {
    const borrowTypeCost = item.type === "Points" ? parseInt(item.price) || 10 : 0;
    
    if (item.type === "Points" && userPoints < borrowTypeCost) {
      showToast(`Insufficient Points balance! You need ${borrowTypeCost} pts, but you currently have ${userPoints} pts. Earn points by listing or lending out items!`, "error");
      return;
    }

    // Deduct points
    if (item.type === "Points") {
      setUserPoints(prev => Math.max(0, prev - borrowTypeCost));
      setLedgers([
        {
          id: `ledger-${Date.now()}`,
          type: "Spend",
          description: `Requested borrow for "${item.title}"`,
          points: borrowTypeCost,
          date: "Just now"
        },
        ...ledgers
      ]);
    }

    const newBorrow: BorrowRequest = {
      id: `borrow-${Date.now()}`,
      itemId: item.id,
      itemTitle: item.title,
      itemImage: item.image,
      ownerName: item.ownerName,
      type: item.type,
      price: item.price,
      startDate: `2026-05-${selectedDates[0] || 25}`,
      endDate: `2026-05-${selectedDates[selectedDates.length - 1] || 26}`,
      status: "Approved", // Instant approval system for P2P local prototype
      progress: 0,
      remainingTime: "Lending Starts Today"
    };

    setBorrows([newBorrow, ...borrows]);
    setSelectedItem(null); // close detail page
    setCurrentView("dashboard");
    showToast(`Borrow request sent to ${item.ownerName}! Checked out instantly.`, "success");
  };

  // Send a custom message inside the detail page
  const handleSendChatMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;

    const userMessage: ChatMessage = {
      id: `chat-${Date.now()}`,
      sender: "user",
      text: chatInput,
      timestamp: "Just now"
    };

    setChatMessages(prev => [...prev, userMessage]);
    setChatInput("");

    // Simulate owner response with a slight delay
    setTimeout(() => {
      setChatMessages(prev => [...prev, {
        id: `chat-reply-${Date.now()}`,
        sender: "owner",
        text: `Got your request! Yes, that works perfectly. I will make sure the lockbox code is sent to you by afternoon. Looking forward to lending it!`,
        timestamp: "Just now"
      }]);
    }, 1500);
  };

  // Preset images helper
  const imageSelections = [
    { title: "Tools / Hardware", url: "https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&q=80&w=400" },
    { title: "Gardening Tool", url: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&q=80&w=400" },
    { title: "Kitchen Electronics", url: "https://images.unsplash.com/photo-1578643463396-0997cb5328c1?auto=format&fit=crop&q=80&w=400" },
    { title: "Outdoors / Camp", url: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&q=80&w=400" },
    { title: "OBD Scanner Auto", url: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=400" },
    { title: "Backyard Screen", url: "https://images.unsplash.com/photo-1535016120720-40c646be5580?auto=format&fit=crop&q=80&w=400" },
  ];

  return (
    <div className="min-h-screen bg-[#F4EFEA] font-sans text-black overflow-x-hidden flex flex-col selection:bg-neo-yellow">
      
      {/* GLOBAL NOTIFICATION DUST TOAST */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 animate-bounce-short">
          <div className={`p-4 neo-border neo-shadow uppercase font-mono font-black text-xs flex items-center gap-3 ${
            toastMessage.type === "success" ? "bg-neo-green text-white" :
            toastMessage.type === "error" ? "bg-neo-red text-white" : "bg-neo-yellow text-black"
          }`}>
            <AlertCircle className="w-5 h-5 flex-shrink-0" />
            <span>{toastMessage.text}</span>
            <button onClick={() => setToastMessage(null)} className="ml-2 hover:opacity-75 font-bold">×</button>
          </div>
        </div>
      )}

      {/* TOP NAVIGATION HEADER */}
      <header className="border-b-4 border-black bg-neo-orange flex flex-col md:flex-row items-center justify-between px-6 py-4 md:py-0 md:h-20 shadow-[0_4px_0_0_#000] z-20 gap-4">
        <div className="flex flex-col sm:flex-row items-center gap-4 w-full md:w-auto">
          {/* Stark Brutalist Brand Badge with Malayalam title */}
          <div 
            onClick={() => { setCurrentView("landing"); setSelectedItem(null); }} 
            className="bg-black text-[#F4EFEA] px-5 py-2 border-2 border-black transform -rotate-1 shadow-[4px_4px_0_0_#000] cursor-pointer inline-block select-none group"
          >
            <h1 className="text-2xl md:text-3xl font-black tracking-tighter uppercase font-display flex items-baseline gap-2">
              <span className="text-neo-yellow font-black">SKU</span> 
              <span className="text-[10px] md:text-xs bg-neo-blue text-white py-0.5 px-1.5 font-display font-bold border border-white tracking-normal normal-case">
                സാധനം കയിൽ ഉണ്ടോ?
              </span>
            </h1>
          </div>

          <div className="flex gap-2 w-full sm:w-auto justify-center">
            <button 
              onClick={() => { setCurrentView("browser"); setSelectedItem(null); }}
              className={`border-4 border-black px-4 py-2 font-display font-black uppercase text-xs neo-shadow-sm click-press ${
                currentView === "browser" ? "bg-neo-blue text-white" : "bg-white text-black"
              }`}
            >
              ★ Browse Feed
            </button>
            <button 
              onClick={() => { setCurrentView("dashboard"); setSelectedItem(null); }}
              className={`border-4 border-black px-4 py-2 font-display font-black uppercase text-xs neo-shadow-sm click-press ${
                currentView === "dashboard" ? "bg-neo-yellow-light text-black" : "bg-white text-black"
              }`}
            >
              ⚡ Dashboard
            </button>
          </div>
        </div>

        {/* Global Statistics ticker widgets */}
        <div className="flex items-center flex-wrap gap-4 self-stretch md:self-auto justify-between md:justify-end w-full md:w-auto">
          <div className="bg-white border-4 border-black px-4 py-1.5 flex items-center gap-2.5 shadow-[4px_4px_0_0_#000]">
            <Coins className="w-5 h-5 text-neo-orange stroke-[2.5]" />
            <span className="font-mono font-black uppercase text-xs text-zinc-600">Points Pool:</span>
            <span className="text-lg font-black bg-neo-cream px-1.5 py-0.5 neo-border-sm">{userPoints} / {maxPoints}</span>
          </div>

          <button 
            onClick={() => setIsLendingModalOpen(true)}
            className="bg-neo-green text-white font-display font-bold text-xs px-4 py-3 border-4 border-black shadow-[4px_4px_0_0_#000] hover:bg-emerald-600 active:translate-x-1 active:translate-y-1 active:shadow-none transition-all flex items-center gap-1"
          >
            <Plus className="w-4 h-4 text-white stroke-[3]" /> LEND AN ITEM
          </button>

          {/* User Profile Navigation Button */}
          <div 
            onClick={() => { setCurrentView("profile"); setSelectedItem(null); }}
            className={`flex items-center gap-2 border-4 border-black p-1 pr-3 bg-white hover:bg-zinc-100 cursor-pointer select-none shadow-[4px_4px_0_0_#000] active:translate-y-0.5 active:shadow-[2px_2px_0_0_#000] transition-all shrink-0 ${
              currentView === "profile" ? "bg-neo-yellow" : ""
            }`}
            title="View Profile (Meesha Madavan)"
          >
            <img 
              src={userAvatar} 
              alt="Meesha" 
              onError={(e) => {
                e.currentTarget.src = "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200";
              }}
              className="w-10 h-10 object-cover border-2 border-black"
              referrerPolicy="no-referrer"
            />
            <div className="hidden sm:block text-left select-none">
              <p className="font-mono font-black text-[10px] uppercase leading-none text-zinc-800">Meesha Madavan</p>
              <p className="font-mono text-[8px] text-zinc-500 uppercase font-bold mt-1">⭐ 5.0 Rating</p>
            </div>
          </div>
        </div>
      </header>

      {/* 4 CORE VIEWS CONTAINER */}
      <main className="flex-grow">
        
        {/* SELECTED DETAILED VIEW CONTENT (Borrower Detail Page) */}
        {selectedItem ? (
          <div className="w-full max-w-7xl mx-auto px-4 py-8 animate-fade-in" id="borrower-detail-page">
            
            {/* Nav Back Header */}
            <div className="mb-6 flex flex-wrap gap-2 items-center justify-between">
              <button 
                onClick={() => setSelectedItem(null)}
                className="bg-white border-4 border-black px-4 py-2 font-display font-black text-sm uppercase flex items-center gap-2 neo-shadow click-press"
              >
                <ArrowLeft className="w-5 h-5 stroke-[2.5]" /> Back to Feed
              </button>

              <div className="inline-flex gap-2 font-mono text-xs font-bold leading-none uppercase bg-white px-3 py-2 neo-border neo-shadow">
                <span className="text-zinc-500">Node Location:</span>
                <span className="text-black">{selectedItem.location}</span>
              </div>
            </div>

            {/* Stark Layout Grid (Owner, Calendar details, Item image) */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              
              {/* Box 1: Product View Box (5 rows) */}
              <div className="lg:col-span-5 bg-white neo-border p-6 neo-shadow">
                <div className="relative aspect-video bg-zinc-200 border-4 border-black mb-6 overflow-hidden">
                  <img 
                    src={selectedItem.image} 
                    alt={selectedItem.title} 
                    className="w-full h-full object-cover"
                  />
                  <div className={`absolute top-3 right-3 border-2 border-black px-3 py-1 font-mono font-black text-xs uppercase ${
                    selectedItem.type === "Points" ? "bg-neo-yellow text-black" :
                    selectedItem.type === "Barter" ? "bg-neo-blue text-white" : "bg-neo-green text-white"
                  }`}>
                    {selectedItem.price}
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex gap-2 items-center">
                    <span className="font-mono text-xs font-bold px-2.5 py-1 bg-neo-yellow-light uppercase neo-border-sm text-black">
                      {selectedItem.category}
                    </span>
                    <span className="font-mono text-xs font-bold text-zinc-500 flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5" /> {selectedItem.distance} km away
                    </span>
                  </div>

                  <h2 className="font-display font-black text-3xl md:text-4xl text-black">
                    {selectedItem.title}
                  </h2>

                  <p className="font-sans text-sm md:text-base text-zinc-700 leading-relaxed font-medium">
                    {selectedItem.description}
                  </p>

                  <div className="bg-neo-cream p-4 neo-border-sm mt-4 space-y-2">
                    <h4 className="font-display font-extrabold text-xs uppercase text-zinc-500 tracking-wider">
                      ★ Safety, Trust & Local Host Status
                    </h4>
                    <p className="font-mono text-xs font-black text-zinc-800 flex items-center gap-1">
                      <CheckCircle className="w-4 h-4 text-neo-green stroke-[3]" /> {selectedItem.trustMetrics}
                    </p>
                    <p className="font-sans text-xs text-zinc-500">
                      Standard P2P handovers require verifying your active identity match inside the profile dashboard.
                    </p>
                  </div>
                </div>
              </div>

              {/* Box 2: Owner profile, Calendar date booking & Checkout action (4 rows) */}
              <div className="lg:col-span-4 bg-white neo-border p-6 neo-shadow space-y-6">
                
                {/* Owner Info Block */}
                <div>
                  <h3 className="font-display font-black text-lg uppercase bg-neo-blue text-white px-2 inline-block py-0.5 mb-3">
                    Owner Profile
                  </h3>
                  
                  <div className="flex items-center gap-3.5 p-3 bg-neo-cream neo-border-sm">
                    <img 
                      src={selectedItem.ownerName.includes("Meesha") || selectedItem.ownerName.includes("You") ? userAvatar : selectedItem.ownerAvatar} 
                      alt={selectedItem.ownerName} 
                      className="w-12 h-12 rounded-none neo-border object-cover"
                    />
                    <div>
                      <p className="font-display font-black text-base text-black">{selectedItem.ownerName}</p>
                      <div className="flex items-center gap-1 mt-0.5">
                        <Star className="w-4 h-4 fill-neo-yellow text-black shrink-0" />
                        <span className="font-mono text-xs font-black text-zinc-800">{selectedItem.ownerRating}</span>
                        <span className="text-xs text-zinc-400">({selectedItem.ownerRatingCount} handovers)</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Brutalist Calendar Booking component */}
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <h3 className="font-display font-black text-lg uppercase bg-neo-red text-white px-2 inline-block py-0.5">
                      Calendar Block
                    </h3>
                    <span className="font-mono font-bold text-xs text-zinc-500 uppercase">May 2026</span>
                  </div>

                  <p className="font-sans text-xs text-zinc-500 mb-3">
                    Click days to select your borrowing period. Double borders represent available calendar days.
                  </p>

                  {/* Calendar Matrix grid */}
                  <div className="grid grid-cols-7 gap-1.5 text-center font-mono">
                    {/* Days Headings */}
                    {["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map(day => (
                      <div key={day} className="text-[10px] font-black uppercase text-zinc-400 py-1">{day}</div>
                    ))}
                    
                    {/* Padding offsets */}
                    {Array.from({ length: 5 }).map((_, i) => (
                      <div key={`offset-${i}`} className="p-2 opacity-10"></div>
                    ))}

                    {/* Numeric Days */}
                    {Array.from({ length: 16 }).map((_, idx) => {
                      const dayNumber = idx + 1;
                      const isSelected = selectedDates.includes(dayNumber);
                      return (
                        <button
                          key={`day-${dayNumber}`}
                          onClick={() => {
                            if (selectedDates.includes(dayNumber)) {
                              setSelectedDates(selectedDates.filter(d => d !== dayNumber));
                            } else {
                              setSelectedDates([...selectedDates, dayNumber].sort((a,b)=>a-b));
                            }
                          }}
                          className={`p-2 neo-border-sm text-xs font-bold leading-none select-none transition-colors ${
                            isSelected 
                              ? "bg-neo-blue text-white" 
                              : "bg-white text-zinc-700 hover:bg-neo-yellow-light"
                          }`}
                        >
                          {dayNumber}
                        </button>
                      );
                    })}
                  </div>

                  {/* Date summary badge */}
                  {selectedDates.length > 0 && (
                    <div className="bg-neo-yellow text-black font-mono font-bold text-xs p-2.5 neo-border-md mt-4 flex items-center justify-between">
                      <span>Borrowing Period:</span>
                      <span className="bg-white px-2 py-0.5 neo-border-sm">
                        May {selectedDates[0]} → May {selectedDates[selectedDates.length-1]}
                      </span>
                    </div>
                  )}
                </div>

                {/* Primary Action transaction CTA button */}
                <div className="pt-2">
                  <button
                    onClick={() => handleRequestBorrow(selectedItem)}
                    className="w-full bg-neo-yellow-light text-black font-display font-black text-lg p-4 neo-border neo-shadow hover:bg-neo-yellow click-press flex items-center justify-center gap-2 uppercase tracking-wide"
                  >
                    <Calendar className="w-5 h-5 stroke-[2.5]" /> Request to Borrow ({selectedItem.type})
                  </button>
                  
                  <p className="text-center font-sans text-xs text-zinc-500 font-semibold mt-3 italic leading-tight">
                    By making this request, you warrant keeping safety guards certified when operating gear.
                  </p>
                </div>
              </div>

              {/* Box 3: Live Quick Chat with Host (3 rows) */}
              <div className="lg:col-span-3 bg-white neo-border p-4 neo-shadow flex flex-col h-[520px] justify-between">
                <div>
                  <h3 className="font-display font-black text-sm uppercase bg-black text-[#60A5FA] px-2.5 inline-block py-1 mb-3 flex items-center gap-1">
                    <MessageSquare className="w-4 h-4 text-neo-blue-light fill-neo-blue-light" /> Instant Chat Network
                  </h3>
                  <p className="font-sans text-[11px] font-bold text-zinc-500 leading-tight mb-3">
                    Negotiate handovers or coordinate security lockbox details instantly online.
                  </p>
                </div>

                {/* Messages Feed window */}
                <div className="flex-grow overflow-y-auto space-y-3 pr-1 py-2 max-h-[300px]">
                  {chatMessages.map((msg) => (
                    <div 
                      key={msg.id}
                      className={`p-2.5 neo-border-sm text-xs font-semibold leading-relaxed max-w-[90%] ${
                        msg.sender === "user" 
                          ? "bg-neo-yellow-light text-black ml-auto rounded-none" 
                          : "bg-neo-cream text-black mr-auto rounded-none"
                      }`}
                    >
                      <p className="text-[10px] font-mono font-bold text-zinc-400 mb-1">
                        {msg.sender === "user" ? "You" : selectedItem.ownerName} • {msg.timestamp}
                      </p>
                      <p>{msg.text}</p>
                    </div>
                  ))}
                </div>

                {/* Chat text submit field */}
                <form onSubmit={handleSendChatMessage} className="mt-2 pt-2 border-t-2 border-black flex gap-1.5">
                  <input
                    type="text"
                    value={chatInput}
                    onChange={(e) => setChatInput(e.target.value)}
                    placeholder="Ask host a question..."
                    className="flex-grow p-2 text-xs font-bold border-2 border-black focus:outline-none placeholder-zinc-400"
                  />
                  <button 
                    type="submit"
                    className="bg-neo-blue text-white p-2.5 neo-border-sm hover:bg-blue-600 active:translate-y-0.5"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </form>
              </div>

            </div>
          </div>
        ) : (
          <>
            {/* VIEW STATUS LANDING PAGE */}
            {currentView === "landing" && (
              <LandingPage 
                onNavigate={(view) => setCurrentView(view)} 
                itemsCount={items.length} 
              />
            )}

            {/* VIEW STATUS ITEM BROWSER (Working Page) */}
            {currentView === "browser" && (
              <div className="w-full max-w-7xl mx-auto px-4 py-8 animate-fade-in" id="item-browser-view">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                  
                  {/* Left Column Filters Drawer / Desktop Rails (3 cols) */}
                  <aside className="lg:col-span-3 bg-white neo-border p-6 neo-shadow space-y-6">
                    <div>
                      <h3 className="font-display font-black text-lg uppercase bg-neo-blue text-white px-2.5 inline-block py-1 mb-4 select-none">
                        ⚙ SEARCH FILTER
                      </h3>
                      <div className="relative">
                        <input
                          type="text"
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                          placeholder="Search vacuum, ladder, uruli..."
                          className="w-full border-4 border-black p-3 font-bold placeholder-zinc-500 focus:outline-none bg-[#F4EFEA] text-sm neo-shadow-sm focus:bg-white transition-colors"
                        />
                        <Search className="absolute right-3.5 top-3.5 w-5 h-5 text-zinc-500" />
                      </div>
                    </div>

                    {/* Brutallist Distance Slider Container */}
                    <div className="neo-border-sm p-4 bg-neo-cream">
                      <div className="flex justify-between items-center mb-2">
                        <h4 className="font-display font-black text-sm uppercase">Distance Range</h4>
                        <span className="font-mono text-xs font-black bg-black text-neo-yellow px-1.5 py-0.5">
                          {distanceFilter} km
                        </span>
                      </div>
                      
                      <input
                        type="range"
                        min="1"
                        max="25"
                        value={distanceFilter}
                        onChange={(e) => setDistanceFilter(parseInt(e.target.value))}
                        className="w-full accent-black cursor-pointer bg-black h-2 border-2 border-black rounded-none"
                      />
                      
                      <div className="flex justify-between font-mono text-[10px] font-bold text-zinc-500 mt-2">
                        <span>0.5 km</span>
                        <span>10 km</span>
                        <span>25 km</span>
                      </div>
                    </div>

                    {/* Transaction Payment filter badges */}
                    <div>
                      <h4 className="font-display font-black text-sm uppercase mb-3">Exchange Medias</h4>
                      <div className="flex flex-col gap-2.5">
                        {[
                          { key: "Points", label: "Points Pool", color: "bg-neo-yellow-light" },
                          { key: "Barter", label: "Direct Barter / Trade", color: "bg-neo-blue text-white" },
                          { key: "Cash", label: "Cash Daily Rental", color: "bg-neo-green text-white" }
                        ].map((medium) => {
                          const isChecked = selectedPaymentTypes.includes(medium.key);
                          return (
                            <button
                              key={medium.key}
                              onClick={() => handleTogglePaymentType(medium.key)}
                              className={`w-full p-3 neo-border-sm text-xs font-black uppercase text-left flex items-center justify-between transition-all ${
                                isChecked ? "bg-white text-black translate-x-1" : "bg-neutral-100 text-zinc-400 opacity-60"
                              }`}
                            >
                              <span className="flex items-center gap-2">
                                <span className={`w-3 h-3 rounded-none border-2 border-black inline-block ${medium.color}`} />
                                {medium.label}
                              </span>
                              {isChecked ? (
                                <span className="bg-black text-[#FFDE4D] text-[9px] px-1.5 py-0.5 neo-border-sm font-mono shrink-0 font-bold">ACTIVE</span>
                              ) : (
                                <span className="text-[10px]">Disabled</span>
                              )}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Reset button element */}
                    <button
                      onClick={() => {
                        setSearchQuery("");
                        setDistanceFilter(25);
                        setSelectedCategory("All");
                        setSelectedPaymentTypes(["Points", "Barter", "Cash"]);
                        showToast("Reset neighborhood feed filters successfully", "info");
                      }}
                      className="w-full bg-black text-[#FFDE4D] p-3 text-xs font-mono font-black uppercase tracking-wider shadow-[4px_4px_0_0_#EF4444]"
                    >
                      CLEAR PROTOCOL FILTERS
                    </button>
                  </aside>

                  {/* Right Column Marketplace grid (9 cols) */}
                  <div className="lg:col-span-9 space-y-6">
                    
                    {/* Header Feed + Category selector */}
                    <div className="bg-white p-6 neo-border neo-shadow">
                      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-4">
                        <div>
                          <h2 className="text-4xl md:text-5xl font-display font-black uppercase tracking-tight">
                            LOCAL ITEMS FEED
                          </h2>
                          <p className="font-mono text-xs font-black text-zinc-500 uppercase mt-1">
                            Found <strong className="text-black bg-neo-yellow-light px-1.5 py-0.5 neo-border-sm font-black">{filteredItems.length} verified listings</strong> based on filters
                          </p>
                        </div>

                        {/* Quick filter summary badge states */}
                        <div className="flex gap-2 text-[10px] font-mono font-black uppercase bg-neo-cream p-2 border-2 border-black">
                          <span>Dist &lt;= {distanceFilter} km</span>
                          <span>•</span>
                          <span>{selectedCategory}</span>
                        </div>
                      </div>

                      {/* Horizontal Category Pill badging ticker */}
                      <div className="flex flex-wrap gap-2.5 pt-4 border-t-2 border-dashed border-gray-200">
                        {CATEGORIES.map((cat) => (
                          <button
                            key={cat}
                            onClick={() => setSelectedCategory(cat)}
                            className={`px-3.5 py-2 font-display font-black text-xs uppercase neo-border-sm click-press ${
                              selectedCategory === cat 
                                ? "bg-neo-yellow-light text-black" 
                                : "bg-white text-zinc-600 hover:bg-neo-cream"
                            }`}
                          >
                            #{cat}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Marketplace Feed list (Cards + Map card representation) */}
                    {filteredItems.length === 0 ? (
                      <div className="space-y-6">
                        {/* Elegant Empty Alert */}
                        <div className="p-8 md:p-12 text-center bg-white neo-border neo-shadow font-display">
                          <AlertCircle className="w-16 h-16 text-neo-red mx-auto mb-4 stroke-[2.5]" />
                          <h3 className="text-2xl md:text-3xl font-black uppercase">No local listings match "{searchQuery}"</h3>
                          <p className="font-sans text-sm text-zinc-500 mt-2 font-semibold">
                            Try increasing the distance range or choosing a different category.
                          </p>
                        </div>

                        {/* Request Placement Form Card */}
                        <div className="bg-[#FFFCEB] neo-border p-6 md:p-8 neo-shadow relative overflow-hidden text-left text-black">
                          {/* Top Tag banner representing active matching request */}
                          <div className="absolute top-0 right-0 bg-neo-yellow text-black border-l-4 border-b-4 border-black px-4 py-1.5 font-mono text-xs font-black uppercase">
                            📢 active local loop
                          </div>

                          <h3 className="font-display font-black text-2xl uppercase tracking-tight flex flex-wrap gap-2 items-center mb-2">
                            <span>SADANAM VENAM?</span>
                            <span className="text-neo-blue">സാധനം വേണം?</span>
                          </h3>
                          <p className="font-sans text-sm text-zinc-700 font-semibold mb-6">
                            Can't find <strong className="text-black bg-neo-yellow px-1 py-0.5">&ldquo;{searchQuery}&rdquo;</strong> nearby? Submit an immediate neighbor request protocol. Neighbors with a spare can lend it to you and earn points!
                          </p>

                          <form onSubmit={(e) => {
                            e.preventDefault();
                            handleCreateCommunityRequest(
                              reqFormTitle || searchQuery,
                              reqFormDesc,
                              reqFormCategory,
                              reqFormUrgency,
                              reqFormExchange,
                              reqFormImage
                            );
                          }} className="space-y-4">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                              {/* Item requested title */}
                              <div>
                                <label className="block font-mono text-xs font-black uppercase mb-1">Requested Item Name *</label>
                                <input
                                  type="text"
                                  value={reqFormTitle || searchQuery}
                                  onChange={(e) => setReqFormTitle(e.target.value)}
                                  placeholder="E.g., Wet & Dry Vacuum, Jackfruit grater..."
                                  className="w-full border-4 border-black p-2.5 bg-white text-xs font-bold focus:outline-none"
                                  required
                                  id="req-form-title-input"
                                />
                              </div>

                              {/* Category selection */}
                              <div>
                                <label className="block font-mono text-xs font-black uppercase mb-1">Category</label>
                                <select
                                  value={reqFormCategory}
                                  onChange={(e) => setReqFormCategory(e.target.value)}
                                  className="w-full border-4 border-black p-2.5 bg-white text-xs font-bold focus:outline-none cursor-pointer"
                                  id="req-form-category-input"
                                >
                                  {CATEGORIES.filter(c => c !== "All").map(c => (
                                    <option key={c} value={c}>{c}</option>
                                  ))}
                                </select>
                              </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                              {/* Urgency selection */}
                              <div>
                                <label className="block font-mono text-xs font-black uppercase mb-1">Urgency Level</label>
                                <select
                                  value={reqFormUrgency}
                                  onChange={(e) => setReqFormUrgency(e.target.value as any)}
                                  className="w-full border-4 border-black p-2.5 bg-white text-xs font-bold focus:outline-none cursor-pointer"
                                  id="req-form-urgency-input"
                                >
                                  <option value="Urgent">🚨 Urgent (Monsoon setup / Feast today)</option>
                                  <option value="Moderate">⚡ Moderate (Weekend task)</option>
                                  <option value="Flexible">📅 Flexible (Whenever free)</option>
                                </select>
                              </div>

                              {/* Exchange selection */}
                              <div>
                                <label className="block font-mono text-xs font-black uppercase mb-1">Preferred Compensation</label>
                                <select
                                  value={reqFormExchange}
                                  onChange={(e) => setReqFormExchange(e.target.value as any)}
                                  className="w-full border-4 border-black p-2.5 bg-white text-xs font-bold focus:outline-none cursor-pointer"
                                  id="req-form-compensation-input"
                                >
                                  <option value="Points">Points Loop (Swap credits)</option>
                                  <option value="Barter">Direct Barter / Swap</option>
                                  <option value="Cash">Cash daily rental</option>
                                  <option value="Any">Any exchange mode is fine</option>
                                </select>
                              </div>
                            </div>

                            {/* Image Option Addition */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                              <div>
                                <label className="block font-mono text-xs font-black uppercase mb-1">Option 1: Paste Request Image URL</label>
                                <input
                                  type="text"
                                  value={reqFormImage}
                                  onChange={(e) => setReqFormImage(e.target.value)}
                                  placeholder="https://images.unsplash.com/etc..."
                                  className="w-full border-4 border-black p-2.5 bg-white text-xs font-bold focus:outline-none"
                                  id="req-form-image-url-input"
                                />
                              </div>
                              <div>
                                <label className="block font-mono text-xs font-black uppercase mb-1">Option 2: Upload Photo</label>
                                <div className="border-4 border-black p-2 bg-white flex items-center justify-between h-[46px]">
                                  <input
                                    type="file"
                                    accept="image/*"
                                    className="text-[10px] font-mono file:mr-2 file:py-0.5 file:px-2 file:border-2 file:border-black file:text-[9px] file:font-mono file:bg-black file:text-[#FFDE4D] file:cursor-pointer"
                                    onChange={(e) => {
                                      const file = e.target.files?.[0];
                                      if (file) {
                                        const reader = new FileReader();
                                        reader.onloadend = () => {
                                          if (typeof reader.result === 'string') {
                                            setReqFormImage(reader.result);
                                            showToast("Custom request image uploaded successfully!", "success");
                                          }
                                        };
                                        reader.readAsDataURL(file);
                                      }
                                    }}
                                    id="req-form-image-file-input"
                                  />
                                  {reqFormImage && (
                                    <span className="text-[9px] font-mono text-neo-green font-bold mr-1">✓ Loaded</span>
                                  )}
                                </div>
                              </div>
                            </div>

                            {/* Additional description */}
                            <div>
                              <label className="block font-mono text-xs font-black uppercase mb-1">Additional description & Notes (Why do you need it?)</label>
                              <textarea
                                value={reqFormDesc}
                                onChange={(e) => setReqFormDesc(e.target.value)}
                                placeholder="E.g., Need it for drying floor sofa after flood spill, or boiling palada payasam for home party..."
                                rows={3}
                                className="w-full border-4 border-black p-2.5 bg-white text-xs font-bold focus:outline-none placeholder-zinc-400"
                                id="req-form-desc-input"
                              />
                            </div>

                            <div className="flex flex-col sm:flex-row gap-3 pt-2">
                              {/* Submit button */}
                              <button
                                type="submit"
                                className="bg-neo-yellow text-black font-display font-black text-sm px-6 py-3.5 neo-border neo-shadow uppercase click-press flex-grow text-center hover:bg-yellow-400"
                              >
                                Submit Request Protocol • സാധനം വേണം 🤝
                              </button>

                              {/* Reset/clear search button */}
                              <button
                                type="button"
                                onClick={() => {
                                  setSearchQuery("");
                                  setReqFormTitle("");
                                  setReqFormDesc("");
                                  showToast("Search cleared. Back to general grid feed.", "info");
                                }}
                                className="bg-white text-black font-mono font-bold text-xs px-5 py-3.5 neo-border neo-shadow hover:bg-neutral-100"
                              >
                                CLEAR SEARCH FILTER
                              </button>
                            </div>
                          </form>
                        </div>
                      </div>
                    ) : (
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {filteredItems.map((item) => (
                          <div 
                            key={item.id}
                            className="bg-white neo-border p-4.5 neo-shadow hover:translate-x-1 hover:translate-y-1 hover:shadow-[2px_2px_0px_0px_#000] transition-all flex flex-col justify-between"
                          >
                            <div>
                              {/* Thumbnail preview image */}
                              <div className="h-44 bg-zinc-200 border-4 border-black relative overflow-hidden mb-4">
                                <img 
                                  src={item.image} 
                                  alt={item.title} 
                                  className="w-full h-full object-cover select-none"
                                />
                                <div className={`absolute top-2.5 right-2.5 px-2.5 py-1 text-[10px] font-mono font-black uppercase border-2 border-black text-white ${
                                  item.type === "Points" ? "bg-neo-orange" :
                                  item.type === "Barter" ? "bg-neo-blue" : "bg-neo-green"
                                }`}>
                                  {item.price}
                                </div>
                              </div>

                              {/* Info header elements */}
                              <div className="flex justify-between items-start gap-1 mb-1">
                                <h3 className="font-display font-black text-lg text-black leading-snug">
                                  {item.title}
                                </h3>
                              </div>

                              <p className="font-sans text-[11px] font-bold text-zinc-500 uppercase flex items-center gap-1.5 mb-3">
                                <span className="text-zinc-700 bg-neo-cream px-1.5 py-0.5 neo-border-sm font-mono text-[9px]">
                                  {item.category}
                                </span>
                                <span>•</span>
                                <span>{item.distance} km away</span>
                              </p>

                              <p className="font-sans text-xs text-zinc-600 line-clamp-2 md:line-clamp-3 font-semibold mb-4 leading-normal">
                                {item.description}
                              </p>
                            </div>

                            {/* Bottom click detailing triggers */}
                            <div className="pt-3 border-t-2 border-dashed border-gray-100 flex items-center justify-between">
                              <div className="flex items-center gap-2">
                                <img 
                                  src={item.ownerName.includes("Meesha") || item.ownerName.includes("You") ? userAvatar : item.ownerAvatar} 
                                  alt={item.ownerName} 
                                  className="w-7 h-7 rounded-none border border-black object-cover"
                                />
                                <span className="font-mono text-[10px] font-black text-zinc-600">
                                  {item.ownerName}
                                </span>
                              </div>

                              <button
                                onClick={() => setSelectedItem(item)}
                                className="bg-neo-yellow-light text-black font-display font-bold text-xs px-3 py-2 neo-border-sm click-press uppercase hover:bg-neo-yellow"
                              >
                                View Deal &rarr;
                              </button>
                            </div>
                          </div>
                        ))}

                        {/* HIGH FIDELITY GEOMETRIC ART MAP CARD TO MAKE IT TRULY NESTED */}
                        <div className="bg-neo-blue text-white p-5 neo-border neo-shadow flex flex-col justify-between">
                          <div>
                            <div className="bg-black text-[#60A5FA] p-2 neo-border-sm font-mono text-[10px] uppercase leading-none mb-3 inline-block">
                              GPS_LOCK_RADAR.EXE
                            </div>
                            <h3 className="font-display font-extrabold text-xl uppercase tracking-tight leading-none mb-2">
                              Your Area Grid Map Is Active
                            </h3>
                            <p className="font-sans text-xs text-blue-100 font-semibold leading-relaxed">
                              Neighbors in Kadavanthra are currently offering vacuums, folding ladders, and brass Uruli within rapid walking distance.
                            </p>
                          </div>

                          <div className="border-2 border-black p-2 bg-neo-cream text-black mt-4 h-28 relative flex items-center justify-center overflow-hidden">
                            <div className="absolute inset-0 bg-grid opacity-20"></div>
                            {/* Simple beautiful stylized geometric map indicators */}
                            <div className="absolute top-4 left-6 w-3 h-3 bg-neo-red rounded-full animate-ping"></div>
                            <div className="absolute top-4 left-6 w-3 h-3 bg-neo-red rounded-full neo-border-sm"></div>

                            <div className="absolute bottom-6 right-10 w-3.5 h-3.5 bg-neo-yellow-light rounded-full neo-border-sm"></div>
                            <div className="absolute top-14 right-1/2 w-4 h-4 bg-neo-green rounded-full neo-border-sm"></div>

                            <div className="absolute inset-x-0 bottom-0 bg-black text-[#FFDE4D] p-1 text-[9px] font-mono text-center font-bold">
                              PLATFORM RADIUS: {distanceFilter} KM ACTIVE
                            </div>
                          </div>
                        </div>

                      </div>
                    )}

                  </div>
                </div>

                {/* ======= ACTIVE COMMUNITY REQUEST BOARD TIER ======= */}
                <div className="mt-12 bg-white neo-border p-6 md:p-10 neo-shadow relative text-left text-black" id="community-requests-tier">
                  <div className="absolute top-0 right-0 transform translate-x-3 -translate-y-3 rotate-1 bg-neo-orange text-black border-2 border-black px-4 py-1 font-mono text-xs font-black uppercase neo-shadow-sm select-none">
                    KERALA LENDERS BOARD
                  </div>

                  <div className="border-b-4 border-black pb-4 mb-8 flex flex-col md:flex-row md:items-baseline justify-between gap-4">
                    <div>
                      <h2 className="text-3xl md:text-5xl font-display font-black uppercase tracking-tight flex items-baseline gap-2 flex-wrap">
                        <span>സാധനം വേണം?</span>
                        <span className="text-neo-blue text-xl md:text-2xl font-black">SADANAM VENAM</span>
                      </h2>
                      <p className="font-mono text-xs font-black text-zinc-500 uppercase mt-1">
                        Active community requests in your Kochi grid zone. Offer your items to earn 10 credit points!
                      </p>
                    </div>

                    <div className="bg-black text-[#FFDE4D] text-xs font-mono font-bold px-3 py-1.5 neo-border-sm shrink-0">
                      GRID NODE ACTIVE • {communityRequests.length} WANTED ITEMS
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {communityRequests.map((req) => (
                      <div 
                        key={req.id}
                        className="bg-neo-cream neo-border p-5 neo-shadow hover:translate-x-0.5 hover:translate-y-0.5 transition-all flex flex-col justify-between relative overflow-hidden"
                      >
                        {/* Urgent badge stripe */}
                        <div className="absolute top-0 right-0 left-0 h-1.5 bg-black"></div>

                        <div>
                          <div className="flex justify-between items-start gap-2 mb-2">
                            <h3 className="font-display font-black text-lg text-black leading-tight">
                              {req.title}
                            </h3>
                            <span className={`px-2 py-0.5 text-[9px] font-mono font-black uppercase neo-border-sm shrink-0 ${
                              req.urgency === "Urgent" ? "bg-neo-red text-white animate-pulse" :
                              req.urgency === "Moderate" ? "bg-neo-yellow text-black" : "bg-zinc-300 text-zinc-700"
                            }`}>
                              {req.urgency}
                            </span>
                          </div>

                          <div className="flex flex-wrap gap-1.5 mb-3.5">
                            <span className="text-zinc-700 bg-white px-2 py-0.5 neo-border-sm font-mono text-[9px] font-extrabold uppercase">
                              #{req.category}
                            </span>
                            <span className="text-zinc-700 bg-white px-2 py-0.5 neo-border-sm font-mono text-[9px] font-extrabold uppercase">
                              {req.preferredExchange === "Points" ? "🅿 Points" : req.preferredExchange === "Barter" ? "🤝 Barter" : req.preferredExchange === "Cash" ? "₹ Cash" : "Any exchange"}
                            </span>
                          </div>

                          {req.image && (
                            <div className="mb-3.5 neo-border-sm overflow-hidden bg-white max-h-40 border border-black">
                              <img 
                                src={req.image} 
                                alt={req.title} 
                                className="w-full h-32 object-cover"
                                onError={(e) => { e.currentTarget.style.display = 'none'; }}
                                referrerPolicy="no-referrer"
                              />
                            </div>
                          )}

                          <p className="font-sans text-xs text-zinc-700 font-semibold mb-6 leading-relaxed bg-white p-3 neo-border-sm">
                            &ldquo;{req.description}&rdquo;
                          </p>
                        </div>

                        <div className="pt-3 border-t-2 border-dashed border-zinc-200 flex flex-col gap-2">
                          <div className="font-mono text-[9px] text-zinc-500 font-bold leading-normal">
                            Requested by <strong className="text-black">{req.requesterName}</strong> • {req.location}
                          </div>

                          <div className="flex justify-between items-center mt-1">
                            {req.offersReceived > 0 && (
                              <span className="font-mono text-[9px] font-black text-neo-green bg-green-50 px-1.5 py-0.5 border border-neo-green">
                                ✓ {req.offersReceived} OFFERED
                              </span>
                            )}
                            <div className="flex-grow"></div>
                            {req.requesterName.includes("You") ? (
                              <span className="text-xs font-mono font-black text-neo-blue bg-blue-50 py-1 px-2 neo-border-sm">
                                Your Request
                              </span>
                            ) : (
                              <button
                                onClick={() => handleFulfillRequest(req.id, req.title)}
                                className="bg-neo-green text-white font-display font-bold text-xs px-3 py-1.5 neo-border-sm click-press uppercase hover:bg-green-600 flex items-center gap-1.5"
                              >
                                <CheckCircle className="w-3.5 h-3.5" /> Fulfill (കൊടുക്കാം)
                              </button>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}

                    {/* Request placeholder instructions card */}
                    <div className="bg-white neo-border p-5 neo-shadow flex flex-col justify-between border-dashed border-zinc-400 text-left">
                      <div className="space-y-3">
                        <div className="w-10 h-10 bg-neo-blue text-white neo-border font-display font-black text-lg flex items-center justify-center neo-shadow-sm select-none">
                          ?
                        </div>
                        <h3 className="font-display font-black text-xl uppercase leading-none">
                          Have spare gear?
                        </h3>
                        <p className="font-sans text-xs text-zinc-500 font-semibold leading-relaxed">
                          Do you have spare tools, holiday lights, or traditional items lying around Kochi? Support your community and stack up your points instantly.
                        </p>
                      </div>

                      <button
                        onClick={() => {
                          const title = prompt("What item would you like to request of your neighbors?");
                          if (title && title.trim()) {
                            handleCreateCommunityRequest(title, "", "Household", "Moderate", "Points");
                          }
                        }}
                        className="w-full bg-black text-[#FFDE4D] font-mono text-xs font-bold py-2.5 neo-border-sm uppercase click-press mt-4 text-center hover:bg-zinc-800"
                      >
                        + Create Wish list item
                      </button>
                    </div>

                  </div>
                </div>
              </div>
            )}

            {/* VIEW STATUS DASHBOARD & HISTORY PAGE */}
            {currentView === "dashboard" && (
              <div className="w-full max-w-7xl mx-auto px-4 py-8 animate-fade-in" id="dashboard-view">
                
                {/* Stats ribbon layout */}
                <div className="mx-auto grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                  
                  {/* Ledger metric 1 */}
                  <div className="bg-white p-4.5 neo-border neo-shadow flex flex-col justify-between">
                    <div>
                      <p className="font-mono text-[11px] uppercase font-black text-zinc-400">Current Share Credit</p>
                      <h4 className="font-display font-black text-3xl uppercase mt-2">Points Pool</h4>
                    </div>
                    
                    {/* Tick ticker component */}
                    <div className="mt-4 p-3 bg-neo-yellow-light text-black border-2 border-black flex justify-between items-center">
                      <span className="font-display font-black text-3xl">{userPoints} / {maxPoints}</span>
                      <span className="font-mono text-[10px] font-extrabold uppercase bg-black text-[#FFDE4D] px-2 py-0.5">Active</span>
                    </div>
                  </div>

                  {/* Ledger metric 2 */}
                  <div className="bg-white p-4.5 neo-border neo-shadow flex flex-col justify-between">
                    <div>
                      <p className="font-mono text-[11px] uppercase font-black text-zinc-400">Equipment Offered</p>
                      <h4 className="font-display font-black text-3xl uppercase mt-2">Active Leased</h4>
                    </div>

                    <div className="mt-4 p-3 bg-neo-blue text-white border-2 border-black flex justify-between items-center">
                      <span className="font-display font-black text-3xl">4 Handovers</span>
                      <span className="font-mono text-[10px] font-extrabold uppercase bg-white text-black px-2 py-0.5 text-center">4 usages</span>
                    </div>
                  </div>

                  {/* Ledger metric 3 */}
                  <div className="bg-white p-4.5 neo-border neo-shadow flex flex-col justify-between">
                    <div>
                      <p className="font-mono text-[11px] uppercase font-black text-zinc-400">Shared Savings Value</p>
                      <h4 className="font-display font-black text-3xl uppercase mt-2">Local Savings</h4>
                    </div>

                    <div className="mt-4 p-3 bg-neo-green text-white border-2 border-black flex justify-between items-center">
                      <span className="font-display font-black text-3xl">₹5,200 total</span>
                      <span className="font-mono text-[10px] font-extrabold uppercase bg-black text-[#10B981] px-2 py-0.5 animate-pulse">Growing</span>
                    </div>
                  </div>

                  {/* Quick tips dynamic card block */}
                  <div className="bg-neo-orange p-5 text-black neo-border neo-shadow flex flex-col justify-between">
                    <div>
                      <h4 className="font-display font-black text-lg uppercase leading-tight">
                        ⚡ Want more credit?
                      </h4>
                      <p className="font-sans text-xs text-zinc-800 leading-normal font-semibold mt-1">
                        Offer an unlisted household vacuum, A-frame ladder, or kitchen wet grinder. You instantly get point tokens when neighbors register a hold.
                      </p>
                    </div>
                    <button 
                      onClick={() => setIsLendingModalOpen(true)}
                      className="mt-3 bg-black text-[#FFDE4D] py-2 text-xs font-mono font-black uppercase text-center neo-border-sm hover:translate-y-0.5 transition-all w-full"
                    >
                      + LEND NEW ITEM
                    </button>
                  </div>
                </div>

                {/* Main Dashboard body grid layout */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                  
                  {/* Left block and progress trackers (7 cols) */}
                  <div className="lg:col-span-8 space-y-8">
                    
                    {/* SECTION 1: ITEMS I REQUESTED (സാധനം വേണം - MY DEMAND LOGS) */}
                    <div className="bg-white neo-border p-6 neo-shadow space-y-6">
                      <div className="flex flex-col sm:flex-row justify-between sm:items-baseline border-b-2 border-black pb-3 gap-2">
                        <h3 className="font-display font-black text-2xl uppercase tracking-tight flex items-baseline gap-2">
                          <span>エ എന്റെ ആവശ്യങ്ങൾ</span>
                          <span className="text-neo-blue text-xs font-mono font-bold font-sans lowercase tracking-normal">
                            (Items I requested)
                          </span>
                        </h3>
                        <span className="font-mono text-xs font-black bg-neo-blue text-white px-2 py-0.5">
                          {communityRequests.filter(req => req.requesterName.includes("You") || req.requesterName.includes("Meesha")).length} Active
                        </span>
                      </div>

                      {communityRequests.filter(req => req.requesterName.includes("You") || req.requesterName.includes("Meesha")).length === 0 ? (
                        <div className="p-8 text-center bg-neo-cream border-2 border-dashed border-zinc-400">
                          <p className="font-sans font-bold text-zinc-500 text-sm">
                            You haven't requested any custom tools or equipment yet.
                          </p>
                          <button
                            onClick={() => {
                              const title = prompt("What item would you like to request of your neighbors?");
                              if (title && title.trim()) {
                                handleCreateCommunityRequest(title, "", "Household", "Moderate", "Points");
                              }
                            }}
                            className="mt-3 bg-black text-[#FFDE4D] px-4 py-2 font-mono text-xs font-black uppercase neo-border-sm hover:translate-y-0.5 transition-all text-center"
                          >
                            + Post Neighborhood Demand
                          </button>
                        </div>
                      ) : (
                        <div className="space-y-4">
                          {communityRequests
                            .filter(req => req.requesterName.includes("You") || req.requesterName.includes("Meesha"))
                            .map(req => (
                              <div key={req.id} className="p-4 bg-neo-cream neo-border-sm flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 animate-fade-in">
                                <div className="flex gap-4 items-start flex-grow">
                                  {req.image && (
                                    <div className="w-16 h-16 shrink-0 border-2 border-black overflow-hidden bg-white select-none">
                                      <img 
                                        src={req.image} 
                                        alt={req.title} 
                                        className="w-full h-full object-cover"
                                        onError={(e) => { e.currentTarget.style.display = 'none'; }}
                                        referrerPolicy="no-referrer"
                                      />
                                    </div>
                                  )}
                                  <div>
                                    <div className="flex items-center gap-2 mb-1">
                                      <h4 className="font-display font-black text-base text-black">
                                        {req.title}
                                      </h4>
                                      <span className={`px-2 py-0.2 text-[9px] font-mono font-extrabold uppercase ${
                                        req.urgency === "Urgent" ? "bg-neo-red text-white" : "bg-neo-yellow text-black"
                                      }`}>
                                        {req.urgency}
                                      </span>
                                    </div>
                                    <p className="font-sans text-xs text-zinc-600 font-semibold mb-2 max-w-lg">
                                      {req.description}
                                    </p>
                                    <div className="flex flex-wrap gap-1.5 font-mono text-[9px] text-zinc-500 font-bold uppercase">
                                      <span>Category: {req.category}</span>
                                      <span>•</span>
                                      <span>Compensation: {req.preferredExchange}</span>
                                      <span>•</span>
                                      <span>Offers: {req.offersReceived} recd</span>
                                    </div>
                                  </div>
                                </div>

                                <button
                                  onClick={() => handleCancelWishRequest(req.id, req.title)}
                                  className="bg-white border-2 border-black text-neo-red px-3 py-1.5 font-mono text-[10px] uppercase font-black hover:bg-red-50"
                                >
                                  Withdraw Demand
                                </button>
                              </div>
                            ))}
                        </div>
                      )}
                    </div>

                    {/* SECTION 2: ITEMS I LENDED TO OTHERS (ഞാൻ നൽകിയവ - LEND DICTIONARY) */}
                    <div className="bg-white neo-border p-6 neo-shadow space-y-6">
                      <div className="flex flex-col sm:flex-row justify-between sm:items-baseline border-b-2 border-black pb-3 gap-2">
                        <div className="flex items-baseline gap-2">
                          <h3 className="font-display font-black text-2xl uppercase tracking-tight">
                            🤝 ഞാൻ നൽകിയവ
                          </h3>
                          <span className="text-neo-blue text-xs font-mono font-bold font-sans lowercase tracking-normal">
                            (Items I lent to others)
                          </span>
                        </div>
                        <button
                          onClick={() => setIsLendingModalOpen(true)}
                          className="bg-neo-yellow text-black font-mono text-xs font-black uppercase px-3 py-1 neo-border-sm hover:bg-yellow-400"
                        >
                          + LEND NEW ITEM
                        </button>
                      </div>

                      {items.filter(item => item.ownerName.includes("Meesha") || item.ownerName.includes("You")).length === 0 ? (
                        <div className="p-8 text-center bg-neo-cream border-2 border-dashed border-zinc-400">
                          <p className="font-sans font-bold text-zinc-500 text-sm">
                            You are not listing any items on the local grid.
                          </p>
                          <p className="text-[11px] text-zinc-400 mt-1 font-sans font-semibold">
                            Lending unused vacuums, ladders, or kitchenware is a great way to stack local credits!
                          </p>
                        </div>
                      ) : (
                        <div className="space-y-6">
                          {items
                            .filter(item => item.ownerName.includes("Meesha") || item.ownerName.includes("You"))
                            .map(item => {
                              // Check if there is an active borrow log for this item
                              const activeBorrow = borrows.find(b => b.itemId === item.id || b.itemTitle === item.title);
                              return (
                                <div key={item.id} className="p-4.5 bg-[#FAF9F6] border-2 border-black space-y-4">
                                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
                                    <div className="flex items-center gap-3">
                                      <img 
                                        src={item.image} 
                                        alt={item.title} 
                                        className="w-12 h-12 object-cover border-2 border-black"
                                      />
                                      <div>
                                        <h4 className="font-display font-black text-base text-zinc-900 leading-tight">
                                          {item.title}
                                        </h4>
                                        <p className="font-mono text-[10px] text-zinc-500 mt-0.5 uppercase font-bold">
                                          Listed value: <span className="text-black font-black">{item.price}</span> • Category: {item.category}
                                        </p>
                                      </div>
                                    </div>

                                    <div>
                                      {activeBorrow ? (
                                        <span className="font-mono text-[9px] font-black bg-neo-orange text-black px-2 py-1 border-2 border-black uppercase text-center shrink-0">
                                          🔴 Active Lease: Rented out
                                        </span>
                                      ) : (
                                        <span className="font-mono text-[9px] font-black bg-neo-green text-white px-2 py-1 border-2 border-black uppercase text-center shrink-0">
                                          🟢 Available & listed
                                        </span>
                                      )}
                                    </div>
                                  </div>

                                  {activeBorrow ? (
                                    <div className="space-y-2 p-3 bg-neo-cream border-t border-dashed border-black">
                                      <div className="flex justify-between font-mono text-[10px] font-black text-zinc-500 uppercase">
                                        <span>Borrower: neighbor ({activeBorrow.ownerName === "Meesha Madavan" ? "Kadavanthra zone" : activeBorrow.ownerName})</span>
                                        <span>Remaining: {activeBorrow.remainingTime}</span>
                                      </div>
                                      <div className="w-full h-6 bg-white border-2 border-black relative overflow-hidden">
                                        <div 
                                          className="h-full bg-neo-orange border-r-2 border-black transition-all duration-500"
                                          style={{ width: `${activeBorrow.progress}%` }}
                                        ></div>
                                        <div className="absolute inset-0 flex items-center justify-center font-mono text-[10px] font-black mix-blend-exclusion text-white uppercase">
                                          Lease progress: {activeBorrow.progress}% Completed
                                        </div>
                                      </div>

                                      <div className="flex justify-end gap-2 pt-1">
                                        <button 
                                          onClick={() => {
                                            showToast("Ping reminder sent to the borrower regarding safe delivery.", "info");
                                          }}
                                          className="text-[9px] font-mono font-black bg-white border border-black px-2 py-1 uppercase"
                                        >
                                          Ping neighbor
                                        </button>
                                        <button
                                          onClick={() => handleCompleteLease(activeBorrow.id, item.title)}
                                          className="text-[9px] font-mono font-black bg-neo-green text-white px-2 py-1 uppercase border border-black"
                                        >
                                          Confirm Return (കൊടുത്തുതീർത്തു ✓)
                                        </button>
                                      </div>
                                    </div>
                                  ) : (
                                    <div className="space-y-3 pt-2">
                                      {editingPhotoItemId === item.id ? (
                                        <div className="bg-neo-yellow-light p-3 border-2 border-black space-y-3 mt-1">
                                          <p className="font-mono text-[10px] uppercase font-black text-black">Update Listing Image:</p>
                                          
                                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                            {/* Option A: Paste URL */}
                                            <div className="space-y-1">
                                              <span className="block text-[8px] font-mono font-black text-zinc-500 uppercase">Option 1: Paste Image URL</span>
                                              <input 
                                                type="text" 
                                                placeholder="https://images.unsplash.com/..." 
                                                className="w-full text-xs p-1.5 border border-black bg-white"
                                                value={tempItemImageUrl}
                                                onChange={(e) => setTempItemImageUrl(e.target.value)}
                                              />
                                            </div>

                                            {/* Option B: Local File Pick & Upload */}
                                            <div className="space-y-1">
                                              <span className="block text-[8px] font-mono font-black text-zinc-500 uppercase">Option 2: Upload File</span>
                                              <input 
                                                type="file" 
                                                accept="image/*"
                                                className="w-full text-[10px] p-1 border border-black bg-white file:mr-2 file:py-0.5 file:px-2 file:border-0 file:text-[9px] file:font-mono file:bg-black file:text-white file:cursor-pointer"
                                                onChange={(e) => {
                                                  const file = e.target.files?.[0];
                                                  if (file) {
                                                    const reader = new FileReader();
                                                    reader.onloadend = () => {
                                                      if (typeof reader.result === 'string') {
                                                        setTempItemImageUrl(reader.result);
                                                      }
                                                    };
                                                    reader.readAsDataURL(file);
                                                  }
                                                }}
                                              />
                                            </div>
                                          </div>

                                          {/* Preview & Action row */}
                                          <div className="flex justify-between items-center bg-white p-2 border border-black">
                                            <div className="flex items-center gap-2">
                                              <span className="text-[9px] font-mono font-bold text-zinc-400">Preview:</span>
                                              {tempItemImageUrl ? (
                                                <img 
                                                  src={tempItemImageUrl} 
                                                  alt="Preview" 
                                                  className="w-6 h-6 object-cover border border-black"
                                                />
                                              ) : (
                                                <span className="text-[9px] font-mono italic text-zinc-400">No Image</span>
                                              )}
                                            </div>

                                            <div className="flex gap-2">
                                              <button 
                                                onClick={() => {
                                                  setEditingPhotoItemId(null);
                                                  setTempItemImageUrl("");
                                                }}
                                                className="text-[9px] font-mono font-extrabold bg-white hover:bg-zinc-100 border border-black px-2 py-1 uppercase"
                                              >
                                                Cancel
                                              </button>
                                              <button 
                                                onClick={() => {
                                                  if (tempItemImageUrl.trim()) {
                                                    handleUpdateItemImage(item.id, tempItemImageUrl.trim());
                                                    setEditingPhotoItemId(null);
                                                    setTempItemImageUrl("");
                                                  } else {
                                                    showToast("Please provide or upload a valid image", "error");
                                                  }
                                                }}
                                                className="text-[9px] font-mono font-extrabold bg-neo-green text-white hover:bg-green-600 border border-black px-2 py-1 uppercase"
                                              >
                                                Save Photo
                                              </button>
                                            </div>
                                          </div>
                                        </div>
                                      ) : (
                                        <div className="flex justify-end gap-2 font-mono">
                                          <button 
                                            onClick={() => {
                                              setEditingPhotoItemId(item.id);
                                              setTempItemImageUrl(item.image);
                                            }}
                                            className="text-[10px] font-black bg-white text-neo-blue border border-black px-2.5 py-1 uppercase hover:bg-neutral-50"
                                          >
                                            Change Photo
                                          </button>
                                          <button 
                                            onClick={() => handleRemoveListing(item.id, item.title)}
                                            className="text-[10px] font-black bg-white text-neo-red border border-black px-2 py-1 uppercase hover:bg-neutral-50"
                                          >
                                            Remove from Regional Maps
                                          </button>
                                        </div>
                                      )}
                                    </div>
                                  )}
                                </div>
                              );
                            })}
                        </div>
                      )}
                    </div>

                    {/* SECTION 3: ITEMS I BORROWED (ഞാൻ വാങ്ങിയവ - HOLD LOGS) */}
                    <div className="bg-white neo-border p-6 neo-shadow space-y-6">
                      <div className="flex justify-between items-baseline border-b-2 border-black pb-3">
                        <div className="flex items-baseline gap-2">
                          <h3 className="font-display font-black text-2xl uppercase tracking-tight">
                            📥 ഞാൻ വാങ്ങിയവ
                          </h3>
                          <span className="text-neo-blue text-xs font-mono font-bold font-sans lowercase tracking-normal">
                            (Items I borrowed)
                          </span>
                        </div>
                        <span className="font-mono text-xs font-black bg-black text-neo-yellow px-2 py-0.5">
                          {borrows.filter(b => !b.ownerName.includes("Meesha") && !b.ownerName.includes("You")).length} Holds
                        </span>
                      </div>

                      {borrows.filter(b => !b.ownerName.includes("Meesha") && !b.ownerName.includes("You")).length === 0 ? (
                        <div className="p-8 text-center bg-neo-cream border-2 border-dashed border-zinc-400">
                          <p className="font-sans font-bold text-zinc-500 text-sm">
                            You aren't borrowing any local items right now.
                          </p>
                          <button
                            onClick={() => setCurrentView("browser")}
                            className="mt-3 inline-block bg-neo-blue text-white px-4 py-2 font-display font-bold text-xs neo-border click-press uppercase hover:bg-blue-600"
                          >
                            Browse Kerala Grid Catalog &rarr;
                          </button>
                        </div>
                      ) : (
                        <div className="space-y-6">
                          {borrows
                            .filter(b => !b.ownerName.includes("Meesha") && !b.ownerName.includes("You"))
                            .map((borrow) => {
                              return (
                                <div key={borrow.id} className="p-4.5 bg-neo-cream neo-border-sm space-y-4">
                                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
                                    <div className="flex items-center gap-3">
                                      <img 
                                        src={borrow.itemImage} 
                                        alt={borrow.itemTitle} 
                                        className="w-12 h-12 object-cover border-2 border-black"
                                      />
                                      <div>
                                        <h4 className="font-display font-black text-base text-zinc-900 leading-tight">
                                          {borrow.itemTitle}
                                        </h4>
                                        <p className="font-mono text-xs text-zinc-500 mt-1 uppercase">
                                          Lent by <strong className="text-black">{borrow.ownerName}</strong> • Price: <strong className="text-black">{borrow.price} ({borrow.type})</strong>
                                        </p>
                                      </div>
                                    </div>

                                    <div className="flex items-center gap-2">
                                      <span className="font-mono text-[10px] bg-white text-black font-black px-2 py-1 border-2 border-black uppercase text-center">
                                        {borrow.remainingTime}
                                      </span>
                                      
                                      <span className={`font-mono text-[10px] font-black px-2 py-1 border-2 border-black uppercase text-center text-white ${
                                        borrow.status === "Approved" ? "bg-neo-green" : "bg-neo-yellow text-black"
                                      }`}>
                                        {borrow.status}
                                      </span>
                                    </div>
                                  </div>

                                  {/* Brutallist Slider/Progress bar indicator */}
                                  <div className="space-y-1">
                                    <div className="flex justify-between font-mono text-[10px] font-black text-zinc-500 uppercase">
                                      <span>Start Date: {borrow.startDate}</span>
                                      <span>Lending Time Track</span>
                                      <span>End Date: {borrow.endDate}</span>
                                    </div>
                                    <div className="w-full h-6 bg-white border-2 border-black relative overflow-hidden">
                                      <div 
                                        className="h-full bg-neo-blue border-r-2 border-black transition-all duration-500"
                                        style={{ width: `${borrow.progress}%` }}
                                      ></div>
                                      <div className="absolute inset-0 flex items-center justify-center font-mono text-[10px] font-black mix-blend-exclusion text-white uppercase">
                                        Progress: {borrow.progress}% complete
                                      </div>
                                    </div>
                                  </div>

                                  {/* Custom actions on holds */}
                                  <div className="flex justify-end gap-2 text-xs font-mono">
                                    <button
                                      onClick={() => {
                                        setBorrows(borrows.filter(b => b.id !== borrow.id));
                                        showToast("Lending reservation cancelled safely", "info");
                                      }}
                                      className="bg-white border-2 border-black px-3 py-1 font-black uppercase text-[10px] hover:bg-neutral-100"
                                    >
                                      Close Hold
                                    </button>
                                    
                                    <button
                                      onClick={() => {
                                        showToast(`Host ${borrow.ownerName} alerted. Contact via porch delivery system.`, "success");
                                      }}
                                      className="bg-neo-yellow-light text-black border-2 border-black px-3 py-1 font-black uppercase text-[10px] hover:bg-neo-yellow"
                                    >
                                      Ping Porch Status
                                    </button>
                                  </div>
                                </div>
                              );
                            })}
                        </div>
                      )}
                    </div>

                  </div>

                  {/* Right Column History feed timeline (5 cols) */}
                  <div className="lg:col-span-4 space-y-6">
                    
                    {/* Points ledger activity list */}
                    <div className="bg-white p-6 neo-border neo-shadow space-y-6">
                      <div className="flex justify-between items-center pb-3 border-b-2 border-black">
                        <h3 className="font-display font-black text-lg uppercase flex items-center gap-1.5">
                          <History className="w-5 h-5 text-neo-red stroke-[2.5]" /> LOCAL ACTIVITY TIMELINE
                        </h3>
                      </div>

                      <div className="relative border-l-4 border-black pl-5 ml-2.5 space-y-6">
                        {ledgers.map((item) => {
                          const isEarn = item.type === "Earn";
                          return (
                            <div key={item.id} className="relative group">
                              {/* Colored node marker */}
                              <div className={`absolute -left-[27px] top-1.5 w-4.5 h-4.5 border-2 border-black rounded-none ${
                                isEarn ? "bg-neo-green" : "bg-neo-red"
                              }`}></div>

                              <div className="space-y-1">
                                <div className="flex justify-between items-center bg-neo-cream p-3 neo-border-sm">
                                  <div className="space-y-0.5">
                                    <p className="font-sans text-xs font-bold text-zinc-800 leading-tight">
                                      {item.description}
                                    </p>
                                    <p className="font-mono text-[10px] text-zinc-500 uppercase font-black">
                                      {item.date}
                                    </p>
                                  </div>

                                  <span className={`text-xs font-mono font-black py-0.5 px-2.5 neo-border-sm text-center shrink-0 ${
                                    isEarn ? "bg-neo-green text-white" : "bg-neo-red text-white"
                                  }`}>
                                    {isEarn ? `+${item.points}` : `-${item.points}`} pts
                                  </span>
                                </div>
                              </div>
                            </div>
                          );
                        })}
                      </div>

                    </div>
                  </div>

                </div>
              </div>
            )}

            {/* VIEW STATUS USER PROFILE PAGE */}
            {currentView === "profile" && (
              <div className="w-full max-w-7xl mx-auto px-4 py-8 animate-fade-in" id="profile-view">
                
                {/* Profile Cover Header */}
                <div className="bg-neo-blue text-white neo-border neo-shadow p-6 md:p-10 mb-8 relative overflow-hidden flex flex-col md:flex-row items-center gap-8">
                  {/* Decorative background grid elements */}
                  <div className="absolute top-0 right-0 w-32 h-32 bg-neo-yellow opacity-10 rounded-full transform translate-x-10 -translate-y-10"></div>
                  
                  {/* Avatar section */}
                  <div className="relative z-10 shrink-0 flex flex-col items-center">
                    <div className="w-32 h-32 md:w-36 md:h-36 border-8 border-black shadow-[6px_6px_0_0_#000] overflow-hidden bg-white hover:rotate-3 transition-transform duration-300 relative group">
                      <img 
                        src={userAvatar} 
                        alt="Meesha Madavan Avatar" 
                        onError={(e) => {
                          e.currentTarget.src = "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200";
                        }}
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                      
                      {/* Transparent Hover Upload Overlay */}
                      <label className="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 flex flex-col items-center justify-center cursor-pointer transition-opacity duration-200">
                        <Smile className="w-6 h-6 text-white mb-1 animate-bounce" />
                        <span className="text-[9px] font-mono font-black text-white uppercase text-center tracking-wider px-1">Upload Photo</span>
                        <input 
                          type="file" 
                          accept="image/*"
                          className="hidden"
                          onChange={(e) => {
                            const file = e.target.files?.[0];
                            if (file) {
                              const reader = new FileReader();
                              reader.onloadend = () => {
                                if (typeof reader.result === 'string') {
                                  handleUpdateProfileAvatar(reader.result);
                                }
                              };
                              reader.readAsDataURL(file);
                            }
                          }}
                        />
                      </label>
                    </div>
                    {/* Badge */}
                    <span className="absolute -bottom-2 right-1 lg:-right-2 bg-neo-orange text-black font-mono font-black text-[10px] uppercase px-2 py-1 border-2 border-black rotate-3 shadow-[2px_2px_0_0_#000] z-20">
                      ★ LOCAL CHAMP
                    </span>
                  </div>

                  {/* Bio Description */}
                  <div className="space-y-4 text-center md:text-left">
                    <div className="space-y-1">
                      <span className="bg-neo-yellow text-black font-mono font-extrabold text-[10px] uppercase px-2 py-0.5 neo-border-sm">
                        Kochi Grid Member #007
                      </span>
                      <h2 className="text-4xl md:text-5xl font-display font-black tracking-tight leading-none uppercase text-white mt-1">
                        Meesha Madavan
                      </h2>
                      <p className="font-display font-black text-neo-yellow text-lg md:text-xl tracking-wider">
                        മീശ മാധവൻ (Local sharing legend)
                      </p>
                    </div>

                    <p className="font-sans text-sm text-zinc-100 max-w-2xl font-medium leading-relaxed">
                      "കള്ളന്മാരിൽ മാന്യൻ!" Lovable prankster turned neighborhood economic hero. I list my specialized equipment, keys, traditional fishing gear, and farming tools on this local grid. Let's build a zero-waste, high-trust circle right down the road!
                    </p>

                    <div className="flex flex-wrap gap-2.5 justify-center md:justify-start">
                      <span className="bg-black text-[#FFDE4D] font-mono text-xs font-bold px-2.5 py-1 neo-border-sm">
                        📍 Chevva Village Node, Kochi
                      </span>
                      <span className="bg-white text-black font-mono text-xs font-bold px-2.5 py-1 neo-border-sm">
                        🏆 Verification Rank: Gold Star
                      </span>
                    </div>
                  </div>
                </div>

                {/* Profile Stats Matrix Grid */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                  <div className="bg-white p-5 neo-border neo-shadow flex flex-col justify-between">
                    <div>
                      <p className="font-mono text-[10px] uppercase font-black text-zinc-400">Credibility score</p>
                      <h4 className="font-display font-black text-2xl uppercase mt-1">Lending Credits</h4>
                    </div>
                    <div className="mt-4 p-3 bg-neo-yellow-light text-black border-2 border-black flex justify-between items-center">
                      <span className="font-display font-black text-3xl">{userPoints} pts</span>
                      <span className="font-mono text-[9px] font-extrabold uppercase bg-black text-[#FFDE4D] px-1.5 py-0.5">Active Balance</span>
                    </div>
                  </div>

                  <div className="bg-white p-5 neo-border neo-shadow flex flex-col justify-between">
                    <div>
                      <p className="font-mono text-[10px] uppercase font-black text-zinc-400">Peer verified</p>
                      <h4 className="font-display font-black text-2xl uppercase mt-1">Local Rating</h4>
                    </div>
                    <div className="mt-4 p-3 bg-neo-green text-white border-2 border-black flex justify-between items-center">
                      <span className="font-display font-black text-3xl">5.0 / 5.0</span>
                      <span className="font-mono text-[9px] font-extrabold uppercase bg-black text-white px-1.5 py-0.5">48 Reviews</span>
                    </div>
                  </div>

                  <div className="bg-white p-5 neo-border neo-shadow flex flex-col justify-between">
                    <div>
                      <p className="font-mono text-[10px] uppercase font-black text-zinc-400">Grid offerings</p>
                      <h4 className="font-display font-black text-2xl uppercase mt-1">Listed Items</h4>
                    </div>
                    <div className="mt-4 p-3 bg-neo-blue text-white border-2 border-black flex justify-between items-center">
                      <span className="font-display font-black text-3xl">
                        {items.filter(item => item.ownerName.includes("Meesha") || item.ownerName.includes("You")).length} items
                      </span>
                      <span className="font-mono text-[9px] font-extrabold uppercase bg-black text-white px-1.5 py-0.5">Active</span>
                    </div>
                  </div>

                  <div className="bg-white p-5 neo-border neo-shadow flex flex-col justify-between">
                    <div>
                      <p className="font-mono text-[10px] uppercase font-black text-zinc-400">Mustache status</p>
                      <h4 className="font-display font-black text-2xl uppercase mt-1">Mustache twirls</h4>
                    </div>
                    <button
                      onClick={() => {
                        showToast("👨🏻 Mustache twirled! മീശ പിരിച്ചു ഭരിപ്പിച്ചു! Trust level elevated.", "success");
                        setUserPoints(prev => Math.min(prev + 1, maxPoints));
                      }}
                      className="mt-4 p-3 bg-neo-orange text-black font-display font-black text-lg border-2 border-black uppercase text-center hover:bg-[#FF8000] hover:scale-105 active:scale-95 transition-all outline-none w-full"
                    >
                      Twirl Mustache (മീശ പിരിക്കാം)
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                  {/* Left: Your active items listed on map */}
                  <div className="lg:col-span-8 bg-white p-6 neo-border neo-shadow space-y-6">
                    <div className="flex justify-between items-baseline border-b-2 border-black pb-3">
                      <h3 className="font-display font-black text-xl uppercase tracking-tight">
                        🛠️ Items Owned & Listed by Meesha Madavan
                      </h3>
                      <span className="text-xs font-mono font-bold text-zinc-500 uppercase">
                        Available on Kerala map grid
                      </span>
                    </div>

                    {items.filter(item => item.ownerName.includes("Meesha") || item.ownerName.includes("You")).length === 0 ? (
                      <div className="p-8 text-center bg-neo-cream border-2 border-dashed border-zinc-400">
                        <p className="font-sans font-bold text-zinc-500 text-sm">
                          You haven't listed any items of your own yet.
                        </p>
                        <button
                          onClick={() => setIsLendingModalOpen(true)}
                          className="mt-3 bg-neo-green text-white px-4 py-2 font-display font-black text-xs neo-border click-press uppercase hover:bg-green-600"
                        >
                          + List tools or cookware
                        </button>
                      </div>
                    ) : (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {items
                          .filter(item => item.ownerName.includes("Meesha") || item.ownerName.includes("You"))
                          .map(item => (
                            <div key={item.id} className="p-4 bg-[#FAF9F6] border-2 border-black flex flex-col justify-between">
                              <div className="flex gap-3 mb-3">
                                <img
                                  src={item.image}
                                  alt={item.title}
                                  className="w-16 h-16 object-cover border-2 border-black bg-white font-mono"
                                />
                                <div>
                                  <h4 className="font-display font-black text-sm leading-tight uppercase text-black">{item.title}</h4>
                                  <p className="font-mono text-[9px] text-zinc-500 mt-1 uppercase mt-1">Price: {item.price} • {item.location}</p>
                                </div>
                              </div>
                              <p className="font-sans text-xs text-zinc-600 font-medium mb-4 line-clamp-2">{item.description}</p>
                              <div className="space-y-3 mt-3 pt-2 border-t border-dashed border-zinc-200">
                                {editingPhotoItemId === item.id ? (
                                  <div className="bg-neo-yellow-light p-2.5 border border-black space-y-2.5 mt-1 text-left">
                                    <p className="font-mono text-[9px] uppercase font-black text-black">Update Listing Image:</p>
                                    
                                    <div className="space-y-2">
                                      <div className="space-y-0.5">
                                        <span className="block text-[8px] font-mono font-black text-zinc-500 uppercase">Option 1: Paste URL</span>
                                        <input 
                                          type="text" 
                                          placeholder="https://images.unsplash.com/..." 
                                          className="w-full text-xs p-1 border border-black bg-white select-text"
                                          value={tempItemImageUrl}
                                          onChange={(e) => setTempItemImageUrl(e.target.value)}
                                        />
                                      </div>

                                      <div className="space-y-0.5">
                                        <span className="block text-[8px] font-mono font-black text-zinc-500 uppercase">Option 2: Upload File</span>
                                        <input 
                                          type="file" 
                                          accept="image/*"
                                          className="w-full text-[9px] p-0.5 border border-black bg-white file:mr-2 file:py-0.2 file:px-1.5 file:border-0 file:text-[8px] file:font-mono file:bg-black file:text-white file:cursor-pointer"
                                          onChange={(e) => {
                                            const file = e.target.files?.[0];
                                            if (file) {
                                              const reader = new FileReader();
                                              reader.onloadend = () => {
                                                if (typeof reader.result === 'string') {
                                                  setTempItemImageUrl(reader.result);
                                                }
                                              };
                                              reader.readAsDataURL(file);
                                            }
                                          }}
                                        />
                                      </div>
                                    </div>

                                    <div className="flex justify-between items-center bg-white p-1.5 border border-black">
                                      <span className="text-[8px] font-mono font-bold text-zinc-400">Preview: {tempItemImageUrl ? "✓ Yes" : "No image"}</span>
                                      <div className="flex gap-1.5">
                                        <button 
                                          onClick={() => {
                                            setEditingPhotoItemId(null);
                                            setTempItemImageUrl("");
                                          }}
                                          className="text-[8px] font-mono font-extrabold bg-white border border-black px-1.5 py-0.5 uppercase"
                                        >
                                          Cancel
                                        </button>
                                        <button 
                                          onClick={() => {
                                            if (tempItemImageUrl.trim()) {
                                              handleUpdateItemImage(item.id, tempItemImageUrl.trim());
                                              setEditingPhotoItemId(null);
                                              setTempItemImageUrl("");
                                            } else {
                                              showToast("Please provide/upload an image URL first", "error");
                                            }
                                          }}
                                          className="text-[8px] font-mono font-extrabold bg-neo-green text-white border border-black px-1.5 py-0.5 uppercase"
                                        >
                                          Save
                                        </button>
                                      </div>
                                    </div>
                                  </div>
                                ) : (
                                  <div className="flex justify-between items-center text-xs">
                                    <span className="font-mono font-bold text-[9px] uppercase bg-neo-green text-white px-1.5 py-0.5 border border-black">
                                      🟢 Active
                                    </span>
                                    <div className="flex gap-2">
                                      <button
                                        onClick={() => {
                                          setEditingPhotoItemId(item.id);
                                          setTempItemImageUrl(item.image);
                                        }}
                                        className="text-neo-blue font-mono font-bold hover:underline uppercase text-[9px] cursor-pointer"
                                      >
                                        Change Photo
                                      </button>
                                      <button
                                        onClick={() => handleRemoveListing(item.id, item.title)}
                                        className="text-neo-red font-mono font-bold hover:underline uppercase text-[9px] cursor-pointer"
                                      >
                                        Remove listing
                                      </button>
                                    </div>
                                  </div>
                                )}
                              </div>
                            </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Right: Quick Settings & Vouchers */}
                  <div className="lg:col-span-4 bg-white p-6 neo-border neo-shadow space-y-6 text-left">
                    <h3 className="font-display font-black text-xl uppercase tracking-tight border-b-2 border-black pb-3">
                      🔐 Chevva Lockbox Node
                    </h3>
                    
                    <div className="space-y-4">
                      <div className="p-3 bg-neo-yellow-light border-2 border-black space-y-1">
                        <p className="font-display font-black text-xs uppercase text-zinc-800">Mustache Security Status:</p>
                        <p className="font-mono text-[11px] font-bold text-zinc-600 uppercase">
                          No reports or actions. All items borrowed returned within due date. Verified local index safe.
                        </p>
                      </div>

                      <div className="p-3 bg-blue-50 border-2 border-black space-y-3">
                        <p className="font-display font-black text-xs uppercase text-zinc-800">Quick Profile Settings</p>
                        
                        <div className="space-y-1">
                          <label className="block text-[9px] font-mono font-black uppercase text-zinc-500">Current Node zone:</label>
                          <input 
                            type="text" 
                            className="w-full text-xs font-bold font-mono p-1 border-2 border-black bg-white" 
                            defaultValue="Chevva Village, Kochi"
                          />
                        </div>

                        {/* PROFILE PHOTO CHANGER IMPLEMENTATION */}
                        <div className="space-y-2 border-t border-dashed border-zinc-400 pt-2.5">
                          <label className="block text-[9px] font-mono font-black uppercase text-zinc-700">Change Profile Photo:</label>
                          
                          {/* Option 1: URL input */}
                          <div className="space-y-0.5">
                            <span className="block text-[8px] font-mono font-bold text-zinc-500 uppercase">Option 1: Paste Avatar URL</span>
                            <input 
                              type="text" 
                              placeholder="https://images.unsplash.com/..." 
                              className="w-full text-[10px] p-1 border border-black bg-white font-mono select-text"
                              value={userAvatar.startsWith("data:") ? "" : userAvatar}
                              onChange={(e) => {
                                if (e.target.value.trim()) {
                                  handleUpdateProfileAvatar(e.target.value.trim());
                                }
                              }}
                            />
                          </div>

                          {/* Option 2: Upload File picker */}
                          <div className="space-y-0.5">
                            <span className="block text-[8px] font-mono font-bold text-zinc-500 uppercase">Option 2: Upload File</span>
                            <input 
                              type="file" 
                              accept="image/*"
                              className="w-full text-[9px] p-0.5 border border-black bg-white file:mr-2 file:py-0.2 file:px-1.5 file:border-0 file:text-[8px] file:font-mono file:bg-black file:text-white file:cursor-pointer"
                              onChange={(e) => {
                                const file = e.target.files?.[0];
                                if (file) {
                                  const reader = new FileReader();
                                  reader.onloadend = () => {
                                    if (typeof reader.result === 'string') {
                                      handleUpdateProfileAvatar(reader.result);
                                    }
                                  };
                                  reader.readAsDataURL(file);
                                }
                              }}
                            />
                          </div>
                        </div>

                        <button 
                          onClick={() => showToast("Profile settings saved successfully!", "success")}
                          className="w-full bg-black text-[#FFDE4D] text-[10px] font-mono font-black py-1 px-2 border border-black uppercase text-center mt-2 cursor-pointer"
                        >
                          Save changes
                        </button>
                      </div>

                      <div className="p-4 border-2 border-black border-dashed text-center space-y-2 bg-[#FAF9F6]">
                        <p className="font-mono text-[11px] font-black uppercase text-zinc-500">Quick Actions</p>
                        <div className="grid grid-cols-2 gap-2">
                          <button
                            onClick={() => setCurrentView("browser")}
                            className="bg-white border-2 border-black py-1.5 px-2 font-display font-black text-xs uppercase hover:bg-zinc-100"
                          >
                            Browse Feed
                          </button>
                          <button
                            onClick={() => setCurrentView("dashboard")}
                            className="bg-neo-yellow border-2 border-black py-1.5 px-2 font-display font-black text-xs uppercase hover:bg-yellow-400"
                          >
                            Dashboard
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

              </div>
            )}

          </>
        )}

      </main>

      {/* LEND AN ITEM BRUTALIST DIALOG POPUP MODAL */}
      {isLendingModalOpen && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center p-4 z-50 animate-fade-in">
          
          <div className="bg-white border-8 border-black p-6 md:p-8 w-full max-w-2xl neo-shadow-lg relative overflow-y-auto max-h-[90vh]">
            
            {/* Close button */}
            <button 
              onClick={() => setIsLendingModalOpen(false)}
              className="absolute top-4 right-4 bg-neo-cream border-4 border-black p-2 hover:bg-zinc-200 text-black inline-block leading-none click-press"
            >
              <X className="w-6 h-6 stroke-[3]" />
            </button>

            <div className="mb-6">
              <span className="bg-neo-orange text-black font-mono font-bold text-xs uppercase px-2.5 py-1.5 neo-border-sm tracking-wider inline-block mb-3 animate-pulse">
                ★ Share Local Grid ★
              </span>
              <h2 className="text-3xl md:text-4xl font-display font-black uppercase text-black">
                Lend out an item
              </h2>
              <p className="font-sans text-xs text-zinc-500 font-bold uppercase mt-1">
                Accumulate points by sharing spare patio extractors, diagnostics, or tools safely.
              </p>
            </div>

            {/* Modal Input Form */}
            <form onSubmit={handleCreateListing} className="space-y-5">
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                
                {/* Item Details Fields */}
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-mono font-black uppercase mb-1.5 text-zinc-600">
                      1. Title / Name of Item
                    </label>
                    <input
                      type="text"
                      required
                      value={newItemTitle}
                      onChange={(e) => setNewItemTitle(e.target.value)}
                      placeholder="E.g., OBD2 Code Scanner Tool"
                      className="w-full p-2.5 text-xs font-bold border-4 border-black focus:outline-none focus:bg-neo-cream placeholder-zinc-400"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono font-black uppercase mb-1.5 text-zinc-600">
                      2. Exchange Medium Option
                    </label>
                    <div className="grid grid-cols-3 gap-1.5">
                      {(["Points", "Barter", "Cash"] as const).map((type) => (
                        <button
                          key={type}
                          type="button"
                          onClick={() => setNewItemType(type)}
                          className={`p-2 neo-border-sm text-xs font-black uppercase ${
                            newItemType === type ? "bg-neo-blue text-white" : "bg-white text-black"
                          }`}
                        >
                          {type}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-mono font-black uppercase mb-1.5 text-zinc-600">
                      3. Custom Cost / Price Display
                    </label>
                    <input
                      type="text"
                      value={newItemPriceValue}
                      onChange={(e) => setNewItemPriceValue(e.target.value)}
                      placeholder={
                        newItemType === "Points" ? "E.g., 10 pts" : 
                        newItemType === "Barter" ? "E.g., Trade vacuum attachments" : "E.g., ₹150/day"
                      }
                      className="w-full p-2.5 text-xs font-bold border-4 border-black focus:outline-none focus:bg-neo-cream placeholder-zinc-400"
                    />
                  </div>
                </div>

                {/* Additional details */}
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-mono font-black uppercase mb-1.5 text-zinc-600">
                      4. Description & Terms
                    </label>
                    <textarea
                      required
                      rows={3}
                      value={newItemDesc}
                      onChange={(e) => setNewItemDesc(e.target.value)}
                      placeholder="Explain features here. E.g., clean filter included, suction works on dusty curtains..."
                      className="w-full p-2.5 text-xs font-bold border-4 border-black focus:outline-none focus:bg-neo-cream placeholder-zinc-400"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono font-black uppercase mb-1.5 text-zinc-600">
                      5. Porch Handoff Location (Zip/Sector)
                    </label>
                    <input
                      type="text"
                      value={newItemLocation}
                      onChange={(e) => setNewItemLocation(e.target.value)}
                      placeholder="E.g., Kadavanthra, Kochi (0.4 km away)"
                      className="w-full p-2.5 text-xs font-bold border-4 border-black focus:outline-none focus:bg-neo-cream placeholder-zinc-400"
                    />
                  </div>
                </div>

              </div>

              {/* Vector Preset Thumbnail Selection */}
              <div>
                <label className="block text-xs font-mono font-black uppercase mb-1.5 text-zinc-600">
                  6. Select Preset Thumbnail Asset Or Photo URL
                </label>
                <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                  {imageSelections.map((selection, i) => {
                    const isSelected = newItemImage === selection.url;
                    return (
                      <button
                        key={i}
                        type="button"
                        onClick={() => setNewItemImage(selection.url)}
                        className={`p-1.5 hover:opacity-80 transition-all border-2 text-center text-[10px] leading-tight font-black uppercase ${
                          isSelected ? "border-neo-orange bg-neo-yellow-light text-black" : "border-black bg-white"
                        }`}
                      >
                        <img 
                          src={selection.url} 
                          alt={selection.title} 
                          className="w-full h-8 object-cover mb-1 border border-black"
                        />
                        <span className="block text-[8px] truncate">{selection.title}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* AI-POWERED OPT-IN BOX (Microservices tag & moderation trigger) */}
              <div className="bg-neo-cream p-4.5 border-4 border-black space-y-3">
                <div className="flex justify-between items-center">
                  <h4 className="font-display font-extrabold text-sm uppercase flex items-center gap-1.5">
                    <Sparkles className="w-4.5 h-4.5 text-neo-orange animate-bounce" /> Gemini AI Co-Pilot Optimizer
                  </h4>
                  <button
                    type="button"
                    disabled={isAnalyzing}
                    onClick={handleAIAnalyzeItem}
                    className="bg-black text-[#FFDE4D] hover:bg-zinc-800 disabled:opacity-50 text-[10px] font-mono font-black uppercase py-2 px-3.5 neo-border-sm hover:translate-x-0.5"
                  >
                    {isAnalyzing ? "Processing AI..." : "ANALYZE WITH AI"}
                  </button>
                </div>

                <p className="font-sans text-xs text-zinc-600 font-semibold leading-relaxed">
                  Generates brutalist category tags and certifies that item title passes neighborhood trust criteria before maps submission.
                </p>

                {/* Tags and trust feedback block */}
                {(newItemTags.length > 0 || moderationResult) && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-3 border-t-2 border-black border-dashed font-mono uppercase text-[10px]">
                    <div>
                      <p className="text-zinc-500 font-bold mb-1">Generated Tags:</p>
                      <div className="flex flex-wrap gap-1">
                        {newItemTags.map(t => (
                          <span key={t} className="bg-neo-blue text-white font-bold px-2 py-0.5 neo-border-sm">
                            #{t}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div>
                      <p className="text-zinc-500 font-bold mb-1">Moderation Audit:</p>
                      {moderationResult && (
                        <div className={`flex items-center gap-1.5 font-bold p-1.5 neo-border-sm bg-white ${
                          moderationResult.approved ? "text-neo-green" : "text-neo-red"
                        }`}>
                          {moderationResult.approved ? (
                            <CheckCircle className="w-3.5 h-3.5" />
                          ) : (
                            <AlertCircle className="w-3.5 h-3.5 animate-pulse" />
                          )}
                          <span className="truncate">{moderationResult.approved ? "APPROVED FOR LENDING" : "GUIDELINES REJECTION"}</span>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>

              {/* Submit trigger group */}
              <div className="flex justify-end gap-3 pt-4 border-t-4 border-black">
                <button
                  type="button"
                  onClick={() => setIsLendingModalOpen(false)}
                  className="bg-white hover:bg-neutral-100 border-4 border-black px-5 py-3 text-xs font-display font-black uppercase"
                >
                  Cancel
                </button>
                
                <button
                  type="submit"
                  disabled={moderationResult ? !moderationResult.approved : false}
                  className="bg-neo-green text-white hover:bg-emerald-600 border-4 border-black px-6 py-3 text-xs font-display font-black uppercase disabled:opacity-50 flex items-center gap-1"
                >
                  <Check className="w-4 h-4 stroke-[3]" /> Register Hold Listing (+5 pts)
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

      {/* FOOTER STATUS MARGINS */}
      <footer className="mt-auto h-12 bg-black text-[#10B981] flex flex-col md:flex-row items-center justify-between px-6 font-mono text-[10px] uppercase tracking-wider gap-1 py-4 md:py-0">
        <div className="flex gap-4">
          <span>🎯 Status: LOCAL NETWORK ACTIVE</span>
          <span className="hidden md:inline">•</span>
          <span>Nodes: 1,429 (GREENWOOD SUB-REGION)</span>
        </div>
        <div>
          <span>© 2026 NEIGHBORSHARE PROTOCOL V1.2.5 — POWERED BY GEMINI PROTOTYPING</span>
        </div>
      </footer>
    </div>
  );
}

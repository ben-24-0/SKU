export interface Item {
  id: string;
  title: string;
  description: string;
  ownerName: string;
  ownerAvatar: string;
  ownerRating: number;
  ownerRatingCount: number;
  distance: number; // in miles
  price: string; // e.g., "15 pts", "$5/day", "Barter"
  type: "Points" | "Barter" | "Cash";
  category: string;
  image: string;
  available: boolean;
  location: string;
  condition: string;
  trustMetrics: string;
}

export interface BorrowRequest {
  id: string;
  itemId: string;
  itemTitle: string;
  itemImage: string;
  ownerName: string;
  type: "Points" | "Barter" | "Cash";
  price: string;
  startDate: string;
  endDate: string;
  status: "Pending" | "Approved" | "Declined" | "Completed";
  progress: number; // 0 to 100 for brutalist progress bar
  remainingTime: string;
}

export interface PointsLedger {
  id: string;
  type: "Earn" | "Spend";
  description: string;
  points: number;
  date: string;
}

export interface ChatMessage {
  id: string;
  sender: "user" | "owner" | "system";
  text: string;
  timestamp: string;
}

export interface CommunityRequest {
  id: string;
  title: string;
  description: string;
  category: string;
  requesterName: string;
  requestedDate: string;
  urgency: "Urgent" | "Moderate" | "Flexible";
  preferredExchange: "Points" | "Barter" | "Cash" | "Any";
  location: string;
  offersReceived: number;
  image?: string;
}

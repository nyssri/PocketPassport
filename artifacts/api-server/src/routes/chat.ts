import { Router, type IRouter } from "express";
import { SendChatMessageBody, SendChatMessageResponse } from "@workspace/api-zod";

const router: IRouter = Router();

const TRAVEL_RESPONSES: Record<string, { message: string; suggestions: string[] }> = {
  restaurant: {
    message: "Great choice! Here are some family-friendly spots:\n\n**Gonpachi Nishi-Azabu** - Known as the \"Kill Bill restaurant.\" Kid-friendly, soba noodles & tempura. ~¥3,500/person. 12 min walk.\n\n**Katsukura Tonkatsu** - Premium tonkatsu with kids menu. Booths available. ~¥2,800/person. 8 min walk.\n\n**Ichiran Ramen** - Individual booth-style seating, customize your ramen. Great for families. ~¥1,200/person.",
    suggestions: ["Show me on map", "Any vegetarian options?", "What about breakfast?"],
  },
  safety: {
    message: "Japan is generally very safe! 🌙 It ranks among the safest countries globally. A few tips:\n\n✅ Well-lit streets with 24hr convenience stores\n✅ Avoid Kabukicho area in Shinjuku late at night with kids\n✅ Trains stop ~midnight; keep taxi app ready\n✅ Emergency number: 110 (police) or 119 (ambulance)",
    suggestions: ["Emergency contacts", "Hospital nearby?", "Lost and found"],
  },
  transport: {
    message: "Getting around Tokyo is easy! 🚃\n\n**Suica/Pasmo Card** - Get one at any station. Works on trains, buses, and convenience stores.\n\n**JR Pass** - Worth it if you're traveling between cities. 7-day pass: ¥50,000.\n\n**Tips**: Avoid rush hour (7:30-9:30 AM). Download Google Maps offline for subway navigation.",
    suggestions: ["Buy JR Pass", "Airport transfer", "Day trip options"],
  },
  default: {
    message: "I'd be happy to help with your trip! I can assist with restaurant recommendations, safety tips, transportation advice, local customs, currency conversion, and much more. What would you like to know?",
    suggestions: ["🍜 Food recommendations", "🚃 Transportation tips", "🎌 Local customs", "💴 Currency help"],
  },
};

function getResponse(message: string) {
  const lower = message.toLowerCase();
  if (lower.includes("restaurant") || lower.includes("food") || lower.includes("eat")) {
    return TRAVEL_RESPONSES.restaurant;
  }
  if (lower.includes("safe") || lower.includes("danger") || lower.includes("security")) {
    return TRAVEL_RESPONSES.safety;
  }
  if (lower.includes("transport") || lower.includes("train") || lower.includes("subway") || lower.includes("bus")) {
    return TRAVEL_RESPONSES.transport;
  }
  return TRAVEL_RESPONSES.default;
}

router.post("/chat", (req, res) => {
  const data = SendChatMessageBody.parse(req.body);
  const response = getResponse(data.message);
  res.json(SendChatMessageResponse.parse({
    message: response.message,
    suggestions: response.suggestions,
    timestamp: new Date().toISOString(),
  }));
});

export default router;

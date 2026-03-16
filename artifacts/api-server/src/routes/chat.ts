import { Router, type IRouter } from "express";
import { SendChatMessageBody, SendChatMessageResponse } from "@workspace/api-zod";

const router: IRouter = Router();

const TRAVEL_RESPONSES: Record<string, { message: string; suggestions: string[] }> = {
  restaurant: {
    message: "Great choice! Here are some family-friendly spots near Shibuya:\n\n**Gonpachi Nishi-Azabu** - Known as the \"Kill Bill restaurant.\" Kid-friendly, soba noodles & tempura. ~¥3,500/person. 12 min walk.\n\n**Katsukura Tonkatsu** - Premium tonkatsu with kids menu. Booths available. ~¥2,800/person. 8 min walk.\n\n**Ichiran Ramen** - Individual booth-style seating, customize your ramen. Great for families. ~¥1,200/person.",
    suggestions: ["Any vegetarian options?", "What about breakfast?", "Kid-friendly places?"],
  },
  dietary: {
    message: "Tokyo is surprisingly accommodating for dietary needs! Here are some options:\n\n**Vegetarian/Vegan:**\n✅ Ain Soph Ripple (Shinjuku) — 100% vegan burgers & desserts\n✅ T's TanTan (Tokyo Station) — Vegan ramen, amazing broth\n✅ Nagi Shokudo (Shibuya) — Fully vegan Japanese home cooking\n\n**Gluten-Free:**\n✅ Afuri Ramen — Offers rice noodle substitutes\n✅ Most sushi places are naturally GF (just ask for tamari)\n\n**Halal:**\n✅ Naritaya (Asakusa) — Halal-certified ramen\n✅ Gyumon (Shibuya) — Halal wagyu yakiniku\n\n**Allergies:** Say \"arerugi ga arimasu\" (I have allergies) — most restaurants have allergy cards in English.",
    suggestions: ["Vegan desserts?", "Kid-friendly with allergies?", "Halal near me"],
  },
  safety: {
    message: "Japan is generally very safe! 🌙 It ranks among the safest countries globally. A few tips:\n\n✅ Well-lit streets with 24hr convenience stores everywhere\n✅ Avoid Kabukicho area in Shinjuku late at night with kids\n✅ Trains stop ~midnight; keep taxi app ready\n✅ Emergency number: 110 (police) or 119 (ambulance)\n\n**Safest neighborhoods for families:**\n⭐ Shibuya/Harajuku — Very safe, lively, great for teens\n⭐ Asakusa — Traditional, calm, family-friendly\n⭐ Odaiba — Waterfront, spacious, kid-friendly attractions\n⭐ Shinjuku (south side) — Safe with great parks and views",
    suggestions: ["Neighborhood safety map", "Hospital nearby?", "Emergency phrases"],
  },
  accommodation: {
    message: "Here are my top accommodation recommendations by area and budget:\n\n**Budget-Friendly (¥8,000-15,000/night):**\n🏨 Tokyu Stay Shibuya — Great location, in-room washer, family rooms\n🏨 Dormy Inn Premium — Free late-night ramen, hot spring bath!\n\n**Mid-Range (¥15,000-30,000/night):**\n🏨 Hotel Gracery Shinjuku — The Godzilla hotel! Kids love it\n🏨 Mitsui Garden Hotel — Modern, near Ginza shopping\n\n**Splurge (¥30,000+/night):**\n🏨 Park Hyatt Tokyo — \"Lost in Translation\" hotel, stunning views\n🏨 Aman Tokyo — Ultra-luxury with traditional Japanese aesthetics\n\n**Pro tip:** Book in Shibuya or Shinjuku for best access to train lines. Airbnb is also excellent for families needing space!",
    suggestions: ["Best area for families?", "Ryokan experience?", "Near train station?"],
  },
  transport: {
    message: "Getting around Tokyo is easy! 🚃\n\n**Suica/Pasmo Card** - Get one at any station. Works on trains, buses, and convenience stores.\n\n**JR Pass** - Worth it if you're traveling between cities. 7-day pass: ¥50,000.\n\n**Tips**: Avoid rush hour (7:30-9:30 AM). Download Google Maps offline for subway navigation.",
    suggestions: ["Buy JR Pass", "Airport transfer", "Day trip options"],
  },
  attractions: {
    message: "Here are the must-see attractions for your Tokyo trip! 🗼\n\n**Can't-Miss (Top Rated):**\n⭐ TeamLab Borderless — Immersive digital art. Book tickets in advance!\n⭐ Senso-ji Temple — Tokyo's oldest temple, stunning at night\n⭐ Meiji Shrine — Peaceful forest shrine in Harajuku\n\n**For Families with Kids:**\n🎡 Odaiba — Digital art, Gundam statue, shopping\n🎡 Ueno Zoo & Park — Great half-day activity\n🎡 Tokyo Disneyland/DisneySea — Worth a full day!\n\n**Hidden Gems:**\n💎 Yanaka District — Old Tokyo neighborhood, cat alley\n💎 Shimokitazawa — Vintage shops, street art, local cafes\n💎 Toyosu Market — See the tuna auction (early morning!)\n\n**Evening:**\n🌃 Shibuya Sky — Best sunset views of the city\n🌃 Golden Gai — Tiny bar alley in Shinjuku (adults only)\n🌃 Akihabara — Neon lights, arcades, anime culture",
    suggestions: ["Book TeamLab tickets", "Day trip to Mt. Fuji?", "Rainy day activities"],
  },
  weather: {
    message: "Here's the weather outlook for Tokyo this week! 🌤\n\n**Current Conditions:** 18°C, Partly Cloudy\n**This Week:** Highs 15-20°C, Lows 8-12°C\n**Rain Chance:** 30% on Thursday\n\n**What to Wear:**\n👕 Light layers — T-shirt + light jacket or cardigan\n👖 Comfortable walking pants or jeans\n🧥 Light jacket for evenings (drops to 8°C after dark)\n👟 Comfortable walking shoes (you'll walk 15,000+ steps/day!)\n🌂 Compact umbrella — spring showers are common\n\n**Pro Tips:**\n✅ Convenience stores sell cheap umbrellas if caught in rain\n✅ Temples/shrines may require removing shoes — wear easy slip-ons\n✅ Indoor attractions are well-heated, so dress in removable layers",
    suggestions: ["Packing checklist", "Rain activities?", "Best time to visit temples"],
  },
  customs: {
    message: "Japanese etiquette is important! Here's what to know: 🎌\n\n**Essential Rules:**\n✅ Bow slightly when greeting — a small nod is fine for tourists\n✅ Remove shoes when entering homes, temples, and some restaurants\n✅ Don't tip! It can be considered rude\n✅ Eat noodles loudly — slurping is a compliment!\n\n**On Trains:**\n🚃 Don't talk on the phone\n🚃 Keep bags on your lap or overhead\n🚃 Give up priority seats for elderly/pregnant\n\n**At Temples/Shrines:**\n⛩ Wash hands at the purification fountain (temizu)\n⛩ Don't point at sacred objects\n⛩ Bow before entering the gate\n\n**Useful Phrases:**\n🗣 \"Sumimasen\" — Excuse me / Sorry\n🗣 \"Arigatou gozaimasu\" — Thank you very much\n🗣 \"Oishii\" — Delicious!\n🗣 \"Eigo wa hanasemasu ka?\" — Do you speak English?",
    suggestions: ["Onsen etiquette?", "Gift-giving customs?", "Chopstick rules"],
  },
  currency: {
    message: "Here's what you need to know about money in Tokyo! 💴\n\n**Cash is King:** Japan is still very cash-based. Always carry ¥10,000-20,000.\n\n**Current Rate:** 1 USD ≈ ¥149.85\n\n**Where to Exchange:**\n✅ ATMs at 7-Eleven and Japan Post — Best rates, available 24/7\n✅ Airport exchanges — Convenient but slightly worse rates\n❌ Avoid hotel exchanges — worst rates\n\n**Typical Costs:**\n🍜 Ramen: ¥800-1,200 ($5-8)\n☕ Coffee: ¥400-600 ($3-4)\n🚃 Single train ride: ¥170-300 ($1-2)\n🍱 Convenience store meal: ¥500-800 ($3-5)\n\n**Pro tip:** IC cards (Suica/Pasmo) reduce the need for coins!",
    suggestions: ["Open currency converter", "Tipping rules?", "Budget tips"],
  },
  default: {
    message: "I'm your personal Tokyo travel expert! 🗼 I can help you with:\n\n🍜 **Restaurant & food recommendations** — including dietary needs\n🏨 **Hotel & accommodation advice** — by budget and area\n🔒 **Safety & neighborhood info** — safest areas for families\n🎌 **Local customs & etiquette** — avoid cultural faux pas\n🗺 **Attractions & activities** — must-sees and hidden gems\n🌤 **Weather & clothing tips** — what to pack and wear\n💴 **Currency & money advice** — where to exchange, typical costs\n🚃 **Transportation guide** — trains, passes, and getting around\n\nJust ask me anything — I'm like having a local friend in Tokyo!",
    suggestions: ["🍜 Food recommendations", "🚃 Transportation tips", "🎌 Local customs", "🏨 Where to stay"],
  },
};

function getResponse(message: string) {
  const lower = message.toLowerCase();
  if (lower.includes("vegetarian") || lower.includes("vegan") || lower.includes("gluten") || lower.includes("halal") || lower.includes("allergy") || lower.includes("allergies") || lower.includes("dietary") || lower.includes("celiac")) {
    return TRAVEL_RESPONSES.dietary;
  }
  if (lower.includes("restaurant") || lower.includes("food") || lower.includes("eat") || lower.includes("ramen") || lower.includes("sushi") || lower.includes("dinner") || lower.includes("lunch") || lower.includes("breakfast")) {
    return TRAVEL_RESPONSES.restaurant;
  }
  if (lower.includes("hotel") || lower.includes("accommodation") || lower.includes("stay") || lower.includes("hostel") || lower.includes("ryokan") || lower.includes("airbnb") || lower.includes("where to sleep")) {
    return TRAVEL_RESPONSES.accommodation;
  }
  if (lower.includes("safe") || lower.includes("danger") || lower.includes("security") || lower.includes("neighborhood") || lower.includes("area") || lower.includes("emergency")) {
    return TRAVEL_RESPONSES.safety;
  }
  if (lower.includes("transport") || lower.includes("train") || lower.includes("subway") || lower.includes("bus") || lower.includes("taxi") || lower.includes("suica") || lower.includes("jr pass")) {
    return TRAVEL_RESPONSES.transport;
  }
  if (lower.includes("attraction") || lower.includes("sight") || lower.includes("visit") || lower.includes("temple") || lower.includes("shrine") || lower.includes("museum") || lower.includes("things to do") || lower.includes("activity") || lower.includes("activities")) {
    return TRAVEL_RESPONSES.attractions;
  }
  if (lower.includes("weather") || lower.includes("rain") || lower.includes("cold") || lower.includes("hot") || lower.includes("wear") || lower.includes("pack") || lower.includes("clothing") || lower.includes("clothes") || lower.includes("umbrella") || lower.includes("jacket")) {
    return TRAVEL_RESPONSES.weather;
  }
  if (lower.includes("custom") || lower.includes("etiquette") || lower.includes("culture") || lower.includes("bow") || lower.includes("tip") || lower.includes("polite") || lower.includes("phrase") || lower.includes("japanese word")) {
    return TRAVEL_RESPONSES.customs;
  }
  if (lower.includes("money") || lower.includes("currency") || lower.includes("yen") || lower.includes("exchange") || lower.includes("cash") || lower.includes("atm") || lower.includes("cost") || lower.includes("budget") || lower.includes("cheap") || lower.includes("expensive")) {
    return TRAVEL_RESPONSES.currency;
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

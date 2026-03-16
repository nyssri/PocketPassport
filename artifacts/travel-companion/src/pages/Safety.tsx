import { AppLayout } from "@/components/layout/AppLayout";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Shield, Star, MapPin, Hotel, AlertTriangle, Phone, ChevronRight } from "lucide-react";
import { motion } from "framer-motion";

interface Neighborhood {
  name: string;
  safetyRating: number;
  safetyLabel: string;
  vibe: string;
  bestFor: string[];
  stayPick: string;
  stayPrice: string;
  highlight: string;
  color: string;
}

interface SafetyProps {
  tripId?: string;
}

const neighborhoods: Neighborhood[] = [
  {
    name: "Shibuya / Harajuku",
    safetyRating: 4.5,
    safetyLabel: "Very Safe",
    vibe: "Trendy, energetic, great nightlife",
    bestFor: ["Teens", "Shopping", "Nightlife"],
    stayPick: "Tokyu Stay Shibuya",
    stayPrice: "¥12,000/night",
    highlight: "Steps from Shibuya Crossing & Harajuku's Takeshita Street",
    color: "bg-primary",
  },
  {
    name: "Shinjuku (South)",
    safetyRating: 4.3,
    safetyLabel: "Safe",
    vibe: "Urban hub, excellent transit access",
    bestFor: ["Families", "Business", "Transit"],
    stayPick: "Hotel Gracery Shinjuku",
    stayPrice: "¥18,000/night",
    highlight: "The Godzilla hotel! Major train hub for day trips",
    color: "bg-violet-500",
  },
  {
    name: "Asakusa",
    safetyRating: 4.8,
    safetyLabel: "Very Safe",
    vibe: "Traditional, calm, family-friendly",
    bestFor: ["Families", "Culture", "Budget"],
    stayPick: "Gate Hotel Kaminarimon",
    stayPrice: "¥15,000/night",
    highlight: "Walk to Senso-ji Temple, authentic old-Tokyo charm",
    color: "bg-success",
  },
  {
    name: "Odaiba",
    safetyRating: 4.9,
    safetyLabel: "Very Safe",
    vibe: "Waterfront, spacious, kid-friendly",
    bestFor: ["Kids", "Relaxed", "Views"],
    stayPick: "Hilton Tokyo Odaiba",
    stayPrice: "¥22,000/night",
    highlight: "TeamLab, Gundam, beaches — perfect for families with kids",
    color: "bg-blue-500",
  },
  {
    name: "Ginza",
    safetyRating: 4.7,
    safetyLabel: "Very Safe",
    vibe: "Upscale, polished, luxury shopping",
    bestFor: ["Couples", "Luxury", "Dining"],
    stayPick: "Mitsui Garden Hotel Ginza",
    stayPrice: "¥25,000/night",
    highlight: "Tokyo's most prestigious shopping and dining district",
    color: "bg-amber-500",
  },
];

const emergencyContacts = [
  { label: "Police", number: "110", icon: "🚔" },
  { label: "Ambulance / Fire", number: "119", icon: "🚑" },
  { label: "Tourist Helpline", number: "050-3816-2787", icon: "📞" },
  { label: "Embassy (US)", number: "03-3224-5000", icon: "🏛" },
];

export default function Safety({ tripId = "1" }: SafetyProps) {
  return (
    <AppLayout tripId={tripId}>
      <div className="p-6 pb-32 space-y-8">
        <div>
          <h2 className="text-2xl font-display font-bold text-foreground mb-1">Safety & Neighborhoods</h2>
          <p className="text-sm text-muted-foreground">Tokyo, Japan · Area guide & stay recommendations</p>
        </div>

        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
          <Card className="border-success/30 bg-success/5 overflow-hidden shadow-sm">
            <CardContent className="p-4 flex items-start gap-4">
              <div className="h-10 w-10 rounded-full bg-success/10 flex items-center justify-center shrink-0 mt-0.5">
                <Shield className="h-5 w-5 text-success" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground text-sm mb-1">Overall Safety Rating</h3>
                <div className="flex items-center gap-2 mb-2">
                  <div className="flex">
                    {[1,2,3,4,5].map(i => (
                      <Star key={i} className={`h-4 w-4 ${i <= 4 ? 'text-warning fill-warning' : 'text-warning/30'}`} />
                    ))}
                  </div>
                  <span className="text-sm font-bold text-success">4.6/5</span>
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Japan ranks as one of the safest countries for travelers worldwide. Tokyo has extremely low crime rates and is safe to walk at night.
                </p>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <div>
          <h3 className="font-display font-semibold text-foreground mb-4 flex items-center gap-2">
            <MapPin className="h-4 w-4 text-primary" />
            Neighborhoods & Where to Stay
          </h3>

          <div className="space-y-4">
            {neighborhoods.map((hood, i) => (
              <motion.div
                key={hood.name}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * i }}
              >
                <Card className="border-border overflow-hidden shadow-sm">
                  <CardContent className="p-0">
                    <div className="p-4 pb-3">
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <div className={`h-2 w-2 rounded-full ${hood.color}`} />
                          <h4 className="font-semibold text-foreground text-sm">{hood.name}</h4>
                        </div>
                        <Badge variant="success" className="text-[10px] py-0">
                          {hood.safetyLabel}
                        </Badge>
                      </div>
                      <p className="text-xs text-muted-foreground mb-3">{hood.vibe}</p>

                      <div className="flex flex-wrap gap-1.5 mb-3">
                        {hood.bestFor.map(tag => (
                          <span key={tag} className="text-[10px] px-2 py-0.5 rounded-full bg-muted border border-border text-muted-foreground">
                            {tag}
                          </span>
                        ))}
                      </div>

                      <div className="text-xs text-muted-foreground leading-relaxed mb-3">
                        💡 {hood.highlight}
                      </div>
                    </div>

                    <div className="bg-muted/30 border-t border-border px-4 py-3 flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Hotel className="h-3.5 w-3.5 text-secondary" />
                        <span className="text-xs font-medium text-foreground">{hood.stayPick}</span>
                      </div>
                      <span className="text-xs font-bold text-primary">{hood.stayPrice}</span>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>
          <Card className="border-border shadow-sm mb-4">
            <CardContent className="p-4">
              <div className="flex items-center gap-2 mb-1">
                <AlertTriangle className="h-4 w-4 text-warning" />
                <h4 className="font-semibold text-foreground text-sm">Areas to Be Cautious</h4>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Kabukicho (north Shinjuku) can be overwhelming at night — avoid with kids after 10pm. Roppongi nightlife area can be pushy with touts. Both are still safe overall, just use common sense.
              </p>
            </CardContent>
          </Card>
        </motion.div>

        <div>
          <h3 className="font-display font-semibold text-foreground mb-3 flex items-center gap-2">
            <Phone className="h-4 w-4 text-primary" />
            Emergency Contacts
          </h3>
          <div className="grid grid-cols-2 gap-3">
            {emergencyContacts.map(contact => (
              <Card key={contact.label} className="border-border shadow-sm">
                <CardContent className="p-3 flex items-center gap-3">
                  <span className="text-lg">{contact.icon}</span>
                  <div>
                    <div className="text-xs font-medium text-foreground">{contact.label}</div>
                    <div className="text-xs font-bold text-primary">{contact.number}</div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </AppLayout>
  );
}

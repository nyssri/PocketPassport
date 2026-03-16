import { AppLayout } from "@/components/layout/AppLayout";
import { Card, CardContent } from "@/components/ui/card";
import { Shield, Star, AlertTriangle, Phone } from "lucide-react";
import { motion } from "framer-motion";

interface SafetyProps {
  tripId?: string;
}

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
          <h2 className="text-2xl font-display font-bold text-foreground mb-1">Safety Guide</h2>
          <p className="text-sm text-muted-foreground">Tokyo, Japan · Safety ratings & emergency info</p>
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

        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}>
          <Card className="border-border shadow-sm">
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

        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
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
        </motion.div>
      </div>
    </AppLayout>
  );
}

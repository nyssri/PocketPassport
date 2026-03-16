import { AppLayout } from "@/components/layout/AppLayout";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";
import { CalendarDays, MapPin, Share2, Printer, Camera } from "lucide-react";

export default function Magazine({ tripId = "1" }: { tripId?: string }) {
  
  return (
    <AppLayout tripId={tripId}>
      <div className="flex flex-col bg-background">
        
        <div className="sticky top-0 z-20 bg-background/90 backdrop-blur-xl border-b border-border py-3 px-6 flex items-center justify-between">
          <h2 className="font-display font-semibold text-foreground">Magazine Preview</h2>
          <Badge className="bg-primary/10 text-primary border-primary/30">Auto-generated</Badge>
        </div>

        <div className="relative h-[60vh] w-full overflow-hidden shrink-0">
          <img 
            src={`${import.meta.env.BASE_URL}images/tokyo-hero.png`} 
            alt="Tokyo Cover" 
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
          
          <div className="absolute bottom-0 left-0 w-full p-8 text-center flex flex-col items-center">
            <span className="uppercase tracking-[0.3em] text-[10px] text-white/60 font-bold mb-4">Volume 01</span>
            <h1 className="text-5xl font-display font-bold text-white drop-shadow-lg leading-tight mb-4">
              TOKYO<br/>DIARIES
            </h1>
            <div className="h-px w-16 bg-primary mb-4" />
            <p className="text-white/80 font-medium tracking-wide">MARCH 12 – 19, 2025</p>
          </div>
        </div>

        <div className="p-6 space-y-12 pb-32 bg-background">
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center space-y-3"
          >
            <span className="text-primary text-sm font-bold tracking-widest uppercase">Chapter I</span>
            <h3 className="text-3xl font-display font-bold text-foreground">Arrival & Neon Dreams</h3>
            <p className="text-muted-foreground text-sm max-w-xs mx-auto leading-relaxed">
              Arrived at Narita Airport and took the Narita Express to Shibuya. Explored the iconic crossing, visited Hachiko, and ended with incredible tonkotsu ramen.
            </p>
            <div className="flex items-center justify-center gap-2 text-xs text-muted-foreground pt-2">
              <MapPin className="h-3 w-3" /> Shibuya, Harajuku, Shinjuku
            </div>
          </motion.div>

          <div className="grid grid-cols-2 gap-2">
            <motion.div 
               initial={{ opacity: 0, scale: 0.9 }}
               whileInView={{ opacity: 1, scale: 1 }}
               viewport={{ once: true }}
               className="col-span-2 aspect-[16/9] rounded-2xl overflow-hidden relative"
            >
              <img src={`${import.meta.env.BASE_URL}images/mag-2.png`} className="w-full h-full object-cover" alt="Shibuya" />
            </motion.div>
            <motion.div 
               initial={{ opacity: 0, scale: 0.9 }}
               whileInView={{ opacity: 1, scale: 1 }}
               viewport={{ once: true }}
               className="aspect-square rounded-2xl overflow-hidden relative"
            >
              <img src={`${import.meta.env.BASE_URL}images/mag-1.png`} className="w-full h-full object-cover" alt="Ramen" />
            </motion.div>
            <motion.div 
               initial={{ opacity: 0, scale: 0.9 }}
               whileInView={{ opacity: 1, scale: 1 }}
               viewport={{ once: true }}
               className="aspect-square rounded-2xl overflow-hidden bg-card flex flex-col items-center justify-center p-4 text-center border border-border"
            >
              <Camera className="h-8 w-8 text-secondary mb-2" />
              <p className="text-xs font-medium text-foreground/80">"Best ramen of my life at Fuunji."</p>
            </motion.div>
          </div>

          <div className="flex items-center justify-center gap-4 py-4">
            <div className="h-px w-12 bg-border" />
            <div className="h-2 w-2 rounded-full bg-primary/50" />
            <div className="h-px w-12 bg-border" />
          </div>

           <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center space-y-3"
          >
            <span className="text-primary text-sm font-bold tracking-widest uppercase">Chapter II</span>
            <h3 className="text-3xl font-display font-bold text-foreground">Temples & Tradition</h3>
            <p className="text-muted-foreground text-sm max-w-xs mx-auto leading-relaxed">
              A peaceful morning walking through Senso-ji temple grounds, experiencing omikuji, and tasting fresh melon pan from Nakamise street vendors.
            </p>
          </motion.div>

          <motion.div 
             initial={{ opacity: 0, scale: 0.9 }}
             whileInView={{ opacity: 1, scale: 1 }}
             viewport={{ once: true }}
             className="aspect-[4/5] w-full rounded-2xl overflow-hidden relative"
          >
            <img src={`${import.meta.env.BASE_URL}images/mag-3.png`} className="w-full h-full object-cover" alt="Temple" />
          </motion.div>

        </div>

        <div className="fixed bottom-[80px] left-0 right-0 p-4 max-w-md mx-auto z-30">
          <div className="glass rounded-2xl p-2 flex gap-2">
            <Button variant="secondary" className="flex-1 rounded-xl bg-card hover:bg-muted border border-border">
              <Share2 className="mr-2 h-4 w-4 text-secondary" /> Share Digital
            </Button>
            <Button className="flex-1 rounded-xl shadow-lg shadow-primary/20">
              <Printer className="mr-2 h-4 w-4" /> Order Print
            </Button>
          </div>
        </div>

      </div>
    </AppLayout>
  );
}

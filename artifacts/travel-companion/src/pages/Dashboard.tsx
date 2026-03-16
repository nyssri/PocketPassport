import { useState } from "react";
import { AppLayout } from "@/components/layout/AppLayout";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useGetTrip, useGetTripActivities } from "@workspace/api-client-react";
import { Link } from "wouter";
import {
  CloudSun, ArrowDownCircle, Camera, CheckCircle2,
  MapPin, Clock, ArrowRight, Wallet, BookOpen, Bot,
  Share2, Shirt, Shield, Sparkles, Building2
} from "lucide-react";
import { motion } from "framer-motion";
import ShareModal from "@/components/ShareModal";

const mockTrip = {
  id: 1,
  destination: "Tokyo",
  country: "Japan",
  startDate: "2025-03-15",
  endDate: "2025-03-22",
  totalDays: 8,
  currentDay: 5,
  progressPercent: 62,
  photoCount: 247,
  status: "active" as const,
  weather: {
    condition: "Partly Cloudy",
    temperature: 18,
    feelsLike: 16,
    humidity: 58
  }
};

const mockActivities = [
  {
    id: 1, tripId: 1, title: "Tsukiji Outer Market Tour",
    date: "2025-03-19", startTime: "10:00 AM", endTime: "12:30 PM",
    status: "active" as const
  },
  {
    id: 2, tripId: 1, title: "TeamLab Borderless",
    date: "2025-03-19", startTime: "2:00 PM", endTime: "5:00 PM",
    status: "upcoming" as const
  },
  {
    id: 3, tripId: 1, title: "Shibuya Sky Sunset",
    date: "2025-03-19", startTime: "5:30 PM", endTime: "7:00 PM",
    status: "upcoming" as const
  }
];

const topAttractions = [
  { name: "TeamLab Borderless", category: "Art & Culture", rating: 4.8, time: "2-3 hrs", emoji: "🎨" },
  { name: "Senso-ji Temple", category: "Historic", rating: 4.7, time: "1-2 hrs", emoji: "⛩" },
  { name: "Shibuya Sky", category: "Viewpoint", rating: 4.6, time: "1 hr", emoji: "🌃" },
  { name: "Meiji Shrine", category: "Nature & Spiritual", rating: 4.7, time: "1-2 hrs", emoji: "🌲" },
];

export default function Dashboard({ tripId = "1" }: { tripId?: string }) {
  const [shareOpen, setShareOpen] = useState(false);
  const numericTripId = parseInt(tripId, 10) || 1;
  const { data: tripData } = useGetTrip(numericTripId, { query: { retry: false } });
  const { data: activitiesData } = useGetTripActivities(numericTripId, { query: { retry: false } });

  const trip = tripData || mockTrip;
  const activities = activitiesData || mockActivities;

  return (
    <AppLayout tripId={tripId}>
      <div className="flex flex-col gap-6 p-6">

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
          className="relative h-48 rounded-3xl overflow-hidden shadow-xl group"
        >
          <img
            src={`${import.meta.env.BASE_URL}images/tokyo-hero.png`}
            alt="Tokyo Adventure"
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />

          <button
            onClick={() => setShareOpen(true)}
            className="absolute top-4 right-4 h-9 w-9 rounded-full bg-white/20 backdrop-blur-md border border-white/30 flex items-center justify-center hover:bg-white/30 transition-colors z-10"
          >
            <Share2 className="h-4 w-4 text-white" />
          </button>

          <div className="absolute bottom-0 left-0 right-0 p-5 flex flex-col gap-2">
            <h2 className="text-2xl font-display font-bold text-white drop-shadow-md">
              {trip.destination} Adventure
            </h2>
            <p className="text-sm text-white/80 font-medium">
              {trip.totalDays} Days · Mar 15 – Mar 22, 2025
            </p>

            <div className="flex items-center gap-3 mt-1">
              <Badge variant="success" className="bg-success/20 text-success border border-success/30 gap-1.5 py-1">
                <ArrowDownCircle className="h-3 w-3" /> Synced
              </Badge>
              <Badge className="bg-white/20 text-white border border-white/30 gap-1.5 py-1">
                <Camera className="h-3 w-3" /> {trip.photoCount}
              </Badge>
            </div>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
          <Card className="border-border shadow-sm">
            <CardContent className="p-5">
              <div className="flex justify-between items-end mb-3">
                <span className="font-semibold text-foreground">Trip Progress</span>
                <span className="text-primary font-bold text-sm">Day {trip.currentDay} of {trip.totalDays}</span>
              </div>
              <div className="h-3 w-full bg-muted rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-primary to-secondary rounded-full"
                  style={{ width: `${trip.progressPercent}%` }}
                />
              </div>
              <div className="flex justify-between mt-2 text-xs text-muted-foreground font-medium">
                <span>Mar 15</span>
                <span>{trip.progressPercent}% Complete</span>
                <span>Mar 22</span>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
          <Card className="border-border overflow-hidden relative shadow-sm">
            <div className="absolute right-0 top-0 w-32 h-32 bg-warning/10 rounded-full blur-3xl -mr-10 -mt-10 pointer-events-none" />
            <CardContent className="p-5 relative z-10">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-4">
                  <div className="h-14 w-14 rounded-2xl bg-warning/10 flex items-center justify-center">
                    <CloudSun className="h-8 w-8 text-warning" />
                  </div>
                  <div>
                    <h3 className="font-bold text-foreground text-base">{trip.destination}, {trip.country}</h3>
                    <p className="text-xs text-muted-foreground mt-1">{trip.weather?.condition} · Humidity {trip.weather?.humidity}%</p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-3xl font-display font-bold text-foreground">{trip.weather?.temperature}°C</div>
                  <div className="text-[10px] text-muted-foreground">Feels like {trip.weather?.feelsLike}°C</div>
                </div>
              </div>

              <div className="border-t border-border pt-3 mt-1">
                <div className="flex items-center gap-1.5 mb-2">
                  <Shirt className="h-3.5 w-3.5 text-secondary" />
                  <span className="text-xs font-medium text-secondary">What to Wear Today</span>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <span className="text-base">👕</span> Light layers + jacket
                  </div>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <span className="text-base">👟</span> Comfy walking shoes
                  </div>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <span className="text-base">🌂</span> Compact umbrella
                  </div>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <span className="text-base">🧥</span> Evening jacket (8°C)
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <div className="grid grid-cols-2 gap-3">
          <Link href={`/trip/${tripId}/currency`} className="group">
            <Card className="hover:bg-muted/50 border-border transition-all cursor-pointer group-hover:border-primary/30 shadow-sm">
              <CardContent className="p-4 flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                  <Wallet className="h-5 w-5" />
                </div>
                <span className="font-medium text-sm text-foreground">Currency</span>
              </CardContent>
            </Card>
          </Link>
          <Link href={`/trip/${tripId}/documents`} className="group">
            <Card className="hover:bg-muted/50 border-border transition-all cursor-pointer group-hover:border-primary/30 shadow-sm">
              <CardContent className="p-4 flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-secondary/10 flex items-center justify-center text-secondary group-hover:scale-110 transition-transform">
                  <BookOpen className="h-5 w-5" />
                </div>
                <span className="font-medium text-sm text-foreground">Documents</span>
              </CardContent>
            </Card>
          </Link>
          <Link href={`/trip/${tripId}/safety`} className="group">
            <Card className="hover:bg-muted/50 border-border transition-all cursor-pointer group-hover:border-success/30 shadow-sm">
              <CardContent className="p-4 flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-success/10 flex items-center justify-center text-success group-hover:scale-110 transition-transform">
                  <Shield className="h-5 w-5" />
                </div>
                <span className="font-medium text-sm text-foreground">Safety</span>
              </CardContent>
            </Card>
          </Link>
          <Link href={`/trip/${tripId}/chat`} className="group">
            <Card className="hover:bg-muted/50 border-border transition-all cursor-pointer group-hover:border-violet-500/30 shadow-sm">
              <CardContent className="p-4 flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-violet-500/10 flex items-center justify-center text-violet-500 group-hover:scale-110 transition-transform">
                  <Bot className="h-5 w-5" />
                </div>
                <span className="font-medium text-sm text-foreground">AI Expert</span>
              </CardContent>
            </Card>
          </Link>
          <Link href={`/trip/${tripId}/neighborhoods`} className="group col-span-2">
            <Card className="hover:bg-muted/50 border-border transition-all cursor-pointer group-hover:border-amber-500/30 shadow-sm">
              <CardContent className="p-4 flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-amber-500/10 flex items-center justify-center text-amber-500 group-hover:scale-110 transition-transform">
                  <Building2 className="h-5 w-5" />
                </div>
                <span className="font-medium text-sm text-foreground">Neighborhoods & Where to Stay</span>
              </CardContent>
            </Card>
          </Link>
        </div>

        <div className="mt-2">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-primary" />
              <h3 className="font-display font-semibold text-lg text-foreground">Top Attractions</h3>
            </div>
            <Button variant="link" size="sm" className="text-muted-foreground h-auto p-0">View all</Button>
          </div>

          <div className="flex gap-3 overflow-x-auto pb-2 no-scrollbar">
            {topAttractions.map((attraction, i) => (
              <motion.div
                key={attraction.name}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + (i * 0.1) }}
                className="min-w-[160px] shrink-0"
              >
                <Card className="border-border hover:bg-muted/50 transition-colors cursor-pointer h-full shadow-sm">
                  <CardContent className="p-4 flex flex-col gap-2">
                    <span className="text-2xl">{attraction.emoji}</span>
                    <h4 className="font-medium text-foreground text-sm leading-tight">{attraction.name}</h4>
                    <div className="flex items-center gap-1 text-[10px] text-muted-foreground">
                      <span className="text-warning">★</span>
                      <span>{attraction.rating}</span>
                      <span>·</span>
                      <span>{attraction.time}</span>
                    </div>
                    <Badge variant="outline" className="w-fit text-[9px] py-0 border-border text-muted-foreground">
                      {attraction.category}
                    </Badge>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="mt-2">
          <div className="flex items-center justify-between mb-5">
            <h3 className="font-display font-semibold text-lg text-foreground">Upcoming Activities</h3>
            <Button variant="link" size="sm" className="text-muted-foreground h-auto p-0">View all</Button>
          </div>

          <div className="relative pl-4 space-y-6 before:absolute before:inset-y-2 before:left-[21px] before:w-[2px] before:bg-muted">
            {activities.map((act, i) => (
              <motion.div
                key={act.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 + (i * 0.1) }}
                className="relative pl-8"
              >
                <div className={cn(
                  "absolute left-[5px] top-1 h-3 w-3 rounded-full border-2 ring-4 ring-background",
                  act.status === 'active' ? "bg-primary border-primary" : "bg-muted border-border"
                )} />

                <Card className={cn(
                  "border-border shadow-sm",
                  act.status === 'active' ? "shadow-md shadow-primary/5 border-primary/20" : ""
                )}>
                  <CardContent className="p-4">
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="font-medium text-foreground text-sm">{act.title}</h4>
                      {act.status === 'active' && (
                        <span className="text-[10px] font-bold text-primary uppercase tracking-wider bg-primary/10 px-2 py-1 rounded-md">Now</span>
                      )}
                      {act.status === 'upcoming' && i === 1 && (
                        <span className="text-[10px] font-medium text-muted-foreground">In 3 hrs</span>
                      )}
                    </div>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <Clock className="h-3 w-3" />
                      <span>{act.startTime} – {act.endTime}</span>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>

      </div>

      <ShareModal
        isOpen={shareOpen}
        onClose={() => setShareOpen(false)}
        tripName="Tokyo Adventure"
      />
    </AppLayout>
  );
}

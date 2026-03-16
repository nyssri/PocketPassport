import { useState } from "react";
import { useLocation } from "wouter";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useGetTrips, useCreateTrip } from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { motion, AnimatePresence } from "framer-motion";
import {
  Compass, MapPin, Calendar, Users, Sparkles, ChevronRight,
  Plane, Globe, ArrowRight, Sun, Snowflake, Umbrella, Palmtree,
  Heart, Baby, Briefcase, Camera, Utensils, Mountain, Building
} from "lucide-react";

const popularDestinations = [
  { city: "Tokyo", country: "Japan", emoji: "🗼", temp: "18°C", vibe: "Culture & Tech" },
  { city: "Paris", country: "France", emoji: "🗼", temp: "14°C", vibe: "Romance & Art" },
  { city: "Bali", country: "Indonesia", emoji: "🌴", temp: "30°C", vibe: "Beach & Wellness" },
  { city: "New York", country: "USA", emoji: "🗽", temp: "12°C", vibe: "Urban & Foodie" },
  { city: "Barcelona", country: "Spain", emoji: "⛪", temp: "20°C", vibe: "Beach & Culture" },
  { city: "Bangkok", country: "Thailand", emoji: "🛕", temp: "33°C", vibe: "Street Food & Temples" },
];

const travelStyles = [
  { id: "adventure", label: "Adventure", icon: Mountain, color: "text-primary" },
  { id: "relaxation", label: "Relaxation", icon: Sun, color: "text-warning" },
  { id: "culture", label: "Culture", icon: Building, color: "text-violet-500" },
  { id: "foodie", label: "Foodie", icon: Utensils, color: "text-secondary" },
  { id: "family", label: "Family", icon: Baby, color: "text-success" },
  { id: "photography", label: "Photography", icon: Camera, color: "text-blue-500" },
];

const budgetOptions = [
  { id: "budget", label: "Budget", desc: "Hostels & street food" },
  { id: "mid", label: "Mid-range", desc: "Hotels & dining out" },
  { id: "luxury", label: "Luxury", desc: "5-star & fine dining" },
];

export default function Landing() {
  const [, navigate] = useLocation();
  const queryClient = useQueryClient();
  const { data: trips = [], isLoading } = useGetTrips();
  const { mutate: createTrip, isPending } = useCreateTrip({
    mutation: {
      onSuccess: (data: { id: number }) => {
        queryClient.invalidateQueries({ queryKey: ["/api/trips"] });
        navigate(`/trip/${data.id}`);
      },
    },
  });

  const [step, setStep] = useState(0);
  const [destination, setDestination] = useState("");
  const [country, setCountry] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [selectedStyles, setSelectedStyles] = useState<string[]>([]);
  const [budget, setBudget] = useState("");
  const [travelers, setTravelers] = useState("2");

  const toggleStyle = (id: string) => {
    setSelectedStyles(prev =>
      prev.includes(id) ? prev.filter(s => s !== id) : prev.length < 3 ? [...prev, id] : prev
    );
  };

  const selectPopular = (dest: typeof popularDestinations[0]) => {
    setDestination(dest.city);
    setCountry(dest.country);
    setStep(1);
  };

  const handleCreateTrip = () => {
    if (!destination || !country || !startDate || !endDate) return;
    createTrip({
      data: {
        destination,
        country,
        startDate,
        endDate,
      },
    });
  };

  const canProceed = () => {
    if (step === 0) return destination && country;
    if (step === 1) return startDate && endDate;
    if (step === 2) return selectedStyles.length > 0;
    if (step === 3) return budget;
    return true;
  };

  const existingTrips = (trips as Array<{ id: number; destination: string; country: string; startDate: string; endDate: string; status: string; progressPercent: number; totalDays: number }>);

  const destEmojis: Record<string, string> = { Tokyo: "🗼", Paris: "🗼", Bali: "🌴", "New York": "🗽", Barcelona: "⛪", Bangkok: "🛕" };

  return (
    <div className="min-h-screen bg-background text-foreground max-w-md mx-auto relative shadow-xl border-x border-border font-sans">
      <div className="relative overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-80 bg-gradient-to-b from-primary/8 via-primary/3 to-transparent pointer-events-none" />
        <div className="absolute top-20 -right-20 w-40 h-40 bg-primary/8 rounded-full blur-3xl" />
        <div className="absolute top-40 -left-20 w-32 h-32 bg-secondary/8 rounded-full blur-3xl" />

        <div className="relative px-6 pt-12 pb-6">
          <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
            <div className="flex items-center gap-3 mb-2">
              <div className="h-12 w-12 rounded-2xl bg-primary flex items-center justify-center shadow-lg shadow-primary/20">
                <Compass className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="font-display font-bold text-xl text-foreground">PocketPassport</h1>
                <p className="text-xs text-muted-foreground">We automate the boring. You bring the fun.</p>
              </div>
            </div>
          </motion.div>

          <div className="h-6" />

          <AnimatePresence mode="wait">
            {step === 0 && (
              <motion.div key="step0" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                <h2 className="text-2xl font-display font-bold text-foreground mb-2">Where to next?</h2>
                <p className="text-sm text-muted-foreground mb-6">Choose a destination or search for your dream trip</p>

                <div className="relative mb-6">
                  <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-primary" />
                  <input
                    value={destination}
                    onChange={(e) => setDestination(e.target.value)}
                    placeholder="City or destination..."
                    className="w-full bg-card border border-border rounded-2xl pl-12 pr-4 py-4 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 text-base shadow-sm"
                  />
                </div>

                {destination && !country && (
                  <div className="mb-6">
                    <div className="relative">
                      <Globe className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-secondary" />
                      <input
                        value={country}
                        onChange={(e) => setCountry(e.target.value)}
                        placeholder="Country..."
                        className="w-full bg-card border border-border rounded-2xl pl-12 pr-4 py-4 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 text-base shadow-sm"
                        autoFocus
                      />
                    </div>
                  </div>
                )}

                <div className="mb-6">
                  <h3 className="text-sm font-semibold text-foreground/80 mb-3 flex items-center gap-2">
                    <Sparkles className="h-4 w-4 text-primary" /> Popular Destinations
                  </h3>
                  <div className="grid grid-cols-2 gap-3">
                    {popularDestinations.map((dest) => (
                      <motion.button
                        key={dest.city}
                        whileTap={{ scale: 0.97 }}
                        onClick={() => selectPopular(dest)}
                        className="text-left bg-card hover:bg-muted/50 border border-border hover:border-primary/30 rounded-2xl p-4 transition-all shadow-sm"
                      >
                        <span className="text-2xl mb-2 block">{dest.emoji}</span>
                        <h4 className="font-semibold text-foreground text-sm">{dest.city}</h4>
                        <p className="text-[11px] text-muted-foreground">{dest.country}</p>
                        <div className="flex items-center justify-between mt-2">
                          <span className="text-[10px] text-muted-foreground">{dest.temp}</span>
                          <span className="text-[10px] text-primary font-medium">{dest.vibe}</span>
                        </div>
                      </motion.button>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {step === 1 && (
              <motion.div key="step1" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                <h2 className="text-2xl font-display font-bold text-foreground mb-2">When are you going?</h2>
                <p className="text-sm text-muted-foreground mb-6">
                  <span className="text-primary font-medium">{destination}, {country}</span> — set your travel dates
                </p>

                <div className="space-y-4 mb-6">
                  <div>
                    <label className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-2 block">Start Date</label>
                    <div className="relative">
                      <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-primary" />
                      <input
                        type="date"
                        value={startDate}
                        onChange={(e) => setStartDate(e.target.value)}
                        className="w-full bg-card border border-border rounded-2xl pl-12 pr-4 py-4 text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 shadow-sm"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-2 block">End Date</label>
                    <div className="relative">
                      <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-secondary" />
                      <input
                        type="date"
                        value={endDate}
                        onChange={(e) => setEndDate(e.target.value)}
                        min={startDate}
                        className="w-full bg-card border border-border rounded-2xl pl-12 pr-4 py-4 text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 shadow-sm"
                      />
                    </div>
                  </div>
                </div>

                <div className="mb-6">
                  <label className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-2 block">Travelers</label>
                  <div className="relative">
                    <Users className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-primary" />
                    <select
                      value={travelers}
                      onChange={(e) => setTravelers(e.target.value)}
                      className="w-full bg-card border border-border rounded-2xl pl-12 pr-4 py-4 text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 appearance-none cursor-pointer shadow-sm"
                    >
                      <option value="1">1 traveler — Solo adventure</option>
                      <option value="2">2 travelers — Couple / Duo</option>
                      <option value="3">3-4 travelers — Small group</option>
                      <option value="5">5+ travelers — Large group / Family</option>
                    </select>
                  </div>
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div key="step2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                <h2 className="text-2xl font-display font-bold text-foreground mb-2">Your travel style</h2>
                <p className="text-sm text-muted-foreground mb-6">Pick up to 3 that match your vibe</p>

                <div className="grid grid-cols-3 gap-3 mb-6">
                  {travelStyles.map((style) => {
                    const isSelected = selectedStyles.includes(style.id);
                    return (
                      <motion.button
                        key={style.id}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => toggleStyle(style.id)}
                        className={`flex flex-col items-center gap-2 p-4 rounded-2xl border transition-all ${
                          isSelected
                            ? "bg-primary/10 border-primary/40 ring-1 ring-primary/20"
                            : "bg-card border-border hover:border-primary/20"
                        }`}
                      >
                        <style.icon className={`h-6 w-6 ${isSelected ? "text-primary" : style.color}`} />
                        <span className={`text-xs font-medium ${isSelected ? "text-primary" : "text-foreground/70"}`}>
                          {style.label}
                        </span>
                      </motion.button>
                    );
                  })}
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div key="step3" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                <h2 className="text-2xl font-display font-bold text-foreground mb-2">What's your budget?</h2>
                <p className="text-sm text-muted-foreground mb-6">We'll tailor recommendations accordingly</p>

                <div className="space-y-3 mb-6">
                  {budgetOptions.map((opt) => {
                    const isSelected = budget === opt.id;
                    return (
                      <motion.button
                        key={opt.id}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => setBudget(opt.id)}
                        className={`w-full text-left p-4 rounded-2xl border transition-all flex items-center justify-between ${
                          isSelected
                            ? "bg-primary/10 border-primary/40 ring-1 ring-primary/20"
                            : "bg-card border-border hover:border-primary/20"
                        }`}
                      >
                        <div>
                          <div className={`font-semibold text-sm ${isSelected ? "text-primary" : "text-foreground"}`}>
                            {opt.label}
                          </div>
                          <div className="text-xs text-muted-foreground mt-0.5">{opt.desc}</div>
                        </div>
                        {isSelected && (
                          <div className="h-5 w-5 rounded-full bg-primary flex items-center justify-center">
                            <ArrowRight className="h-3 w-3 text-white" />
                          </div>
                        )}
                      </motion.button>
                    );
                  })}
                </div>

                <Card className="border-border mb-6 shadow-sm">
                  <CardContent className="p-4">
                    <h4 className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-3">Trip Summary</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Destination</span>
                        <span className="text-foreground font-medium">{destination}, {country}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Dates</span>
                        <span className="text-foreground font-medium">{startDate} → {endDate}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Travelers</span>
                        <span className="text-foreground font-medium">{travelers}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Style</span>
                        <span className="text-foreground font-medium">{selectedStyles.join(", ")}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Budget</span>
                        <span className="text-foreground font-medium capitalize">{budget}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )}
          </AnimatePresence>

          {step > 0 && step <= 3 && (
            <div className="flex gap-3 mb-8">
              <Button
                variant="ghost"
                onClick={() => setStep(step - 1)}
                className="flex-1 rounded-2xl py-6 text-muted-foreground hover:text-foreground border border-border"
              >
                Back
              </Button>
              {step < 3 ? (
                <Button
                  onClick={() => setStep(step + 1)}
                  disabled={!canProceed()}
                  className="flex-1 rounded-2xl py-6 text-base font-semibold"
                >
                  Continue <ArrowRight className="h-4 w-4 ml-1" />
                </Button>
              ) : (
                <Button
                  onClick={handleCreateTrip}
                  disabled={!canProceed() || isPending}
                  className="flex-1 rounded-2xl py-6 text-base font-semibold"
                >
                  {isPending ? (
                    <span className="flex items-center gap-2">
                      <span className="animate-spin rounded-full h-4 w-4 border-b-2 border-white" />
                      Creating...
                    </span>
                  ) : (
                    <>
                      <Plane className="h-4 w-4 mr-1" /> Plan My Trip
                    </>
                  )}
                </Button>
              )}
            </div>
          )}

          {step === 0 && destination && country && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
              <Button
                onClick={() => setStep(1)}
                className="w-full rounded-2xl py-6 text-base font-semibold mb-8"
              >
                Continue with {destination} <ArrowRight className="h-4 w-4 ml-1" />
              </Button>
            </motion.div>
          )}

          {(step > 0 || (destination && country)) && (
            <div className="flex items-center justify-center gap-2 mb-8">
              {[0, 1, 2, 3].map((s) => (
                <div
                  key={s}
                  className={`h-1.5 rounded-full transition-all ${
                    s === step ? "w-8 bg-primary" : s < step ? "w-4 bg-primary/40" : "w-4 bg-muted"
                  }`}
                />
              ))}
            </div>
          )}

          {existingTrips.length > 0 && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-display font-semibold text-foreground flex items-center gap-2">
                  <Plane className="h-4 w-4 text-primary" /> Your Trips
                </h3>
                <Badge className="bg-muted border-border text-muted-foreground text-[10px]">
                  {existingTrips.length} {existingTrips.length === 1 ? "trip" : "trips"}
                </Badge>
              </div>

              <div className="space-y-3 pb-8">
                {existingTrips.map((trip) => (
                  <motion.button
                    key={trip.id}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => navigate(`/trip/${trip.id}`)}
                    className="w-full text-left"
                  >
                    <Card className="border-border hover:border-primary/30 transition-all shadow-sm">
                      <CardContent className="p-4 flex items-center gap-4">
                        <div className="h-12 w-12 rounded-2xl bg-primary/10 flex items-center justify-center text-xl shrink-0">
                          {destEmojis[trip.destination] || "✈️"}
                        </div>
                        <div className="flex-1 min-w-0">
                          <h4 className="font-semibold text-foreground text-sm">{trip.destination} Adventure</h4>
                          <p className="text-xs text-muted-foreground">{trip.country} · {trip.totalDays} days</p>
                          <div className="flex items-center gap-2 mt-1.5">
                            <div className="h-1.5 flex-1 bg-muted rounded-full overflow-hidden">
                              <div
                                className="h-full bg-gradient-to-r from-primary to-secondary rounded-full"
                                style={{ width: `${Math.min(trip.progressPercent, 100)}%` }}
                              />
                            </div>
                            <span className="text-[10px] text-primary font-medium">{Math.min(trip.progressPercent, 100)}%</span>
                          </div>
                        </div>
                        <ChevronRight className="h-4 w-4 text-muted-foreground shrink-0" />
                      </CardContent>
                    </Card>
                  </motion.button>
                ))}
              </div>
            </motion.div>
          )}

          {isLoading && (
            <div className="flex justify-center py-8">
              <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-primary" />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

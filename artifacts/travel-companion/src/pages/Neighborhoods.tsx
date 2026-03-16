import { AppLayout } from "@/components/layout/AppLayout";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  MapPin, Star, Hotel, Footprints, Train, Sparkles,
  ChevronDown, ChevronUp, ArrowRight
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useGetTripNeighborhoods } from "@workspace/api-client-react";
import { useState } from "react";

interface NeighborhoodsProps {
  tripId?: string;
}

const colorMap: Record<string, string> = {
  "bg-primary": "bg-primary",
  "bg-violet-500": "bg-violet-500",
  "bg-success": "bg-success",
  "bg-blue-500": "bg-blue-500",
  "bg-amber-500": "bg-amber-500",
};

const colorBorderMap: Record<string, string> = {
  "bg-primary": "border-primary/20",
  "bg-violet-500": "border-violet-500/20",
  "bg-success": "border-success/20",
  "bg-blue-500": "border-blue-500/20",
  "bg-amber-500": "border-amber-500/20",
};

const colorBgMap: Record<string, string> = {
  "bg-primary": "bg-primary/5",
  "bg-violet-500": "bg-violet-500/5",
  "bg-success": "bg-success/5",
  "bg-blue-500": "bg-blue-500/5",
  "bg-amber-500": "bg-amber-500/5",
};

function ScoreBar({ value, max = 100, label }: { value: number; max?: number; label: string }) {
  const pct = Math.round((value / max) * 100);
  return (
    <div className="flex items-center gap-2">
      <span className="text-[10px] text-muted-foreground w-12 shrink-0">{label}</span>
      <div className="flex-1 h-1.5 bg-muted rounded-full overflow-hidden">
        <div
          className="h-full bg-primary rounded-full transition-all duration-700"
          style={{ width: `${pct}%` }}
        />
      </div>
      <span className="text-[10px] font-bold text-foreground w-6 text-right">{value}</span>
    </div>
  );
}

export default function Neighborhoods({ tripId = "1" }: NeighborhoodsProps) {
  const numericTripId = parseInt(tripId, 10) || 1;
  const { data: neighborhoods, isLoading } = useGetTripNeighborhoods(numericTripId);
  const [expanded, setExpanded] = useState<number | null>(null);

  return (
    <AppLayout tripId={tripId}>
      <div className="p-6 pb-32 space-y-6">
        <div>
          <h2 className="text-2xl font-display font-bold text-foreground mb-1">Neighborhoods</h2>
          <p className="text-sm text-muted-foreground">Where to stay & explore</p>
        </div>

        {isLoading && (
          <div className="space-y-4">
            {[1, 2, 3].map(i => (
              <div key={i} className="h-40 rounded-2xl bg-muted animate-pulse" />
            ))}
          </div>
        )}

        {neighborhoods && neighborhoods.length === 0 && (
          <Card className="border-border shadow-sm">
            <CardContent className="p-8 text-center">
              <MapPin className="h-10 w-10 text-muted-foreground mx-auto mb-3" />
              <p className="text-sm text-muted-foreground">No neighborhood data available for this trip yet.</p>
            </CardContent>
          </Card>
        )}

        {neighborhoods && neighborhoods.length > 0 && (
          <div className="space-y-4">
            {neighborhoods.map((hood, i) => {
              const isExpanded = expanded === hood.id;
              const dotColor = colorMap[hood.colorTag || "bg-primary"] || "bg-primary";
              const borderColor = colorBorderMap[hood.colorTag || "bg-primary"] || "border-primary/20";
              const bgColor = colorBgMap[hood.colorTag || "bg-primary"] || "bg-primary/5";

              return (
                <motion.div
                  key={hood.id}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 * i }}
                >
                  <Card className={`border-border overflow-hidden shadow-sm transition-all ${isExpanded ? borderColor : ""}`}>
                    <CardContent className="p-0">
                      <button
                        onClick={() => setExpanded(isExpanded ? null : hood.id)}
                        className="w-full text-left p-4 pb-3"
                      >
                        <div className="flex items-start justify-between mb-2">
                          <div className="flex items-center gap-2.5">
                            <div className={`h-3 w-3 rounded-full ${dotColor}`} />
                            <h4 className="font-semibold text-foreground">{hood.name}</h4>
                          </div>
                          <div className="flex items-center gap-2">
                            <Badge variant="success" className="text-[10px] py-0">
                              {hood.safetyLabel}
                            </Badge>
                            {isExpanded ? (
                              <ChevronUp className="h-4 w-4 text-muted-foreground" />
                            ) : (
                              <ChevronDown className="h-4 w-4 text-muted-foreground" />
                            )}
                          </div>
                        </div>

                        <p className="text-xs text-muted-foreground mb-3">{hood.vibe}</p>

                        <div className="flex flex-wrap gap-1.5 mb-3">
                          {hood.vibeTags?.map((tag: string) => (
                            <span key={tag} className="text-[10px] px-2 py-0.5 rounded-full bg-muted border border-border text-muted-foreground font-medium">
                              {tag}
                            </span>
                          ))}
                        </div>

                        <div className="flex items-center gap-4 text-xs">
                          {hood.walkScore != null && (
                            <div className="flex items-center gap-1 text-muted-foreground">
                              <Footprints className="h-3 w-3" />
                              <span className="font-medium">{hood.walkScore}</span>
                            </div>
                          )}
                          {hood.transitScore != null && (
                            <div className="flex items-center gap-1 text-muted-foreground">
                              <Train className="h-3 w-3" />
                              <span className="font-medium">{hood.transitScore}</span>
                            </div>
                          )}
                          <div className="flex items-center gap-1 text-muted-foreground">
                            <Star className="h-3 w-3 text-warning fill-warning" />
                            <span className="font-medium">{hood.safetyRating}</span>
                          </div>
                          {hood.avgNightlyBudget && (
                            <span className="text-muted-foreground font-medium ml-auto">{hood.avgNightlyBudget}</span>
                          )}
                        </div>
                      </button>

                      <AnimatePresence>
                        {isExpanded && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.25, ease: "easeInOut" }}
                            className="overflow-hidden"
                          >
                            <div className={`px-4 py-4 ${bgColor} border-t border-border space-y-4`}>
                              {hood.highlight && (
                                <div className="flex items-start gap-2">
                                  <Sparkles className="h-3.5 w-3.5 text-primary mt-0.5 shrink-0" />
                                  <p className="text-xs text-foreground leading-relaxed">{hood.highlight}</p>
                                </div>
                              )}

                              <div>
                                <h5 className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold mb-2">Best For</h5>
                                <div className="flex flex-wrap gap-1.5">
                                  {hood.bestFor?.map((tag: string) => (
                                    <span key={tag} className="text-[10px] px-2 py-0.5 rounded-full bg-background border border-border text-foreground font-medium">
                                      {tag}
                                    </span>
                                  ))}
                                </div>
                              </div>

                              {hood.nearbyAttractions && hood.nearbyAttractions.length > 0 && (
                                <div>
                                  <h5 className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold mb-2">Nearby Attractions</h5>
                                  <div className="grid grid-cols-2 gap-1.5">
                                    {hood.nearbyAttractions.map((attr: string) => (
                                      <div key={attr} className="flex items-center gap-1.5 text-xs text-foreground">
                                        <MapPin className="h-2.5 w-2.5 text-primary shrink-0" />
                                        <span className="truncate">{attr}</span>
                                      </div>
                                    ))}
                                  </div>
                                </div>
                              )}

                              {(hood.walkScore != null || hood.transitScore != null) && (
                                <div>
                                  <h5 className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold mb-2">Walkability</h5>
                                  <div className="space-y-1.5">
                                    {hood.walkScore != null && <ScoreBar value={hood.walkScore} label="Walk" />}
                                    {hood.transitScore != null && <ScoreBar value={hood.transitScore} label="Transit" />}
                                  </div>
                                </div>
                              )}
                            </div>

                            {hood.stayPick && (
                              <div className="bg-muted/30 border-t border-border px-4 py-3 flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                  <Hotel className="h-3.5 w-3.5 text-secondary" />
                                  <div>
                                    <span className="text-xs font-medium text-foreground">{hood.stayPick}</span>
                                    {hood.stayType && (
                                      <span className="text-[10px] text-muted-foreground ml-1.5">· {hood.stayType}</span>
                                    )}
                                  </div>
                                </div>
                                <span className="text-xs font-bold text-primary">{hood.stayPrice}</span>
                              </div>
                            )}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </AppLayout>
  );
}

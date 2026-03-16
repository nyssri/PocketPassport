import { useState, useMemo } from "react";
import { AppLayout } from "@/components/layout/AppLayout";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRightLeft, TrendingDown, Star, Utensils, CarTaxiFront, Coffee, ShoppingBag } from "lucide-react";
import { useConvertCurrency } from "@workspace/api-client-react";
import { motion } from "framer-motion";

export default function Currency({ tripId = "1" }: { tripId?: string }) {
  const [amount, setAmount] = useState<string>("1250");
  const [isReversed, setIsReversed] = useState(false);

  const numAmount = parseFloat(amount) || 0;
  const baseCurrency = isReversed ? "JPY" : "USD";
  const targetCurrency = isReversed ? "USD" : "JPY";
  const baseSymbol = isReversed ? "¥" : "$";
  const targetSymbol = isReversed ? "$" : "¥";

  const { data: conversion } = useConvertCurrency(
    { from: baseCurrency, to: targetCurrency, amount: numAmount },
    { query: { enabled: numAmount > 0 } }
  );

  const converted = conversion?.result ?? 0;
  const rate = conversion?.rate ?? (isReversed ? 0.00667 : 149.85);

  const handleSwap = () => {
    setIsReversed(!isReversed);
    if (converted > 0) {
      setAmount(isReversed ? converted.toFixed(2) : converted.toFixed(0));
    }
  };

  const formatConverted = (value: number, currency: string) => {
    if (currency === "JPY") return `¥${value.toLocaleString()}`;
    return `$${value.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  };

  const favorites = useMemo(() => [
    { icon: Utensils, label: "Meal", usd: 15, jpy: Math.round(15 * 149.85) },
    { icon: CarTaxiFront, label: "Taxi/Front", usd: 30, jpy: Math.round(30 * 149.85) },
    { icon: Coffee, label: "Coffee", usd: 5, jpy: Math.round(5 * 149.85) },
  ], []);

  const recents = [
    { icon: ShoppingBag, usd: 85.00, jpy: Math.round(85 * 149.85), desc: "Uniqlo Shopping", time: "2h ago" },
    { icon: Utensils, usd: 42.50, jpy: Math.round(42.5 * 149.85), desc: "Izakaya Dinner", time: "5h ago" },
  ];

  return (
    <AppLayout tripId={tripId}>
      <div className="p-6 space-y-8 pb-32">
        <div>
          <h2 className="text-2xl font-display font-bold text-foreground mb-2">Currency Converter</h2>
          <div className="flex gap-2">
            <span className="text-xs bg-success/10 text-success px-2 py-1 rounded-md font-medium border border-success/30 flex items-center gap-1">
              <TrendingDown className="h-3 w-3" /> Live Rate: 1 {baseCurrency} = {rate} {targetCurrency}
            </span>
            <span className="text-xs text-muted-foreground flex items-center px-2">Updated just now</span>
          </div>
        </div>

        <div className="relative">
          <Card className="border-border rounded-3xl z-10 relative shadow-sm">
            <CardContent className="p-6">
              <div className="flex justify-between items-center mb-4">
                <div className="flex items-center gap-3">
                  <div className="h-8 w-8 rounded-full bg-muted flex items-center justify-center font-bold text-sm border border-border">
                    {baseSymbol}
                  </div>
                  <span className="text-foreground font-medium text-sm">
                    {baseCurrency} – {isReversed ? "Japanese Yen" : "US Dollar"}
                  </span>
                </div>
                <span className="text-xs text-muted-foreground font-medium uppercase tracking-wider">From</span>
              </div>
              <input
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="bg-transparent text-4xl sm:text-5xl font-display font-bold text-foreground w-full focus:outline-none"
                placeholder="0"
              />
            </CardContent>
          </Card>

          <div className="absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 z-20">
            <Button
              size="icon"
              onClick={handleSwap}
              className="h-12 w-12 rounded-full bg-primary hover:bg-primary/90 text-white shadow-xl shadow-primary/30 border-4 border-background"
            >
              <ArrowRightLeft className="h-5 w-5 rotate-90" />
            </Button>
          </div>

          <Card className="bg-muted/30 border-border rounded-3xl mt-[-10px] pt-4 z-0 relative shadow-sm">
            <CardContent className="p-6 pt-8">
              <div className="flex justify-between items-center mb-4">
                <div className="flex items-center gap-3">
                  <div className="h-8 w-8 rounded-full bg-muted flex items-center justify-center font-bold text-sm border border-border">
                    {targetSymbol}
                  </div>
                  <span className="text-foreground font-medium text-sm">
                    {targetCurrency} – {isReversed ? "US Dollar" : "Japanese Yen"}
                  </span>
                </div>
                <span className="text-xs text-muted-foreground font-medium uppercase tracking-wider">To</span>
              </div>
              <div className="text-4xl sm:text-5xl font-display font-bold text-primary truncate">
                {formatConverted(converted, targetCurrency)}
              </div>
            </CardContent>
          </Card>
        </div>

        <div>
          <div className="flex items-center gap-2 mb-4">
            <h3 className="font-semibold text-foreground">Quick Favorites</h3>
            <Star className="h-4 w-4 text-primary" />
          </div>
          <div className="grid grid-cols-3 gap-3">
            {favorites.map((fav, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="bg-card rounded-2xl p-3 border border-border flex flex-col gap-2 hover:bg-muted/50 cursor-pointer transition-colors shadow-sm"
                onClick={() => {
                  if (isReversed) handleSwap();
                  setAmount(fav.usd.toString());
                }}
              >
                <div className="flex items-center gap-2">
                  <fav.icon className="h-3.5 w-3.5 text-secondary" />
                  <span className="text-[10px] text-muted-foreground font-medium uppercase tracking-wider">{fav.label}</span>
                </div>
                <div>
                  <div className="text-sm font-bold text-foreground">${fav.usd}</div>
                  <div className="text-xs font-bold text-primary">¥{fav.jpy.toLocaleString()}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-foreground">Recent Conversions</h3>
            <span className="text-xs text-muted-foreground cursor-pointer hover:text-foreground">View all</span>
          </div>
          <div className="space-y-3">
            {recents.map((item, i) => (
              <Card key={i} className="border-border shadow-sm">
                <CardContent className="p-4 flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="h-10 w-10 rounded-full bg-muted border border-border flex items-center justify-center">
                      <item.icon className="h-4 w-4 text-secondary" />
                    </div>
                    <div>
                      <div className="font-medium text-foreground text-sm">{item.desc}</div>
                      <div className="text-xs text-muted-foreground">{item.time}</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-bold text-foreground text-sm">${item.usd.toFixed(2)}</div>
                    <div className="text-xs font-medium text-primary">¥{item.jpy.toLocaleString()}</div>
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

import { AppLayout } from "@/components/layout/AppLayout";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { Checkbox } from "@/components/ui/checkbox";
import { useGetTripDocuments, useUpdateDocument } from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { FileText, Syringe, Briefcase, Plus, AlertCircle, Package } from "lucide-react";

interface Document {
  id: number;
  tripId: number;
  title: string;
  category: string;
  completed: boolean;
  statusLabel?: string;
  statusType?: string;
}

export default function Documents({ tripId = "1" }: { tripId?: string }) {
  const numericTripId = parseInt(tripId, 10) || 1;
  const queryClient = useQueryClient();
  const { data: documents = [], isLoading } = useGetTripDocuments(numericTripId);
  const { mutate: updateDoc } = useUpdateDocument({
    mutation: {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: [`/api/trips/${numericTripId}/documents`] });
      },
    },
  });

  const toggleDoc = (doc: Document) => {
    const newCompleted = !doc.completed;
    updateDoc({
      tripId: numericTripId,
      documentId: doc.id,
      data: {
        completed: newCompleted,
        statusLabel: newCompleted ? "Done" : "Pending",
        statusType: newCompleted ? "success" : "warning",
      },
    });
  };

  const docs = documents as Document[];
  const completedCount = docs.filter((d) => d.completed).length;
  const progressPercent = docs.length > 0 ? Math.round((completedCount / docs.length) * 100) : 0;

  const getCategoryIcon = (cat: string) => {
    switch (cat) {
      case "visa": return <FileText className="h-4 w-4 text-primary" />;
      case "vaccination": return <Syringe className="h-4 w-4 text-primary" />;
      case "insurance": return <Briefcase className="h-4 w-4 text-primary" />;
      case "booking": return <Package className="h-4 w-4 text-primary" />;
      default: return <Briefcase className="h-4 w-4 text-primary" />;
    }
  };

  const getBadgeVariant = (type: string) => {
    switch (type) {
      case "success": return "success" as const;
      case "warning": return "warning" as const;
      case "neutral": return "secondary" as const;
      default: return "outline" as const;
    }
  };

  const categoryLabels: Record<string, string> = {
    visa: "Documents & Visa",
    insurance: "Insurance",
    vaccination: "Vaccinations",
    booking: "Bookings",
    other: "Other Items",
  };

  const groupedCategories = docs.reduce<Record<string, Document[]>>((acc, doc) => {
    const cat = doc.category || "other";
    if (!acc[cat]) acc[cat] = [];
    acc[cat].push(doc);
    return acc;
  }, {});

  if (isLoading) {
    return (
      <AppLayout tripId={tripId}>
        <div className="flex items-center justify-center h-full">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary" />
        </div>
      </AppLayout>
    );
  }

  return (
    <AppLayout tripId={tripId}>
      <div className="p-6 pb-32">
        <div className="mb-8">
          <h2 className="text-2xl font-display font-bold text-foreground mb-1">Pre-Trip Checklist</h2>
          <p className="text-sm text-muted-foreground">Tokyo Adventure · Departs Mar 22</p>
        </div>

        <Card className="border-border shadow-sm mb-8 relative overflow-hidden">
          <div className="absolute right-0 top-0 w-32 h-32 bg-primary/10 rounded-full blur-3xl -mr-10 -mt-10" />
          <CardContent className="p-6 relative z-10">
            <div className="flex justify-between items-end mb-4">
              <span className="font-semibold text-foreground text-lg">Overall Preparation</span>
              <span className="text-primary font-bold text-xl">{progressPercent}%</span>
            </div>
            <div className="h-2.5 w-full bg-muted rounded-full overflow-hidden mb-3">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${progressPercent}%` }}
                transition={{ duration: 1, ease: "easeOut" }}
                className="h-full bg-gradient-to-r from-primary to-secondary rounded-full"
              />
            </div>
            <p className="text-xs text-muted-foreground font-medium">
              {completedCount} of {docs.length} items completed
            </p>
          </CardContent>
        </Card>

        <div className="mb-8 bg-secondary/5 border border-secondary/20 rounded-2xl p-4 flex gap-4 items-start">
          <div className="mt-0.5 bg-secondary/10 p-2 rounded-full">
            <AlertCircle className="h-5 w-5 text-secondary" />
          </div>
          <div>
            <h4 className="font-medium text-foreground text-sm mb-1">Weather Alert: Cold Evenings</h4>
            <p className="text-xs text-muted-foreground leading-relaxed">Temperatures drop to 8°C at night. Added "Light jacket" and "Scarf" to your packing list.</p>
          </div>
        </div>

        <div className="space-y-6">
          {Object.entries(groupedCategories).map(([category, items], groupIndex) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * groupIndex }}
            >
              <Card className="border-border overflow-hidden shadow-sm">
                <div className="bg-muted/30 px-5 py-4 border-b border-border flex items-center gap-3">
                  {getCategoryIcon(category)}
                  <h3 className="font-semibold text-foreground text-base">{categoryLabels[category] || category}</h3>
                </div>
                <div className="p-2 divide-y divide-border">
                  {items.map((item) => (
                    <div
                      key={item.id}
                      className="p-3 flex items-center gap-4 hover:bg-muted/30 transition-colors rounded-xl cursor-pointer"
                      onClick={() => toggleDoc(item)}
                    >
                      <Checkbox
                        checked={item.completed}
                        onCheckedChange={(e) => {
                          e.preventDefault();
                        }}
                        className="border-border data-[state=checked]:bg-primary data-[state=checked]:border-primary pointer-events-none"
                      />
                      <div className="flex-1 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                        <span className={cn(
                          "text-sm font-medium transition-colors",
                          item.completed ? "text-muted-foreground line-through" : "text-foreground"
                        )}>
                          {item.title}
                        </span>
                        {item.statusLabel && (
                          <Badge variant={getBadgeVariant(item.statusType || "neutral")} className="w-fit text-[10px] py-0.5 uppercase tracking-wider">
                            {item.statusLabel}
                          </Badge>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>

      <button className="fixed bottom-24 right-6 h-14 w-14 bg-primary text-white rounded-full shadow-lg shadow-primary/30 flex items-center justify-center hover:scale-105 active:scale-95 transition-all z-40">
        <Plus className="h-6 w-6" />
      </button>
    </AppLayout>
  );
}

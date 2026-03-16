import { AppLayout } from "@/components/layout/AppLayout";
import { Button } from "@/components/ui/button";
import { Compass } from "lucide-react";
import { Link } from "wouter";

export default function NotFound() {
  return (
    <AppLayout>
      <div className="flex flex-col items-center justify-center h-[70vh] text-center p-6">
        <div className="h-20 w-20 bg-card rounded-full flex items-center justify-center border border-white/5 mb-6 shadow-xl">
          <Compass className="h-10 w-10 text-primary animate-spin-slow" />
        </div>
        <h1 className="text-4xl font-display font-bold text-white mb-2">Off the map</h1>
        <p className="text-muted-foreground mb-8 max-w-xs">
          Looks like you've wandered into unknown territory. Let's get you back on track.
        </p>
        <Link href="/">
          <Button size="lg" className="rounded-full w-full max-w-[200px]">
            Back to Dashboard
          </Button>
        </Link>
      </div>
    </AppLayout>
  );
}

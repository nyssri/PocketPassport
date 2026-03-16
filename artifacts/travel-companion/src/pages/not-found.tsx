import { Button } from "@/components/ui/button";
import { Compass } from "lucide-react";
import { Link } from "wouter";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-background text-foreground max-w-md mx-auto relative shadow-xl border-x border-border font-sans flex flex-col items-center justify-center text-center p-6">
      <div className="h-20 w-20 bg-card rounded-full flex items-center justify-center border border-border mb-6 shadow-sm">
        <Compass className="h-10 w-10 text-primary animate-spin-slow" />
      </div>
      <h1 className="text-4xl font-display font-bold text-foreground mb-2">Off the map</h1>
      <p className="text-muted-foreground mb-8 max-w-xs">
        Looks like you've wandered into unknown territory. Let's get you back on track.
      </p>
      <Link href="/">
        <Button size="lg" className="rounded-full w-full max-w-[200px]">
          Back Home
        </Button>
      </Link>
    </div>
  );
}

import { ReactNode } from "react";
import { Link, useLocation } from "wouter";
import { Compass, Search, Camera, BookOpen, User, ArrowLeft } from "lucide-react";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

interface AppLayoutProps {
  children: ReactNode;
  tripId: string;
}

export function AppLayout({ children, tripId }: AppLayoutProps) {
  const [location] = useLocation();

  const navItems = [
    { icon: Compass, label: "Dashboard", path: `/trip/${tripId}` },
    { icon: Search, label: "Assistant", path: `/trip/${tripId}/chat` },
    { icon: BookOpen, label: "Checklist", path: `/trip/${tripId}/documents` },
    { icon: Camera, label: "Magazine", path: `/trip/${tripId}/magazine` },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground max-w-md mx-auto relative shadow-2xl overflow-hidden flex flex-col font-sans border-x border-white/5">
      <header className="px-6 py-5 flex items-center justify-between z-10 sticky top-0 bg-background/80 backdrop-blur-xl border-b border-white/5">
        <div className="flex items-center gap-3">
          <Link href="/" className="h-10 w-10 rounded-xl bg-card border border-white/5 flex items-center justify-center shadow-lg shadow-black/20 hover:bg-muted transition-colors">
            <ArrowLeft className="h-5 w-5 text-primary" />
          </Link>
          <h1 className="font-display font-bold text-lg text-white">Travel Companion</h1>
        </div>
        <button className="h-10 w-10 rounded-full bg-card border border-white/5 flex items-center justify-center hover:bg-muted transition-colors">
          <User className="h-4 w-4 text-secondary" />
        </button>
      </header>

      <main className="flex-1 overflow-y-auto overflow-x-hidden pb-24 scroll-smooth">
        <motion.div
          key={location}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          className="h-full"
        >
          {children}
        </motion.div>
      </main>

      <nav className="absolute bottom-0 left-0 right-0 glass pb-safe border-t border-white/10 z-50">
        <div className="flex items-center justify-around px-6 py-4">
          {navItems.map((item) => {
            const isActive = location === item.path;
            const Icon = item.icon;
            return (
              <Link key={item.path} href={item.path} className="relative flex flex-col items-center gap-1 p-2 group outline-none">
                <div className={cn(
                  "p-2 rounded-xl transition-all duration-300 relative",
                  isActive ? "text-primary" : "text-muted-foreground group-hover:text-white"
                )}>
                  {isActive && (
                    <motion.div 
                      layoutId="nav-pill" 
                      className="absolute inset-0 bg-primary/15 rounded-xl"
                      transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                    />
                  )}
                  <Icon className="h-5 w-5 relative z-10" />
                </div>
                <span className={cn(
                  "text-[10px] font-medium transition-colors",
                  isActive ? "text-primary" : "text-muted-foreground"
                )}>
                  {item.label}
                </span>
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
}

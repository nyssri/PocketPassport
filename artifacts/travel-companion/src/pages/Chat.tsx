import { useState, useRef, useEffect } from "react";
import { AppLayout } from "@/components/layout/AppLayout";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Bot, Paperclip, Mic, Send, Utensils, Train, BookMarked, Banknote, CheckCircle2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface Message {
  id: string;
  role: 'ai' | 'user';
  content: string;
  timestamp: string;
  isCustomComponent?: boolean;
  componentType?: 'restaurant' | 'safety';
}

export default function Chat({ tripId = "1" }: { tripId?: string }) {
  const [input, setInput] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);
  
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1', role: 'ai', timestamp: '10:32 AM',
      content: "Hi! I'm your AI travel assistant for your Tokyo trip. Ask me anything about restaurants, safety, transport, or local customs! 🗼"
    },
    {
      id: '2', role: 'user', timestamp: '10:33 AM',
      content: "What's a good family restaurant near me?"
    },
    {
      id: '3', role: 'ai', timestamp: '10:33 AM',
      content: "Great choice! Here are some family-friendly spots near Shibuya:",
      isCustomComponent: true,
      componentType: 'restaurant'
    },
    {
      id: '4', role: 'user', timestamp: '10:35 AM',
      content: "Is this neighborhood safe at night?"
    },
    {
      id: '5', role: 'ai', timestamp: '10:35 AM',
      content: "Shibuya is generally very safe at night! 🌙 Japan ranks among the safest countries globally.",
      isCustomComponent: true,
      componentType: 'safety'
    }
  ]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = () => {
    if (!input.trim()) return;
    
    const newMsg: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    
    setMessages(prev => [...prev, newMsg]);
    setInput("");
    
    // Simulate AI response
    setTimeout(() => {
      setMessages(prev => [...prev, {
        id: (Date.now() + 1).toString(),
        role: 'ai',
        content: "I've noted that! Anything else you need help with in Tokyo?",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }]);
    }, 1000);
  };

  const suggestions = [
    { icon: Utensils, label: "Food recommendations" },
    { icon: Train, label: "Transportation tips" },
    { icon: BookMarked, label: "Local customs" },
    { icon: Banknote, label: "Currency help" },
  ];

  return (
    <AppLayout tripId={tripId}>
      <div className="flex flex-col h-full bg-background relative">
        {/* Chat Header inside scroll area but sticks top */}
        <div className="sticky top-0 z-20 bg-background/90 backdrop-blur-xl border-b border-white/5 py-3 px-6 flex items-center gap-3">
          <div className="h-10 w-10 rounded-full bg-card flex items-center justify-center border border-white/5">
            <Bot className="h-5 w-5 text-primary" />
          </div>
          <div>
            <h2 className="font-display font-semibold text-white">AI Travel Assistant</h2>
            <p className="text-xs text-muted-foreground">Tokyo, Japan</p>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-6 pb-40">
          <AnimatePresence>
            {messages.map((msg) => (
              <motion.div 
                key={msg.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}
              >
                <div className={`
                  max-w-[85%] rounded-2xl p-4 shadow-sm
                  ${msg.role === 'user' 
                    ? 'bg-primary text-white rounded-br-sm' 
                    : 'bg-card text-white/90 rounded-bl-sm border border-white/5'}
                `}>
                  <p className="text-sm leading-relaxed">{msg.content}</p>
                  
                  {/* Custom AI Components inside bubble */}
                  {msg.isCustomComponent && msg.componentType === 'restaurant' && (
                    <div className="mt-4 space-y-3">
                      <div className="bg-[#0a0a1a] rounded-xl p-3 border border-white/5 flex gap-3">
                        <Utensils className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                        <div>
                          <h4 className="font-medium text-white text-sm">Gonpachi Nishi-Azabu</h4>
                          <p className="text-xs text-muted-foreground mt-1 leading-snug">Known as the "Kill Bill" restaurant. Kid-friendly, soba & tempura. ~¥3,500/pp. 12 min walk.</p>
                        </div>
                      </div>
                      <div className="bg-[#0a0a1a] rounded-xl p-3 border border-white/5 flex gap-3">
                        <Utensils className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                        <div>
                          <h4 className="font-medium text-white text-sm">Katsukura Tonkatsu</h4>
                          <p className="text-xs text-muted-foreground mt-1 leading-snug">Premium tonkatsu with kids menu. Booths available. ~¥2,800/pp. 8 min walk.</p>
                        </div>
                      </div>
                    </div>
                  )}

                  {msg.isCustomComponent && msg.componentType === 'safety' && (
                    <div className="mt-4 space-y-2">
                      <div className="flex items-start gap-2">
                        <CheckCircle2 className="h-4 w-4 text-success shrink-0 mt-0.5" />
                        <span className="text-xs text-white/80">Well-lit streets with 24hr convenience stores</span>
                      </div>
                      <div className="flex items-start gap-2">
                        <CheckCircle2 className="h-4 w-4 text-success shrink-0 mt-0.5" />
                        <span className="text-xs text-white/80">Avoid Kabukicho area late at night with kids</span>
                      </div>
                      <div className="flex items-start gap-2">
                        <CheckCircle2 className="h-4 w-4 text-success shrink-0 mt-0.5" />
                        <span className="text-xs text-white/80">Trains stop ~midnight; keep taxi app ready</span>
                      </div>
                    </div>
                  )}
                </div>
                <span className={`text-[10px] text-muted-foreground mt-1 ${msg.role === 'user' ? 'mr-1' : 'ml-1'}`}>
                  {msg.timestamp}
                </span>
              </motion.div>
            ))}
          </AnimatePresence>
          <div ref={messagesEndRef} />
        </div>

        {/* Input Area (Fixed Bottom above Nav) */}
        <div className="absolute bottom-0 left-0 right-0 bg-background/95 backdrop-blur-xl border-t border-white/5 p-4 pt-2">
          
          {/* Suggestions */}
          <div className="flex overflow-x-auto gap-2 pb-3 no-scrollbar hide-scrollbar">
            {suggestions.map((s, i) => (
              <button 
                key={i}
                onClick={() => setInput(s.label)}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-secondary/20 bg-card/50 hover:bg-card whitespace-nowrap transition-colors"
              >
                <s.icon className="h-3 w-3 text-secondary" />
                <span className="text-xs font-medium text-secondary">{s.label}</span>
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <div className="relative flex-1">
              <Input 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Ask me anything about Tokyo..."
                className="w-full bg-card border-white/10 rounded-2xl pl-4 pr-10 py-6 text-sm placeholder:text-muted-foreground focus-visible:ring-primary/50"
              />
              <button className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-white transition-colors">
                <Paperclip className="h-4 w-4" />
              </button>
            </div>
            
            {input ? (
              <Button onClick={handleSend} size="icon" className="h-12 w-12 rounded-2xl shrink-0">
                <Send className="h-5 w-5 ml-1" />
              </Button>
            ) : (
              <Button variant="secondary" size="icon" className="h-12 w-12 rounded-2xl shrink-0 bg-primary text-white hover:bg-primary/90">
                <Mic className="h-5 w-5" />
              </Button>
            )}
          </div>
        </div>
      </div>
    </AppLayout>
  );
}

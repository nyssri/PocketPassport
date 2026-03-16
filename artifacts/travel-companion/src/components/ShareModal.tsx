import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Link2, Copy, Check, UserPlus, Users, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

interface ShareModalProps {
  isOpen: boolean;
  onClose: () => void;
  tripName: string;
}

const collaborators = [
  { name: "You", email: "you@email.com", role: "Owner", avatar: "Y", color: "bg-primary" },
  { name: "Sarah K.", email: "sarah.k@email.com", role: "Editor", avatar: "S", color: "bg-violet-500" },
  { name: "Mike T.", email: "mike.t@email.com", role: "Viewer", avatar: "M", color: "bg-blue-500" },
];

export default function ShareModal({ isOpen, onClose, tripName }: ShareModalProps) {
  const [copied, setCopied] = useState(false);
  const [inviteEmail, setInviteEmail] = useState("");
  const [showInviteSent, setShowInviteSent] = useState(false);
  const shareLink = "https://pocketpassport.app/trip/tokyo-adventure/join/a8f3k2";

  const handleCopy = () => {
    navigator.clipboard.writeText(shareLink).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleInvite = () => {
    if (!inviteEmail.trim()) return;
    setShowInviteSent(true);
    setInviteEmail("");
    setTimeout(() => setShowInviteSent(false), 3000);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/30 backdrop-blur-sm z-50"
            onClick={onClose}
          />
          <motion.div
            initial={{ opacity: 0, y: 100, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 100, scale: 0.95 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="fixed bottom-0 left-0 right-0 z-50 max-h-[85vh] overflow-y-auto"
          >
            <div className="bg-card border-t border-border rounded-t-3xl p-6 pb-10 shadow-xl">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-lg font-display font-bold text-foreground">Share Trip</h3>
                  <p className="text-xs text-muted-foreground mt-0.5">{tripName}</p>
                </div>
                <button onClick={onClose} className="h-8 w-8 rounded-full bg-muted flex items-center justify-center">
                  <X className="h-4 w-4 text-muted-foreground" />
                </button>
              </div>

              <div className="mb-6">
                <label className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-2 block">
                  Invite by Email
                </label>
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <input
                      type="email"
                      value={inviteEmail}
                      onChange={(e) => setInviteEmail(e.target.value)}
                      onKeyDown={(e) => e.key === "Enter" && handleInvite()}
                      placeholder="friend@email.com"
                      className="w-full bg-background border border-border rounded-xl pl-10 pr-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30"
                    />
                  </div>
                  <Button onClick={handleInvite} className="rounded-xl px-4 shrink-0">
                    <UserPlus className="h-4 w-4" />
                  </Button>
                </div>
                <AnimatePresence>
                  {showInviteSent && (
                    <motion.p
                      initial={{ opacity: 0, y: -5 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="text-xs text-success mt-2 flex items-center gap-1"
                    >
                      <Check className="h-3 w-3" /> Invitation sent!
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>

              <div className="mb-6">
                <label className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-2 block">
                  Share Link
                </label>
                <Card className="bg-muted/30 border-border p-3 flex items-center gap-3">
                  <Link2 className="h-4 w-4 text-primary shrink-0" />
                  <span className="text-xs text-muted-foreground truncate flex-1 font-mono">{shareLink}</span>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={handleCopy}
                    className="shrink-0 h-8 px-3 text-xs rounded-lg"
                  >
                    {copied ? <Check className="h-3.5 w-3.5 text-success" /> : <Copy className="h-3.5 w-3.5" />}
                    {copied ? "Copied" : "Copy"}
                  </Button>
                </Card>
              </div>

              <div>
                <div className="flex items-center gap-2 mb-3">
                  <Users className="h-4 w-4 text-primary" />
                  <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                    Collaborators ({collaborators.length})
                  </span>
                </div>
                <div className="space-y-2">
                  {collaborators.map((person) => (
                    <div key={person.email} className="flex items-center gap-3 p-3 rounded-xl bg-muted/30 border border-border">
                      <div className={`h-9 w-9 rounded-full ${person.color} flex items-center justify-center text-white text-sm font-bold`}>
                        {person.avatar}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-sm font-medium text-foreground">{person.name}</div>
                        <div className="text-[11px] text-muted-foreground truncate">{person.email}</div>
                      </div>
                      <span className={`text-[10px] font-medium uppercase tracking-wider px-2 py-1 rounded-md ${
                        person.role === "Owner" ? "bg-primary/10 text-primary" :
                        person.role === "Editor" ? "bg-success/10 text-success" :
                        "bg-muted text-muted-foreground"
                      }`}>
                        {person.role}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

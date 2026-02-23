import { Shield, Crown, Star, Gem, Zap, Award, Flame, Sparkles, Trophy, BadgeCheck, Check, Lock } from "lucide-react";
import levelsHero from "@/assets/levels-hero.png";
import { motion } from "framer-motion";

const levels = [
  { level: 1, name: "Basic", icon: Shield, color: "text-muted-foreground", bg: "bg-muted/50", xp: 0, perks: ["1 free ticket/month", "Standard support"] },
  { level: 2, name: "Bronze", icon: Award, color: "text-amber-700", bg: "bg-amber-900/10", xp: 100, perks: ["2 free tickets/month", "5% ticket discount"] },
  { level: 3, name: "Silver", icon: Star, color: "text-slate-400", bg: "bg-slate-500/10", xp: 500, perks: ["5 free tickets/month", "10% discount", "Bonus number picks"] },
  { level: 4, name: "Gold", icon: Crown, color: "text-accent", bg: "bg-accent/10", xp: 1500, perks: ["10 free tickets/month", "15% discount", "Priority payouts"] },
  { level: 5, name: "Platinum", icon: Gem, color: "text-cyan-400", bg: "bg-cyan-400/10", xp: 3000, perks: ["15 tickets/month", "20% discount", "Exclusive draws"] },
  { level: 6, name: "Diamond", icon: Sparkles, color: "text-blue-400", bg: "bg-blue-400/10", xp: 6000, perks: ["20 tickets/month", "25% discount", "Personal manager"] },
  { level: 7, name: "Elite", icon: Zap, color: "text-violet-400", bg: "bg-violet-400/10", xp: 10000, perks: ["Unlimited tickets", "30% discount", "Advanced analytics"] },
  { level: 8, name: "Superstar", icon: Flame, color: "text-orange-400", bg: "bg-orange-400/10", xp: 20000, perks: ["All Elite perks", "Double referral rewards", "VIP events"] },
  { level: 9, name: "Titan", icon: BadgeCheck, color: "text-rose-400", bg: "bg-rose-400/10", xp: 35000, perks: ["All Superstar perks", "Highest referral bonus", "Custom draws"] },
  { level: 10, name: "VIP", icon: Trophy, color: "text-accent", bg: "bg-accent/10", xp: 50000, perks: ["All perks unlocked", "Priority winnings", "Concierge service", "Lifetime benefits"] },
];

const LevelsPage = () => {
  const currentLevel = 3; // mock

  return (
    <div className="py-8">
      <div className="container">
        {/* Hero */}
        <div className="relative rounded-2xl overflow-hidden mb-8 border border-border">
          <img src={levelsHero} alt="VIP Levels" className="w-full h-48 md:h-72 object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-background/90 via-background/70 to-transparent flex items-center">
            <div className="px-8">
              <h1 className="text-3xl md:text-5xl font-display font-bold text-foreground mb-2">
                10-Level <span className="text-gradient-gold">Rewards</span> System
              </h1>
              <p className="text-muted-foreground text-lg">Unlock exclusive perks as you play more</p>
              <div className="mt-4 flex items-center gap-4">
                <div className="px-4 py-2 rounded-lg bg-primary/10 border border-primary/20">
                  <span className="text-sm text-muted-foreground">Your Level: </span>
                  <span className="font-bold text-primary">Silver (Level 3)</span>
                </div>
                <div className="px-4 py-2 rounded-lg bg-secondary border border-border">
                  <span className="text-sm text-muted-foreground">XP: </span>
                  <span className="font-bold text-foreground">750 / 1,500</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Progress bar */}
        <div className="mb-10 p-6 rounded-2xl border border-border bg-card">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm font-medium text-foreground">Level Progress</span>
            <span className="text-sm text-muted-foreground">750 / 1,500 XP</span>
          </div>
          <div className="h-3 rounded-full bg-secondary overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: "50%" }}
              transition={{ duration: 1.5, ease: "easeOut" }}
              className="h-full rounded-full bg-gradient-to-r from-primary to-accent"
            />
          </div>
          <div className="flex justify-between mt-2">
            <span className="text-xs text-muted-foreground">Level 3 — Silver</span>
            <span className="text-xs text-muted-foreground">Level 4 — Gold</span>
          </div>
        </div>

        {/* All levels */}
        <div className="space-y-4">
          {levels.map((lvl, i) => {
            const unlocked = lvl.level <= currentLevel;
            return (
              <motion.div
                key={lvl.level}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                className={`rounded-2xl border bg-card p-6 ${unlocked ? "border-primary/20" : "border-border"}`}
              >
                <div className="flex flex-col md:flex-row md:items-center gap-4">
                  <div className={`w-14 h-14 rounded-2xl ${lvl.bg} flex items-center justify-center shrink-0`}>
                    <lvl.icon className={`w-7 h-7 ${lvl.color}`} />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-1">
                      <h3 className="text-lg font-display font-bold text-foreground">Level {lvl.level} — {lvl.name}</h3>
                      {unlocked ? (
                        <span className="text-xs px-2 py-0.5 rounded-full bg-primary/10 text-primary font-medium">Unlocked</span>
                      ) : (
                        <span className="text-xs px-2 py-0.5 rounded-full bg-secondary text-muted-foreground font-medium flex items-center gap-1">
                          <Lock className="w-3 h-3" />
                          {lvl.xp.toLocaleString()} XP
                        </span>
                      )}
                    </div>
                    <div className="flex flex-wrap gap-2 mt-2">
                      {lvl.perks.map((perk) => (
                        <span key={perk} className="inline-flex items-center gap-1 text-xs text-muted-foreground">
                          <Check className="w-3 h-3 text-primary" />
                          {perk}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default LevelsPage;

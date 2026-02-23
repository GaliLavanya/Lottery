import { Shield, Crown, Star, Gem, Zap, Award, Flame, Sparkles, Trophy, BadgeCheck } from "lucide-react";

const levels = [
  { level: 1, name: "Basic", icon: Shield, color: "text-muted-foreground" },
  { level: 2, name: "Bronze", icon: Award, color: "text-amber-700" },
  { level: 3, name: "Silver", icon: Star, color: "text-slate-400" },
  { level: 4, name: "Gold", icon: Crown, color: "text-accent" },
  { level: 5, name: "Platinum", icon: Gem, color: "text-cyan-400" },
  { level: 6, name: "Diamond", icon: Sparkles, color: "text-blue-400" },
  { level: 7, name: "Elite", icon: Zap, color: "text-violet-400" },
  { level: 8, name: "Superstar", icon: Flame, color: "text-orange-400" },
  { level: 9, name: "Titan", icon: BadgeCheck, color: "text-rose-400" },
  { level: 10, name: "VIP", icon: Trophy, color: "text-accent" },
];

const LevelsSection = () => {
  return (
    <section className="py-20">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-3">10-Level Rewards System</h2>
          <p className="text-muted-foreground">Unlock exclusive perks as you level up</p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 max-w-5xl mx-auto">
          {levels.map((l) => (
            <div
              key={l.level}
              className="rounded-2xl border border-border bg-card p-5 text-center card-hover"
            >
              <l.icon className={`w-8 h-8 ${l.color} mx-auto mb-2`} />
              <p className="text-xs text-muted-foreground mb-0.5">Level {l.level}</p>
              <p className="font-display font-bold text-foreground text-sm">{l.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LevelsSection;

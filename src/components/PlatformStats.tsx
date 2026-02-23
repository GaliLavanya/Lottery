import { Users, Trophy, DollarSign, TrendingUp } from "lucide-react";

const stats = [
  { icon: Users, value: "50,000+", label: "Active Players" },
  { icon: Trophy, value: "12,500+", label: "Total Winners" },
  { icon: DollarSign, value: "$5M+", label: "Jackpots Won" },
  { icon: TrendingUp, value: "25%", label: "Win Rate" },
];

const PlatformStats = () => {
  return (
    <section className="py-20">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-3">Platform Statistics</h2>
          <p className="text-muted-foreground">Join a thriving community of lottery enthusiasts</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center p-6 rounded-2xl border border-border bg-card">
              <stat.icon className="w-8 h-8 text-primary mx-auto mb-3" />
              <div className="text-3xl font-display font-bold text-gradient-gold mb-1">{stat.value}</div>
              <p className="text-sm text-muted-foreground">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PlatformStats;

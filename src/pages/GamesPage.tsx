import { Calendar, Star, Trophy, Clock, Users, Zap, Filter } from "lucide-react";
import CountdownTimer from "@/components/CountdownTimer";
import { motion } from "framer-motion";
import { useState } from "react";

const allGames = [
  { name: "Mega Millions", date: "2026-03-01T20:00:00", prize: "$1,000,000", credits: 100, featured: true, category: "jackpot", players: 12450, odds: "1:10M" },
  { name: "Super Jackpot", date: "2026-03-05T20:00:00", prize: "$2,000,000", credits: 100, featured: true, category: "jackpot", players: 8230, odds: "1:15M" },
  { name: "Power Ball", date: "2026-03-02T20:00:00", prize: "$500,000", credits: 100, featured: false, category: "daily", players: 25100, odds: "1:5M" },
  { name: "Lucky 7", date: "2026-03-03T18:00:00", prize: "$75,000", credits: 50, featured: false, category: "daily", players: 45000, odds: "1:1M" },
  { name: "Daily Draw", date: "2026-02-24T12:00:00", prize: "$10,000", credits: 25, featured: false, category: "daily", players: 89000, odds: "1:100K" },
  { name: "Diamond Rush", date: "2026-03-10T20:00:00", prize: "$5,000,000", credits: 250, featured: true, category: "premium", players: 3200, odds: "1:50M" },
  { name: "Golden Wheel", date: "2026-03-07T20:00:00", prize: "$150,000", credits: 75, featured: false, category: "special", players: 18700, odds: "1:2M" },
  { name: "Flash Lottery", date: "2026-02-24T15:00:00", prize: "$5,000", credits: 10, featured: false, category: "instant", players: 120000, odds: "1:50K" },
];

const categories = [
  { label: "All", value: "all" },
  { label: "Jackpot", value: "jackpot" },
  { label: "Daily", value: "daily" },
  { label: "Premium", value: "premium" },
  { label: "Special", value: "special" },
  { label: "Instant", value: "instant" },
];

const GamesPage = () => {
  const [filter, setFilter] = useState("all");
  const filtered = filter === "all" ? allGames : allGames.filter((g) => g.category === filter);

  return (
    <div className="py-8">
      <div className="container">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-2">All Games</h1>
          <p className="text-muted-foreground">Choose from {allGames.length} exciting lottery games</p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-2 mb-8">
          {categories.map((cat) => (
            <button
              key={cat.value}
              onClick={() => setFilter(cat.value)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                filter === cat.value
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary text-muted-foreground hover:text-foreground"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Games grid */}
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
          {filtered.map((game, i) => (
            <motion.div
              key={game.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="relative rounded-2xl border border-border bg-card p-6 card-hover"
            >
              {game.featured && (
                <div className="absolute top-4 right-4 flex items-center gap-1 px-2.5 py-1 rounded-full bg-accent/10 text-accent text-xs font-semibold">
                  <Star className="w-3 h-3" />
                  Featured
                </div>
              )}
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                  <Trophy className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-lg font-display font-bold text-foreground">{game.name}</h3>
                  <span className="text-xs px-2 py-0.5 rounded-full bg-secondary text-muted-foreground capitalize">{game.category}</span>
                </div>
              </div>

              <div className="text-3xl font-display font-bold text-gradient-gold mb-4">{game.prize}</div>

              <CountdownTimer targetDate={new Date(game.date)} label="Next Draw" />

              <div className="grid grid-cols-2 gap-3 mt-4 pt-4 border-t border-border">
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <Users className="w-3.5 h-3.5" />
                  {game.players.toLocaleString()} players
                </div>
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <Zap className="w-3.5 h-3.5" />
                  Odds: {game.odds}
                </div>
              </div>

              <button className="w-full mt-4 rounded-xl bg-primary py-3 text-sm font-semibold text-primary-foreground hover:bg-primary/90 transition-colors">
                Play Now — {game.credits} credits
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default GamesPage;

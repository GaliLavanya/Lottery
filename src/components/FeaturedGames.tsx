import { Star, Trophy, Users, Zap } from "lucide-react";
import CountdownTimer from "@/components/CountdownTimer";
import { Link } from "react-router-dom";

const games = [
  { name: "Mega Millions", date: "2026-03-01T20:00:00", prize: "$1,000,000", credits: 100, featured: true, players: 12450 },
  { name: "Super Jackpot", date: "2026-03-05T20:00:00", prize: "$2,000,000", credits: 100, featured: true, players: 8230 },
  { name: "Power Ball", date: "2026-03-02T20:00:00", prize: "$500,000", credits: 100, featured: false, players: 25100 },
];

const FeaturedGames = () => {
  return (
    <section id="games" className="py-20">
      <div className="container">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-2">Featured Games</h2>
            <p className="text-muted-foreground">Choose from our exciting lottery games</p>
          </div>
          <Link to="/games" className="hidden md:inline-flex items-center gap-2 rounded-xl border border-border px-5 py-2.5 text-sm font-semibold text-foreground hover:bg-secondary transition-colors">
            View All Games
          </Link>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {games.map((game) => (
            <div
              key={game.name}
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
                <h3 className="text-xl font-display font-bold text-foreground">{game.name}</h3>
              </div>
              <div className="text-3xl font-display font-bold text-gradient-gold mb-4">{game.prize}</div>
              
              <CountdownTimer targetDate={new Date(game.date)} label="Next Draw" />

              <div className="flex items-center gap-4 mt-4 pt-4 border-t border-border text-xs text-muted-foreground">
                <span className="flex items-center gap-1"><Users className="w-3.5 h-3.5" />{game.players.toLocaleString()} playing</span>
              </div>

              <button className="w-full mt-4 rounded-xl bg-primary py-3 text-sm font-semibold text-primary-foreground hover:bg-primary/90 transition-colors">
                Play Now — {game.credits} credits
              </button>
            </div>
          ))}
        </div>

        <div className="mt-6 text-center md:hidden">
          <Link to="/games" className="inline-flex items-center gap-2 rounded-xl border border-border px-5 py-2.5 text-sm font-semibold text-foreground hover:bg-secondary transition-colors">
            View All Games
          </Link>
        </div>
      </div>
    </section>
  );
};

export default FeaturedGames;

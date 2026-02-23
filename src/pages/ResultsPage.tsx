import { Calendar, Trophy, Search } from "lucide-react";
import { useState } from "react";
import resultsHero from "@/assets/results-hero.png";

const pastResults = [
  { game: "Mega Millions", date: "Feb 22, 2026", numbers: [7, 14, 21, 35, 42], bonus: 10, jackpot: "$1,000,000", winners: 3 },
  { game: "Super Jackpot", date: "Feb 20, 2026", numbers: [3, 18, 25, 33, 48], bonus: 6, jackpot: "$2,000,000", winners: 1 },
  { game: "Power Ball", date: "Feb 19, 2026", numbers: [5, 12, 28, 37, 44], bonus: 15, jackpot: "$500,000", winners: 5 },
  { game: "Lucky 7", date: "Feb 18, 2026", numbers: [1, 7, 14, 21, 28], bonus: 7, jackpot: "$75,000", winners: 12 },
  { game: "Daily Draw", date: "Feb 17, 2026", numbers: [9, 16, 23, 31, 39], bonus: 4, jackpot: "$10,000", winners: 45 },
  { game: "Mega Millions", date: "Feb 15, 2026", numbers: [2, 11, 24, 36, 49], bonus: 8, jackpot: "$1,000,000", winners: 2 },
  { game: "Diamond Rush", date: "Feb 14, 2026", numbers: [6, 13, 27, 34, 47], bonus: 19, jackpot: "$5,000,000", winners: 0 },
  { game: "Golden Wheel", date: "Feb 13, 2026", numbers: [4, 17, 22, 38, 43], bonus: 11, jackpot: "$150,000", winners: 8 },
];

const ResultsPage = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const filtered = pastResults.filter((r) =>
    r.game.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="py-8">
      <div className="container">
        {/* Hero banner */}
        <div className="relative rounded-2xl overflow-hidden mb-8 border border-border">
          <img src={resultsHero} alt="Results" className="w-full h-48 md:h-64 object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-background/90 via-background/60 to-transparent flex items-center">
            <div className="px-8">
              <h1 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-2">Lottery Results</h1>
              <p className="text-muted-foreground">View past draw results and winning numbers</p>
            </div>
          </div>
        </div>

        {/* Search */}
        <div className="relative mb-8 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search by game name..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-3 rounded-xl bg-secondary border border-border text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
          />
        </div>

        {/* Results list */}
        <div className="space-y-4">
          {filtered.map((result, i) => (
            <div
              key={i}
              className="rounded-2xl border border-border bg-card p-6 card-hover"
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <Trophy className="w-5 h-5 text-primary" />
                    <h3 className="text-lg font-display font-bold text-foreground">{result.game}</h3>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Calendar className="w-4 h-4" />
                    {result.date}
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  {result.numbers.map((num, j) => (
                    <div
                      key={j}
                      className="w-10 h-10 rounded-full bg-primary/10 border border-primary/30 flex items-center justify-center text-sm font-bold text-primary"
                    >
                      {num}
                    </div>
                  ))}
                  <div className="w-10 h-10 rounded-full bg-accent/10 border border-accent/30 flex items-center justify-center text-sm font-bold text-accent">
                    {result.bonus}
                  </div>
                </div>

                <div className="text-right">
                  <div className="text-xl font-display font-bold text-gradient-gold">{result.jackpot}</div>
                  <p className="text-sm text-muted-foreground">{result.winners} winner{result.winners !== 1 ? "s" : ""}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ResultsPage;

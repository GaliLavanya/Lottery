import { Award } from "lucide-react";

const winners = [
  { name: "Sarah M.", amount: "$50,000", date: "Feb 15, 2026", initials: "SM" },
  { name: "James K.", amount: "$25,000", date: "Feb 12, 2026", initials: "JK" },
  { name: "Maria L.", amount: "$100,000", date: "Feb 10, 2026", initials: "ML" },
];

const RecentWinners = () => {
  return (
    <section id="winners" className="py-20">
      <div className="container">
        <div className="text-center mb-4">
          <span className="text-sm font-semibold text-primary tracking-wider uppercase">Recent Winners</span>
        </div>
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-3">Celebrating Our Lucky Winners</h2>
          <p className="text-muted-foreground">Join thousands of winners who've changed their lives</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {winners.map((winner) => (
            <div
              key={winner.name}
              className="rounded-2xl border border-border bg-card p-6 text-center card-hover"
            >
              <div className="w-16 h-16 rounded-full bg-primary/10 border-2 border-primary/30 flex items-center justify-center mx-auto mb-4">
                <span className="text-lg font-bold text-primary">{winner.initials}</span>
              </div>
              <h3 className="text-lg font-display font-bold text-foreground mb-1">{winner.name}</h3>
              <div className="text-2xl font-display font-bold text-gradient-gold mb-1">{winner.amount}</div>
              <p className="text-sm text-muted-foreground">{winner.date}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default RecentWinners;

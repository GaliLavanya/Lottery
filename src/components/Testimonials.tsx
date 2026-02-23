import { Star } from "lucide-react";

const testimonials = [
  { text: "Best lottery platform I've used! The interface is smooth and payouts are instant.", name: "Alex Thompson", role: "Regular Player" },
  { text: "Won $10,000 last month! The whole process was transparent and secure.", name: "Emily Chen", role: "Winner" },
  { text: "Love the level system and rewards. Customer support is excellent too!", name: "Michael Rodriguez", role: "VIP Member" },
];

const Testimonials = () => {
  return (
    <section className="py-20 bg-card/50">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-3">What Our Players Say</h2>
          <p className="text-muted-foreground">Trusted by thousands of satisfied players worldwide</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {testimonials.map((t) => (
            <div key={t.name} className="rounded-2xl border border-border bg-card p-6 card-hover">
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-accent text-accent" />
                ))}
              </div>
              <p className="text-foreground mb-6 leading-relaxed">"{t.text}"</p>
              <div>
                <p className="font-semibold text-foreground">{t.name}</p>
                <p className="text-sm text-muted-foreground">{t.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;

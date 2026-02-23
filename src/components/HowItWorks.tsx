import { Ticket, Hash, Trophy } from "lucide-react";

const steps = [
  { icon: Ticket, label: "Purchase Tickets", step: "01", desc: "Choose your lottery game and buy tickets securely" },
  { icon: Hash, label: "Select Numbers", step: "02", desc: "Pick your lucky numbers or use quick pick" },
  { icon: Trophy, label: "Win & Claim", step: "03", desc: "Check results and claim your prizes instantly" },
];

const HowItWorks = () => {
  return (
    <section id="how-it-works" className="py-20 bg-card/50">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-3">How It Works</h2>
          <p className="text-muted-foreground">Get started in three simple steps</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          {steps.map((step) => (
            <div key={step.step} className="text-center">
              <div className="relative w-20 h-20 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center mx-auto mb-5">
                <step.icon className="w-8 h-8 text-primary" />
                <span className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-accent text-accent-foreground text-xs font-bold flex items-center justify-center">
                  {step.step}
                </span>
              </div>
              <h3 className="text-lg font-display font-bold text-foreground mb-2">{step.label}</h3>
              <p className="text-sm text-muted-foreground">{step.desc}</p>
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <a href="#" className="inline-flex items-center rounded-xl border border-border px-6 py-3 text-sm font-semibold text-foreground hover:bg-secondary transition-colors">
            Learn More
          </a>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;

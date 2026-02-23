import { ArrowRight, Zap } from "lucide-react";
import jackpotImg from "@/assets/jackpot-celebration.png";

const WinBigSection = () => {
  return (
    <section className="bg-gradient-hero py-20 md:py-28">
      <div className="container">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/30 bg-primary/10 text-primary text-sm font-medium mb-6">
              <Zap className="w-4 h-4" />
              Trusted Platform
            </div>
            <h1 className="text-4xl md:text-6xl font-display font-bold leading-tight mb-6">
              Win <span className="text-gradient-gold">Big</span> with
              <br />
              Lottery Network
            </h1>
            <p className="text-lg text-muted-foreground mb-8 max-w-md">
              Join thousands of winners on the most trusted decentralized lottery platform. Transparent, secure, and instant payouts guaranteed.
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                href="#"
                className="inline-flex items-center gap-2 rounded-xl bg-primary px-7 py-3.5 text-base font-semibold text-primary-foreground hover:bg-primary/90 transition-all glow-primary"
              >
                Get Started
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#how-it-works"
                className="inline-flex items-center gap-2 rounded-xl border border-border px-7 py-3.5 text-base font-semibold text-foreground hover:bg-secondary transition-colors"
              >
                Learn More
              </a>
            </div>
          </div>
          <div className="relative">
            <img
              src={jackpotImg}
              alt="Jackpot Celebration"
              className="rounded-2xl border border-border w-full"
            />
            <div className="absolute inset-0 rounded-2xl ring-1 ring-inset ring-foreground/5" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default WinBigSection;

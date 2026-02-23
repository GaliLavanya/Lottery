import { ArrowRight } from "lucide-react";

const CTASection = () => {
  return (
    <section className="py-20 bg-gradient-hero">
      <div className="container text-center max-w-2xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">
          Ready to Change Your Life?
        </h2>
        <p className="text-lg text-muted-foreground mb-8">
          Join our community today and start playing for your chance to win life-changing prizes.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <a
            href="#"
            className="inline-flex items-center gap-2 rounded-xl bg-primary px-8 py-4 text-base font-semibold text-primary-foreground hover:bg-primary/90 transition-all glow-primary"
          >
            Join Now
            <ArrowRight className="w-4 h-4" />
          </a>
          <a
            href="#how-it-works"
            className="inline-flex items-center gap-2 rounded-xl border border-border px-8 py-4 text-base font-semibold text-foreground hover:bg-secondary transition-colors"
          >
            Learn More
          </a>
        </div>
      </div>
    </section>
  );
};

export default CTASection;

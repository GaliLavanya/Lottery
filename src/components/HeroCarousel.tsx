import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import banner1 from "@/assets/carousel-banner-1.png";
import banner2 from "@/assets/carousel-banner-2.png";
import promoImg from "@/assets/promo-welcome.png";

const slides = [
  {
    image: banner1,
    title: "$10 Million Jackpot",
    subtitle: "Your chance to win big is here! Play now for the biggest prize of the year.",
  },
  {
    image: banner2,
    title: "Weekly Draws Every Friday",
    subtitle: "Never miss a chance to win with our exciting weekly lottery draws.",
  },
  {
    image: promoImg,
    title: "Welcome Bonus for New Players",
    subtitle: "Get 100% bonus on your first deposit. Start winning today!",
  },
];

const HeroCarousel = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setCurrent((c) => (c + 1) % slides.length), 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative">
      <div className="container py-6">
        <div className="relative overflow-hidden rounded-2xl border border-border bg-card">
          <div
            className="flex transition-transform duration-700 ease-out"
            style={{ transform: `translateX(-${current * 100}%)` }}
          >
            {slides.map((slide, i) => (
              <div key={i} className="min-w-full relative aspect-[16/5]">
                <img src={slide.image} alt={slide.title} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-r from-background/90 via-background/50 to-transparent" />
                <div className="absolute bottom-8 left-8 md:bottom-12 md:left-12 max-w-lg">
                  <h2 className="text-2xl md:text-4xl font-display font-bold text-foreground mb-2">{slide.title}</h2>
                  <p className="text-sm md:text-base text-muted-foreground">{slide.subtitle}</p>
                </div>
              </div>
            ))}
          </div>

          <button
            onClick={() => setCurrent((c) => (c - 1 + slides.length) % slides.length)}
            className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-secondary/80 backdrop-blur flex items-center justify-center text-foreground hover:bg-secondary transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={() => setCurrent((c) => (c + 1) % slides.length)}
            className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-secondary/80 backdrop-blur flex items-center justify-center text-foreground hover:bg-secondary transition-colors"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-2">
            {slides.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`h-2 rounded-full transition-all ${i === current ? "w-8 bg-primary" : "w-2 bg-muted-foreground/40"}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroCarousel;

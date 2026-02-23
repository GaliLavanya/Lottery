import { Gift, Users } from "lucide-react";

const offers = [
  {
    icon: Gift,
    title: "New User Bonus",
    description: "Get 100% bonus on your first deposit up to $100",
    cta: "Claim Now",
  },
  {
    icon: Users,
    title: "Referral Rewards",
    description: "Earn $20 for every friend you refer who makes a deposit",
    cta: "Invite Friends",
  },
];

const SpecialOffers = () => {
  return (
    <section className="py-20 bg-card/50">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-3">Special Offers</h2>
          <p className="text-muted-foreground">Don't miss out on these exclusive promotions</p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto">
          {offers.map((offer) => (
            <div
              key={offer.title}
              className="rounded-2xl border border-border bg-card p-8 card-hover text-center"
            >
              <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-5">
                <offer.icon className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-xl font-display font-bold text-foreground mb-2">{offer.title}</h3>
              <p className="text-sm text-muted-foreground mb-6">{offer.description}</p>
              <button className="rounded-xl border border-primary/30 bg-primary/10 px-6 py-2.5 text-sm font-semibold text-primary hover:bg-primary/20 transition-colors">
                {offer.cta}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SpecialOffers;

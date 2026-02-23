import { Ticket, Hash, Trophy, Wallet, Users, Shield, HelpCircle, ArrowRight, Check } from "lucide-react";
import promoImg from "@/assets/promo-welcome.png";

const steps = [
  {
    step: "01",
    icon: Users,
    title: "Create Your Account",
    description: "Sign up with your email or phone number. Complete KYC verification for full access to all features and higher withdrawal limits.",
  },
  {
    step: "02",
    icon: Wallet,
    title: "Fund Your Wallet",
    description: "Add funds via UPI, credit/debit card, net banking, or cryptocurrency. All transactions are secured with 256-bit SSL encryption.",
  },
  {
    step: "03",
    icon: Ticket,
    title: "Purchase Tickets",
    description: "Browse available lottery games, choose your preferred draw, and purchase tickets using credits from your wallet.",
  },
  {
    step: "04",
    icon: Hash,
    title: "Select Your Numbers",
    description: "Pick your lucky numbers manually or use our Quick Pick feature for random selections. You can also use AI-powered number suggestions.",
  },
  {
    step: "05",
    icon: Trophy,
    title: "Win & Claim Prizes",
    description: "Watch live draws, check results instantly, and claim your winnings directly to your wallet with instant payouts.",
  },
];

const faqs = [
  { q: "How do I know the draws are fair?", a: "All draws use a verifiable random number generator (RNG) that is independently audited. Results are published on-chain for full transparency." },
  { q: "What is the minimum deposit?", a: "The minimum deposit is $5 via any supported payment method. There are no deposit fees for amounts over $20." },
  { q: "How long do withdrawals take?", a: "Standard withdrawals are processed within 24 hours. VIP members (Level 6+) enjoy priority processing within 2 hours." },
  { q: "Can I set up auto-draw subscriptions?", a: "Yes! You can subscribe to automatic ticket purchases for recurring draws. Manage subscriptions from your Wallet page." },
  { q: "How does the referral program work?", a: "Share your unique referral code. When someone signs up and makes their first deposit, you both earn $20 in credits." },
];

const HowToPlayPage = () => {
  return (
    <div className="py-8">
      <div className="container">
        {/* Hero */}
        <div className="relative rounded-2xl overflow-hidden mb-12 border border-border">
          <img src={promoImg} alt="Welcome" className="w-full h-48 md:h-64 object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/70 to-transparent flex items-center">
            <div className="px-8 max-w-lg">
              <h1 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-2">How to Play</h1>
              <p className="text-muted-foreground">Everything you need to know to start winning</p>
            </div>
          </div>
        </div>

        {/* Steps */}
        <div className="max-w-3xl mx-auto mb-16">
          <div className="space-y-0">
            {steps.map((step, i) => (
              <div key={step.step} className="relative flex gap-6 pb-10 last:pb-0">
                {/* Vertical line */}
                {i < steps.length - 1 && (
                  <div className="absolute left-7 top-14 w-px h-[calc(100%-3.5rem)] bg-border" />
                )}
                <div className="relative w-14 h-14 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0">
                  <step.icon className="w-6 h-6 text-primary" />
                  <span className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-accent text-accent-foreground text-[10px] font-bold flex items-center justify-center">
                    {step.step}
                  </span>
                </div>
                <div className="pt-1">
                  <h3 className="text-lg font-display font-bold text-foreground mb-2">{step.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Security info */}
        <div className="rounded-2xl border border-border bg-card p-8 mb-12">
          <div className="flex items-center gap-3 mb-6">
            <Shield className="w-6 h-6 text-primary" />
            <h2 className="text-xl font-display font-bold text-foreground">Security & Compliance</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            {[
              "256-bit SSL data encryption",
              "PCI-DSS compliant payment processing",
              "KYC verification for legal compliance",
              "Multi-factor authentication (SMS/Email)",
              "Independent RNG auditing",
              "Licensed & regulated platform",
              "Responsible gaming tools",
              "24/7 fraud monitoring",
            ].map((item) => (
              <div key={item} className="flex items-center gap-2 text-sm text-muted-foreground">
                <Check className="w-4 h-4 text-primary shrink-0" />
                {item}
              </div>
            ))}
          </div>
        </div>

        {/* FAQs */}
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl font-display font-bold text-foreground mb-6 text-center">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <details key={i} className="group rounded-2xl border border-border bg-card">
                <summary className="flex items-center justify-between px-6 py-4 cursor-pointer list-none">
                  <span className="text-sm font-medium text-foreground pr-4">{faq.q}</span>
                  <HelpCircle className="w-4 h-4 text-muted-foreground shrink-0 group-open:text-primary transition-colors" />
                </summary>
                <div className="px-6 pb-4">
                  <p className="text-sm text-muted-foreground leading-relaxed">{faq.a}</p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default HowToPlayPage;

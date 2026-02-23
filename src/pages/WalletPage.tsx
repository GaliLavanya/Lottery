import { Wallet, CreditCard, ArrowUpRight, ArrowDownLeft, Clock, Plus, Send, History } from "lucide-react";
import walletHero from "@/assets/wallet-hero.png";
import { motion } from "framer-motion";

const transactions = [
  { type: "deposit", label: "Deposit via UPI", amount: "+$100.00", date: "Feb 22, 2026", status: "completed" },
  { type: "purchase", label: "Mega Millions Ticket", amount: "-$10.00", date: "Feb 22, 2026", status: "completed" },
  { type: "winning", label: "Lucky 7 — Won!", amount: "+$500.00", date: "Feb 20, 2026", status: "completed" },
  { type: "purchase", label: "Power Ball Ticket x3", amount: "-$30.00", date: "Feb 19, 2026", status: "completed" },
  { type: "referral", label: "Referral Bonus — James", amount: "+$20.00", date: "Feb 18, 2026", status: "completed" },
  { type: "deposit", label: "Deposit via Card", amount: "+$200.00", date: "Feb 15, 2026", status: "completed" },
  { type: "withdrawal", label: "Withdrawal to Bank", amount: "-$300.00", date: "Feb 14, 2026", status: "pending" },
];

const WalletPage = () => {
  return (
    <div className="py-8">
      <div className="container">
        {/* Balance cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <div className="md:col-span-2 rounded-2xl border border-primary/20 bg-gradient-to-br from-primary/10 to-card p-8 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-48 h-48 opacity-10">
              <img src={walletHero} alt="" className="w-full h-full object-cover" />
            </div>
            <div className="relative">
              <div className="flex items-center gap-2 mb-2">
                <Wallet className="w-5 h-5 text-primary" />
                <span className="text-sm text-muted-foreground">Total Balance</span>
              </div>
              <div className="text-4xl md:text-5xl font-display font-bold text-gradient-gold mb-4">$1,480.00</div>
              <div className="flex flex-wrap gap-3">
                <button className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-primary/90 transition-colors">
                  <Plus className="w-4 h-4" />
                  Add Funds
                </button>
                <button className="inline-flex items-center gap-2 rounded-xl border border-border bg-secondary px-5 py-2.5 text-sm font-semibold text-foreground hover:bg-surface-hover transition-colors">
                  <Send className="w-4 h-4" />
                  Withdraw
                </button>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="rounded-2xl border border-border bg-card p-5">
              <div className="flex items-center gap-2 mb-1">
                <ArrowUpRight className="w-4 h-4 text-primary" />
                <span className="text-sm text-muted-foreground">Total Won</span>
              </div>
              <div className="text-2xl font-display font-bold text-foreground">$2,500.00</div>
            </div>
            <div className="rounded-2xl border border-border bg-card p-5">
              <div className="flex items-center gap-2 mb-1">
                <CreditCard className="w-4 h-4 text-accent" />
                <span className="text-sm text-muted-foreground">Credits Used</span>
              </div>
              <div className="text-2xl font-display font-bold text-foreground">3,450</div>
            </div>
          </div>
        </div>

        {/* Quick actions */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {[
            { icon: CreditCard, label: "Buy Tickets", desc: "Purchase lottery tickets" },
            { icon: History, label: "Auto-Draw", desc: "Set up subscriptions" },
            { icon: ArrowDownLeft, label: "Referral Code", desc: "Earn $20 per referral" },
            { icon: Clock, label: "Transaction History", desc: "View all transactions" },
          ].map((action) => (
            <button key={action.label} className="rounded-2xl border border-border bg-card p-5 text-left card-hover">
              <action.icon className="w-6 h-6 text-primary mb-3" />
              <p className="text-sm font-semibold text-foreground">{action.label}</p>
              <p className="text-xs text-muted-foreground mt-0.5">{action.desc}</p>
            </button>
          ))}
        </div>

        {/* Transaction history */}
        <div className="rounded-2xl border border-border bg-card">
          <div className="p-6 border-b border-border">
            <h2 className="text-xl font-display font-bold text-foreground">Recent Transactions</h2>
          </div>
          <div className="divide-y divide-border">
            {transactions.map((tx, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: i * 0.05 }}
                className="flex items-center justify-between px-6 py-4"
              >
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                    tx.amount.startsWith("+") ? "bg-primary/10" : "bg-secondary"
                  }`}>
                    {tx.amount.startsWith("+") ? (
                      <ArrowDownLeft className="w-4 h-4 text-primary" />
                    ) : (
                      <ArrowUpRight className="w-4 h-4 text-muted-foreground" />
                    )}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-foreground">{tx.label}</p>
                    <p className="text-xs text-muted-foreground">{tx.date}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className={`text-sm font-semibold ${tx.amount.startsWith("+") ? "text-primary" : "text-foreground"}`}>
                    {tx.amount}
                  </p>
                  <p className={`text-xs ${tx.status === "pending" ? "text-accent" : "text-muted-foreground"}`}>
                    {tx.status}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default WalletPage;

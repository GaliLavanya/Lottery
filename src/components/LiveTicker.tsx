import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Trophy } from "lucide-react";

const tickerItems = [
  { name: "Sarah M.", game: "Mega Millions", amount: "$50,000" },
  { name: "James K.", game: "Super Jackpot", amount: "$25,000" },
  { name: "Maria L.", game: "Power Ball", amount: "$100,000" },
  { name: "David R.", game: "Lucky 7", amount: "$15,000" },
  { name: "Anna P.", game: "Mega Millions", amount: "$75,000" },
];

const LiveTicker = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setCurrent((c) => (c + 1) % tickerItems.length), 3000);
    return () => clearInterval(timer);
  }, []);

  const item = tickerItems[current];

  return (
    <div className="bg-primary/10 border border-primary/20 rounded-xl px-4 py-3 flex items-center gap-3 overflow-hidden">
      <div className="flex items-center gap-2 shrink-0">
        <Trophy className="w-4 h-4 text-accent" />
        <span className="text-xs font-semibold text-primary uppercase tracking-wider">Live</span>
      </div>
      <div className="flex-1 overflow-hidden">
        <AnimatePresence mode="popLayout">
          <motion.p
            key={current}
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -20, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="text-sm text-foreground truncate"
          >
            <span className="font-semibold">{item.name}</span> won{" "}
            <span className="text-gradient-gold font-bold">{item.amount}</span> on {item.game}
          </motion.p>
        </AnimatePresence>
      </div>
    </div>
  );
};

export default LiveTicker;

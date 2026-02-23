import HeroCarousel from "@/components/HeroCarousel";
import WinBigSection from "@/components/WinBigSection";
import FeaturedGames from "@/components/FeaturedGames";
import SpecialOffers from "@/components/SpecialOffers";
import LevelsSection from "@/components/LevelsSection";
import RecentWinners from "@/components/RecentWinners";
import HowItWorks from "@/components/HowItWorks";
import PlatformStats from "@/components/PlatformStats";
import Testimonials from "@/components/Testimonials";
import CTASection from "@/components/CTASection";
import LiveTicker from "@/components/LiveTicker";
import { motion } from "framer-motion";

const fadeIn = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const Index = () => {
  return (
    <div>
      <HeroCarousel />
      <div className="container py-4">
        <LiveTicker />
      </div>
      <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn}>
        <WinBigSection />
      </motion.div>
      <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn}>
        <FeaturedGames />
      </motion.div>
      <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn}>
        <SpecialOffers />
      </motion.div>
      <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn}>
        <LevelsSection />
      </motion.div>
      <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn}>
        <RecentWinners />
      </motion.div>
      <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn}>
        <HowItWorks />
      </motion.div>
      <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn}>
        <PlatformStats />
      </motion.div>
      <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn}>
        <Testimonials />
      </motion.div>
      <CTASection />
    </div>
  );
};

export default Index;

import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import HeroCarousel from "./HeroCarousel";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
};
const item = {
  hidden: { opacity: 0, y: 26 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } },
};

export default function Hero() {
  return (
    <section className="relative pt-16 pb-24 md:pt-24 md:pb-32 overflow-hidden">
      <div className="absolute -top-24 -right-32 w-[520px] h-[520px] rounded-full bg-brass/10 blur-3xl" />
      <div className="absolute top-40 -left-20 w-[360px] h-[360px] rounded-full bg-servora/10 blur-3xl" />

      <div className="container-xl relative grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr] gap-14 items-center">
        <motion.div variants={container} initial="hidden" animate="show" className="flex flex-col gap-7">
          <motion.span variants={item} className="eyebrow w-fit px-3 py-1.5 rounded-full border border-ink/10 bg-white/50">
            Richlum Food Products
          </motion.span>
          <motion.h1 variants={item} className="font-display font-medium text-[2.75rem] leading-[1.08] sm:text-6xl md:text-[4.2rem]">
            Creating Quality
            <br />
            Food Products &amp;
            <br />
            <span className="italic text-brass-dark">Building Trusted Brands.</span>
          </motion.h1>
          <motion.p variants={item} className="text-ink-400 text-base md:text-lg max-w-md leading-relaxed">
            Richlum Food Products is a food manufacturing company focused on
            developing quality food products and building brands for
            evolving consumer and business needs.
          </motion.p>
          <motion.div variants={item} className="flex flex-wrap items-center gap-4 pt-2">
            <Link to="/brands" className="btn btn-primary">
              Explore Brands
            </Link>
            <Link to="/contact" className="btn btn-outline">
              Contact Us
            </Link>
          </motion.div>

          <motion.div variants={item} className="flex flex-col gap-3 pt-6">
            <span className="text-xs uppercase tracking-widest text-ink-400">Our Brands</span>
            <div className="flex items-center gap-6">
            {[
              { seal: "M", name: "Mastiyaari" },
              { seal: "S", name: "Servora" },
              { seal: "F", name: "Freshilla" },
            ].map((b) => (
              <div key={b.name} className="flex items-center gap-2">
                <span className="w-8 h-8 rounded-seal border border-ink/15 flex items-center justify-center font-display text-sm">
                  {b.seal}
                </span>
                <span className="text-xs text-ink-400 hidden sm:inline">{b.name}</span>
              </div>
            ))}
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="relative"
        >
          <HeroCarousel />
          <div className="absolute -bottom-7 -left-7 hidden sm:flex items-center gap-3 bg-white rounded-2xl shadow-soft border border-ink/10 px-5 py-4">
            <span className="font-display text-2xl text-brass-dark">3</span>
            <span className="text-xs text-ink-400 leading-tight max-w-[7rem]">
              Distinct brands under one roof
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

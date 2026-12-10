import { useEffect, useState, useCallback } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

// Order: Mastiyarri → Servora → Freshilla
const slides = [
  { slug: "mastiyarri", brand: "Mastiyarri", src: "/images/hero/mastiyarri-top.jpeg" },
  { slug: "servora", brand: "Servora", src: "/images/hero/servora-top.jpeg" },
  { slug: "freshilla", brand: "Freshilla", src: "/images/hero/freshilla-top.jpeg" },
];

const dot = {
  mastiyarri: "bg-mastiyarri",
  servora: "bg-servora",
  freshilla: "bg-freshilla",
};

export default function HeroCarousel() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const go = useCallback((i) => setIndex((i + slides.length) % slides.length), []);

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => setIndex((i) => (i + 1) % slides.length), 4500);
    return () => clearInterval(t);
  }, [paused]);

  const s = slides[index];

  return (
    <div
      className="relative aspect-[4/3] sm:aspect-[5/4] rounded-card overflow-hidden bg-ink shadow-soft"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-label="Featured brands"
    >
      <AnimatePresence initial={false}>
        <motion.div
          key={s.slug}
          className="absolute inset-0"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <img src={s.src} alt="" aria-hidden className="absolute inset-0 w-full h-full object-cover blur-2xl scale-110 opacity-70" />
          <img src={s.src} alt={`${s.brand} – featured`} className="relative w-full h-full object-contain" />
        </motion.div>
      </AnimatePresence>

      <Link
        to={`/brands#${s.slug}`}
        className="absolute left-3 top-3 md:left-4 md:top-4 z-10 inline-flex items-center gap-2 rounded-full bg-ivory/90 backdrop-blur px-3.5 py-1.5 text-xs font-medium shadow-card"
      >
        <span className={`w-2 h-2 rounded-full ${dot[s.slug]}`} />
        {s.brand}
      </Link>

      <button
        onClick={() => go(index - 1)}
        aria-label="Previous slide"
        className="absolute left-2 top-1/2 -translate-y-1/2 z-10 w-9 h-9 rounded-full bg-ivory/85 hover:bg-ivory flex items-center justify-center shadow-card transition"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>
      <button
        onClick={() => go(index + 1)}
        aria-label="Next slide"
        className="absolute right-2 top-1/2 -translate-y-1/2 z-10 w-9 h-9 rounded-full bg-ivory/85 hover:bg-ivory flex items-center justify-center shadow-card transition"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      <div className="absolute right-4 top-4 z-10 flex gap-2">
        {slides.map((sl, i) => (
          <button
            key={sl.slug}
            onClick={() => go(i)}
            aria-label={`Go to ${sl.brand}`}
            className={`h-2 rounded-full transition-all duration-500 ${i === index ? "w-7 bg-ivory" : "w-2 bg-ivory/60"}`}
          />
        ))}
      </div>
    </div>
  );
}

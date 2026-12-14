import { useEffect, useState, useCallback } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

// Order: Mastiyarri → Servora → Freshilla
const slides = [
  { slug: "mastiyarri", brand: "Mastiyarri", src: "/images/hero/mastiyarri-top.jpeg" },
  { slug: "servora", brand: "Servora", src: "/images/hero/servora-top.jpeg" },
  { slug: "freshilla", brand: "Freshilla", src: "/images/hero/freshilla-top.jpeg" },
];

export default function HeroCarousel() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const go = useCallback((i) => setIndex((i + slides.length) % slides.length), []);

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => setIndex((i) => (i + 1) % slides.length), 1000);
    return () => clearInterval(t);
  }, [paused]);

  const s = slides[index];

  return (
    <div
      className="relative w-full aspect-[15/8] overflow-hidden bg-ink"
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
          <img src={s.src} alt={`${s.brand} – featured`} className="w-full h-full object-cover" draggable={false} />
        </motion.div>
      </AnimatePresence>


      <button
        onClick={() => go(index - 1)}
        aria-label="Previous slide"
        className="absolute left-3 md:left-6 top-1/2 -translate-y-1/2 z-10 w-10 h-10 md:w-12 md:h-12 rounded-full bg-ivory/85 hover:bg-ivory flex items-center justify-center shadow-card transition"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>
      <button
        onClick={() => go(index + 1)}
        aria-label="Next slide"
        className="absolute right-3 md:right-6 top-1/2 -translate-y-1/2 z-10 w-10 h-10 md:w-12 md:h-12 rounded-full bg-ivory/85 hover:bg-ivory flex items-center justify-center shadow-card transition"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      <div className="absolute left-1/2 -translate-x-1/2 bottom-3 md:bottom-4 z-10 flex gap-2 rounded-full bg-ink/55 backdrop-blur px-3 py-2">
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

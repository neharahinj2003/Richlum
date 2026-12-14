import { useMemo, useState, useEffect } from "react";
import { useSearchParams, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Search, X } from "lucide-react";
import SectionTitle from "../components/SectionTitle";
import ProductCard from "../components/ProductCard";
import CTA from "../components/CTA";
import { brands, allProducts } from "../data/brands";

const slugify = (t) => t.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

const brandFilters = [{ slug: "all", name: "All Brands" }, ...brands.map((b) => ({ slug: b.slug, name: b.name }))];

export default function Products() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialBrand = searchParams.get("brand") || "all";

  const [activeBrand, setActiveBrand] = useState(initialBrand);
  const [activeCategory, setActiveCategory] = useState("all");
  const [query, setQuery] = useState("");
  const [activeTag, setActiveTag] = useState("all");
  const location = useLocation();
  const activeBrandData = brands.find((b) => b.slug === activeBrand);
  const tags = activeBrandData?.tags || [];
  const grouped = tags.length > 0; // Servora: show results grouped by its categories

  useEffect(() => {
    const b = searchParams.get("brand");
    if (b) setActiveBrand(b);
  }, [searchParams]);

  const categories = useMemo(() => {
    const set = new Set();
    allProducts.forEach((p) => {
      if (activeBrand === "all" || p.brandSlug === activeBrand) set.add(p.category);
    });
    return ["all", ...Array.from(set)];
  }, [activeBrand]);

  useEffect(() => {
    setActiveCategory("all");
    setActiveTag("all");
  }, [activeBrand]);

  const filtered = useMemo(() => {
    return allProducts.filter((p) => {
      const matchBrand = activeBrand === "all" || p.brandSlug === activeBrand;
      const matchCategory = grouped || activeCategory === "all" || p.category === activeCategory;
      const matchTag = !grouped || activeTag === "all" || p.type === activeTag;
      const matchQuery =
        query.trim() === "" ||
        p.name.toLowerCase().includes(query.toLowerCase()) ||
        p.description.toLowerCase().includes(query.toLowerCase());
      return matchBrand && matchCategory && matchTag && matchQuery;
    });
  }, [activeBrand, activeCategory, activeTag, grouped, query]);

  // Servora: only the categories that have products for the selected tag
  const groups = useMemo(() => {
    if (!grouped) return [];
    return activeBrandData.categories
      .map((c) => ({ name: c.name, items: filtered.filter((p) => p.category === c.name) }))
      .filter((g) => g.items.length > 0);
  }, [grouped, activeBrandData, filtered]);

  // Scroll to a category when arriving via the navbar dropdown (#classic-favourites etc.)
  useEffect(() => {
    if (!location.hash || !grouped) return;
    const el = document.querySelector(location.hash);
    if (el) setTimeout(() => el.scrollIntoView({ behavior: "smooth", block: "start" }), 150);
  }, [location.hash, grouped]);

  const handleBrand = (slug) => {
    setActiveBrand(slug);
    if (slug === "all") setSearchParams({});
    else setSearchParams({ brand: slug });
  };

  return (
    <>
      <section className="pt-40 pb-14 md:pt-48 md:pb-16">
        <div className="container-xl">
          <SectionTitle
            eyebrow="Catalogue"
            title="Every product, across all our brands"
            description="Filter by brand or category, or search by name — the full Richlum range in one place, ready for real photography and final copy."
          />
        </div>
      </section>

      <section className="pb-8">
        <div className="container-xl flex flex-col gap-6">
          {/* Search */}
          <div className="relative max-w-md">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-ink-400" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              type="text"
              placeholder="Search products…"
              className="w-full rounded-full border border-ink/15 bg-white pl-11 pr-10 py-3 text-sm outline-none transition-all duration-300 focus:border-brass focus:ring-2 focus:ring-brass/15"
            />
            {query && (
              <button onClick={() => setQuery("")} className="absolute right-4 top-1/2 -translate-y-1/2 text-ink-400 hover:text-ink">
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Brand filter */}
          <div className="flex flex-wrap gap-2.5">
            {brandFilters.map((b) => (
              <button
                key={b.slug}
                onClick={() => handleBrand(b.slug)}
                className={`px-4 py-2 rounded-full text-sm font-medium border transition-all duration-300 ${
                  activeBrand === b.slug
                    ? "bg-ink text-ivory border-ink"
                    : "border-ink/15 text-ink-400 hover:border-ink/40 hover:text-ink"
                }`}
              >
                {b.name}
              </button>
            ))}
          </div>

          {/* Servora tags (Salted / Sweet) */}
          {grouped && (
            <div className="flex flex-wrap gap-2">
              {["all", ...tags].map((t) => (
                <button
                  key={t}
                  onClick={() => setActiveTag(t)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-mono uppercase tracking-wide transition-all duration-300 ${
                    activeTag === t
                      ? "bg-brass/15 text-brass-dark border border-brass/40"
                      : "bg-ink/5 text-ink-400 border border-transparent hover:bg-ink/10"
                  }`}
                >
                  {t === "all" ? "All" : t}
                </button>
              ))}
            </div>
          )}

          {/* Category filter */}
          <div className={`flex flex-wrap gap-2 ${grouped ? "hidden" : ""}`}>
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => setActiveCategory(c)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-mono uppercase tracking-wide transition-all duration-300 ${
                  activeCategory === c
                    ? "bg-brass/15 text-brass-dark border border-brass/40"
                    : "bg-ink/5 text-ink-400 border border-transparent hover:bg-ink/10"
                }`}
              >
                {c === "all" ? "All Categories" : c}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-24 md:pb-32">
        <div className="container-xl">
          {filtered.length === 0 ? (
            <div className="py-24 text-center text-ink-400">
              <p className="font-display text-2xl mb-2">No products match yet</p>
              <p className="text-sm">Try a different search term or clear the filters.</p>
            </div>
          ) : grouped ? (
            <div className="flex flex-col gap-14">
              {groups.map((g) => (
                <div key={g.name} id={slugify(g.name)} className="scroll-mt-28">
                  <h3 className="font-display text-2xl md:text-3xl mb-6 pb-3 border-b border-ink/10">{g.name}</h3>
                  <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    <AnimatePresence mode="popLayout">
                      {g.items.map((p) => (
                        <motion.div
                          key={`${p.brandSlug}-${p.name}`}
                          layout
                          initial={{ opacity: 0, scale: 0.95 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.95 }}
                          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                        >
                          <ProductCard product={p} tone={p.tone} />
                        </motion.div>
                      ))}
                    </AnimatePresence>
                  </motion.div>
                </div>
              ))}
            </div>
          ) : (
            <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              <AnimatePresence mode="popLayout">
                {filtered.map((p) => (
                  <motion.div
                    key={`${p.brandSlug}-${p.name}`}
                    layout
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <ProductCard product={p} tone={p.tone} />
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          )}
        </div>
      </section>

      <CTA
        eyebrow="Need the full catalogue"
        title="Get product sheets, pricing and MOQs"
        description="We'll share detailed spec sheets for any brand or category, plus packaging options for retail, HoReCa or gifting."
      />
    </>
  );
}

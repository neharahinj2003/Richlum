import { useEffect } from "react";
import { useLocation, Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import SectionTitle from "../components/SectionTitle";
import ImagePlaceholder from "../components/ImagePlaceholder";
import Reveal, { Stagger, StaggerItem } from "../components/Reveal";
import CTA from "../components/CTA";
import { brands, smallTiles } from "../data/brands";

const toneText = {
  mastiyarri: "text-mastiyarri",
  servora: "text-servora",
  freshilla: "text-freshilla",
  sachets: "text-brass-dark",
};
const toneBg = {
  mastiyarri: "bg-mastiyarri-tint",
  servora: "bg-servora-tint",
  freshilla: "bg-freshilla-tint",
  sachets: "bg-[#F1EBDC]",
};
const toneBtn = {
  mastiyarri: "bg-mastiyarri hover:bg-mastiyarri/85",
  servora: "bg-servora hover:bg-servora/85",
  freshilla: "bg-freshilla hover:bg-freshilla/85",
  sachets: "bg-brass-dark hover:bg-brass-dark/85",
};

export default function Brands() {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const el = document.querySelector(location.hash);
      if (el) setTimeout(() => el.scrollIntoView({ behavior: "smooth", block: "start" }), 100);
    }
  }, [location]);

  return (
    <>
      <section className="pt-40 pb-16 md:pt-48 md:pb-20">
        <div className="container-xl">
          <SectionTitle
            eyebrow="Our Brands"
            title="Different Needs. One Commitment to Quality."
            description="Our brands are developed for different market segments, but they share the same foundation: Quality · Consistency · Innovation · Trust"
          />
        </div>
      </section>

      {brands.map((brand, i) => (
        <section
          key={brand.slug}
          id={brand.slug}
          className={`py-20 md:py-28 scroll-mt-24 ${i % 2 === 1 ? toneBg[brand.tone] : ""}`}
        >
          <div className="container-xl">
            <div
              className={`grid grid-cols-1 lg:grid-cols-2 gap-14 items-center ${
                i % 2 === 1 ? "lg:[&>*:first-child]:order-2" : ""
              }`}
            >
              <Reveal variant={i % 2 === 1 ? "right" : "left"}>
                <div className="relative">
                  <ImagePlaceholder src={brand.bigImage?.src} tone={brand.tone} label={`${brand.name} – ${brand.bigImage?.name}`} ratio="aspect-[4/3]" fit="contain" />
                  {brand.bigImage && (
                    <p className="mt-3 font-display text-lg">{brand.bigImage.name}</p>
                  )}
                </div>
              </Reveal>

              <div className="flex flex-col gap-6">
                <Reveal variant="fade">
                  <span className={`eyebrow ${toneText[brand.tone]}`}>{brand.tagline}</span>
                </Reveal>
                <Reveal delay={0.08}>
                  <h2 className="font-display font-medium text-4xl md:text-5xl">{brand.name}</h2>
                </Reveal>
                <Reveal delay={0.14}>
                  <p className="text-ink-400 leading-relaxed max-w-lg">{brand.description}</p>
                </Reveal>

                {smallTiles(brand).length > 0 && (
                  <Reveal delay={0.2}>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mt-2">
                      {smallTiles(brand).map((p) => (
                        <div key={p.name} className="rounded-xl border border-ink/10 bg-white/70 p-3">
                          <ImagePlaceholder
                            src={p.image}
                            tone={brand.tone}
                            label={p.name}
                            ratio="aspect-square"
                            fit="contain"
                            rounded="rounded-lg"
                            className="mb-2"
                          />
                          <p className="font-display text-sm leading-snug">{p.name}</p>
                        </div>
                      ))}
                    </div>
                  </Reveal>
                )}

                <Reveal delay={0.26}>
                  <Link
                    to={`/products?brand=${brand.slug}`}
                    className={`btn text-ivory w-fit mt-2 ${toneBtn[brand.tone]}`}
                  >
                    View Products
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </Reveal>
              </div>
            </div>
          </div>
        </section>
      ))}

      <CTA
        eyebrow="Stock Richlum"
        title="Want Mastiyaari, Servora or Freshilla on your shelf?"
        description="Reach out for catalogues, pricing and minimum order quantities across any of our brands."
      />
    </>
  );
}

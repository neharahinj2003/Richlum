import { Link } from "react-router-dom";
import { ArrowUpRight, ShieldCheck, Sparkles, Truck } from "lucide-react";
import Hero from "../components/Hero";
import SectionTitle from "../components/SectionTitle";
import BrandCard from "../components/BrandCard";
import ProductCard from "../components/ProductCard";
import CTA from "../components/CTA";
import Counter from "../components/Counter";
import Reveal, { Stagger, StaggerItem } from "../components/Reveal";
import { homeBrands, featuredProducts, stats } from "../data/brands";

const whyChoose = [
  {
    icon: ShieldCheck,
    title: "Consistent quality",
    description: "Every batch across all our brands goes through the same in-house quality checks.",
  },
  {
    icon: Sparkles,
    title: "Distinct, deliberate brands",
    description: "Each brand is built for a different moment — never a generic line extension.",
  },
  {
    icon: Truck,
    title: "Reliable supply",
    description: "Retail, HoReCa and gifting formats, packed and shipped on a dependable schedule.",
  },
];

export default function Home() {
  return (
    <>
      <Hero />

      {/* Intro */}
      <section className="py-20 md:py-28">
        <div className="container-xl">
          <SectionTitle
            eyebrow="About Richlum"
            title="Many brands. One relentless standard."
            description="Richlum was built on a simple idea — that a product's category shouldn't dictate its quality. Whether it's a spice blend, a portion pack for a busy kitchen, or a mouth freshener, every Richlum product is held to the same bar, from sourcing to sachet."
            align="left"
          />
        </div>
      </section>

      {/* Our Brands */}
      <section className="py-20 md:py-28 bg-[#F1EBDC]">
        <div className="container-xl">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
            <SectionTitle eyebrow="Our Brands" title="Built for different moments" />
            <Reveal delay={0.2}>
              <Link to="/brands" className="inline-flex items-center gap-1.5 text-sm font-medium w-fit">
                View all brands <ArrowUpRight className="w-4 h-4" />
              </Link>
            </Reveal>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {homeBrands.map((b, i) => (
              <BrandCard brand={b} index={i} key={b.slug} />
            ))}
          </div>
        </div>
      </section>

      {/* Product varieties preview */}
      <section className="py-20 md:py-28">
        <div className="container-xl">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
            <SectionTitle eyebrow="Catalogue" title="A closer look at the range" />
            <Reveal delay={0.2}>
              <Link to="/products" className="inline-flex items-center gap-1.5 text-sm font-medium w-fit">
                View full catalogue <ArrowUpRight className="w-4 h-4" />
              </Link>
            </Reveal>
          </div>
          <Stagger className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredProducts.map((p) => (
              <StaggerItem key={`${p.brandSlug}-${p.name}`}>
                <ProductCard product={p} />
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Why choose Richlum */}
      <section className="py-20 md:py-28 bg-ink text-ivory">
        <div className="container-xl">
          <SectionTitle
            eyebrow="Why Richlum"
            title="What holds every Richlum brand together"
            light
            align="center"
            className="mx-auto mb-16"
          />
          <Stagger className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
            {whyChoose.map(({ icon: Icon, title, description }) => (
              <StaggerItem key={title}>
                <div className="rounded-card border border-ivory/10 p-7 h-full hover:border-brass/40 hover:-translate-y-1.5 transition-all duration-500">
                  <Icon className="w-7 h-7 text-brass-light mb-5" strokeWidth={1.4} />
                  <h3 className="font-display text-xl mb-2">{title}</h3>
                  <p className="text-ivory/60 text-sm leading-relaxed">{description}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>

          <Stagger className="grid grid-cols-2 md:grid-cols-4 gap-8 border-t border-ivory/10 pt-14">
            {stats.map((s) => (
              <StaggerItem key={s.label} className="text-center">
                <div className="font-display text-4xl md:text-5xl text-brass-light">
                  <Counter value={s.value} suffix={s.suffix} />
                </div>
                <p className="text-ivory/50 text-xs md:text-sm mt-2 tracking-wide">{s.label}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <CTA />
    </>
  );
}

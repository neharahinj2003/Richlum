import { Compass, Eye, Gem, ShieldCheck } from "lucide-react";
import SectionTitle from "../components/SectionTitle";
import ImagePlaceholder from "../components/ImagePlaceholder";
import Reveal, { Stagger, StaggerItem } from "../components/Reveal";
import CTA from "../components/CTA";

const values = [
  {
    icon: Gem,
    title: "Craft over shortcuts",
    description: "Every formulation and pack format is refined before it earns the Richlum name.",
  },
  {
    icon: ShieldCheck,
    title: "Consistency, always",
    description: "The same product should taste and perform identically, batch after batch, city after city.",
  },
  {
    icon: Compass,
    title: "Built for the moment",
    description: "Each brand is designed around a real use-case, not stretched to fit one.",
  },
];

export default function About() {
  return (
    <>
      <section className="pt-40 pb-16 md:pt-48 md:pb-20">
        <div className="container-xl grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
          <div className="flex flex-col gap-6">
            <Reveal variant="fade">
              <span className="eyebrow">About Us</span>
            </Reveal>
            <Reveal delay={0.08}>
              <h1 className="font-display font-medium text-4xl md:text-[3.4rem] leading-[1.1]">
                About Richlum Food Products
              </h1>
            </Reveal>
            <Reveal delay={0.16}>
              <p className="text-ink-400 leading-relaxed max-w-lg">
                Richlum Food Products is a food manufacturing company based in
                Maharashtra, India, focused on developing, manufacturing and
                building quality food brands.
              </p>
            </Reveal>
          </div>
          <Reveal variant="scale">
            <ImagePlaceholder src={null} label="Richlum Story Image" ratio="aspect-[4/3]" tone="ink" />
          </Reveal>
        </div>
      </section>

      {/* Story */}
      <section className="py-20 md:py-24 bg-[#F1EBDC]">
        <div className="container-xl max-w-3xl mx-auto text-center">
          <SectionTitle
            eyebrow="Our Story"
            title="Our Journey"
            align="center"
            className="mx-auto"
            description="Our journey began with a strong interest in food products and understanding the changing needs of consumers and businesses. Over the years, we have developed experience in product development, food manufacturing and market-oriented product creation. Today, Richlum Food Products is focused on building its own portfolio of brands, each designed for a specific market and customer need. Our approach combines product quality, consistency, innovation and practical market understanding to create products that people can trust and businesses can confidently offer to their customers."
          />
        </div>
      </section>

      {/* Mission / Vision */}
      <section className="py-20 md:py-28">
        <div className="container-xl grid grid-cols-1 md:grid-cols-2 gap-8">
          <Reveal variant="left">
            <div className="rounded-card border border-ink/10 bg-white/70 p-8 md:p-10 h-full">
              <Compass className="w-8 h-8 text-brass-dark mb-5" strokeWidth={1.3} />
              <h3 className="font-display text-2xl mb-3">Our Mission</h3>
              <p className="text-ink-400 leading-relaxed">
                To develop and manufacture quality food products while
                building differentiated brands that respond to changing
                consumer needs and create long-term value for our customers
                and partners.
              </p>
            </div>
          </Reveal>
          <Reveal variant="right">
            <div className="rounded-card border border-ink/10 bg-white/70 p-8 md:p-10 h-full">
              <Eye className="w-8 h-8 text-brass-dark mb-5" strokeWidth={1.3} />
              <h3 className="font-display text-2xl mb-3">Our Vision</h3>
              <p className="text-ink-400 leading-relaxed">
                To build a trusted Indian food company with meaningful brands
                that deliver quality, value and memorable experiences to
                consumers and businesses.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 md:py-28 bg-ink text-ivory">
        <div className="container-xl">
          <SectionTitle eyebrow="Our Values" title="What every Richlum brand is held to" light align="center" className="mx-auto mb-14" />
          <Stagger className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map(({ icon: Icon, title, description }) => (
              <StaggerItem key={title}>
                <div className="rounded-card border border-ivory/10 p-7 h-full hover:border-brass/40 hover:-translate-y-1.5 transition-all duration-500">
                  <Icon className="w-7 h-7 text-brass-light mb-5" strokeWidth={1.3} />
                  <h4 className="font-display text-xl mb-2">{title}</h4>
                  <p className="text-ivory/60 text-sm leading-relaxed">{description}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Quality focus */}
      <section className="py-20 md:py-28">
        <div className="container-xl grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
          <Reveal variant="left" className="w-full max-w-md mx-auto lg:max-w-none">
            <ImagePlaceholder
              src="/images/quality-behind-every-product.jpg"
              label="Quality Behind Every Product — Richlum Food Products"
              ratio="aspect-[3/4]"
              className="shadow-soft"
            />
          </Reveal>
          <div className="flex flex-col gap-6">
            <SectionTitle
              eyebrow="Quality First"
              title="Quality Behind Every Product"
              description="Every product carrying a Richlum Food Products brand represents our commitment to quality. Our quality approach focuses on:"
            />
            <Stagger className="grid grid-cols-2 gap-x-6 gap-y-3 mt-2">
              {[
                "Quality raw materials",
                "Controlled manufacturing processes",
                "Hygiene and food safety",
                "Consistency",
                "Product inspection",
                "Proper storage",
                "Continuous improvement",
              ].map((point) => (
                <StaggerItem key={point}>
                  <div className="flex items-center gap-2.5">
                    <ShieldCheck className="w-4 h-4 text-brass-dark shrink-0" strokeWidth={1.6} />
                    <span className="text-ink-400 text-sm">{point}</span>
                  </div>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </div>
      </section>

      {/* Our Belief */}
      <section className="py-20 md:py-28 bg-[#F1EBDC]">
        <div className="container-xl max-w-3xl mx-auto text-center">
          <Reveal variant="fade">
            <span className="eyebrow">Our Belief</span>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="font-display italic text-2xl md:text-4xl leading-[1.3] mt-5 text-ink">
              "A product may be consumed in minutes, but the trust behind
              that product takes years to build."
            </p>
          </Reveal>
        </div>
      </section>

      <CTA
        eyebrow="Get to know us"
        title="Curious how Richlum could work with your business?"
        description="Reach out and we'll walk you through the brands, the catalogue and how we work with retail and HoReCa partners."
      />
    </>
  );
}

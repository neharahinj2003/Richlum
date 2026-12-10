import { Link } from "react-router-dom";
import Reveal from "./Reveal";

export default function CTA({
  eyebrow = "Let's talk",
  title = "Ready to bring Richlum's brands to your shelf?",
  description = "Whether it's Mastiyaari, Servora or Freshilla — our team can walk you through catalogues, MOQs and packaging options.",
  primary = { to: "/contact", label: "Contact Us" },
  secondary = { to: "/products", label: "View Products" },
}) {
  return (
    <section className="bg-ink text-ivory relative overflow-hidden">
      <div className="absolute inset-0 opacity-[0.05] [background-image:radial-gradient(circle_at_1px_1px,#fff_1px,transparent_0)] [background-size:22px_22px]" />
      <div className="container-xl py-20 md:py-28 relative flex flex-col items-center text-center gap-6">
        <Reveal variant="fade">
          <span className="eyebrow text-brass-light">{eyebrow}</span>
        </Reveal>
        <Reveal delay={0.08}>
          <h2 className="font-display font-medium text-3xl md:text-5xl max-w-2xl leading-[1.15]">{title}</h2>
        </Reveal>
        <Reveal delay={0.16}>
          <p className="text-ivory/60 max-w-xl leading-relaxed">{description}</p>
        </Reveal>
        <Reveal delay={0.24} className="flex flex-wrap items-center justify-center gap-4 mt-2">
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link to={primary.to} className="btn bg-brass text-ink hover:bg-brass-light">
              {primary.label}
            </Link>
            <Link to={secondary.to} className="btn btn-light">
              {secondary.label}
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import ImagePlaceholder from "./ImagePlaceholder";
import Reveal from "./Reveal";

const toneText = {
  mastiyarri: "text-mastiyarri",
  servora: "text-servora",
  freshilla: "text-freshilla",
};

const toneBorder = {
  mastiyarri: "hover:border-mastiyarri/40",
  servora: "hover:border-servora/40",
  freshilla: "hover:border-freshilla/40",
};

export default function BrandCard({ brand, index = 0 }) {
  return (
    <Reveal delay={index * 0.1} variant="up" className="h-full">
      <div
        id={brand.slug}
        className={`group h-full rounded-card border border-ink/10 bg-white/60 p-5 md:p-6 flex flex-col gap-6 transition-all duration-500 hover:shadow-soft hover:-translate-y-1.5 scroll-mt-28 ${toneBorder[brand.tone]}`}
      >
        <div className="relative">
          <ImagePlaceholder
            src={brand.image}
            tone={brand.tone}
            label={`${brand.name} Brand Image`}
            ratio="aspect-[16/10]"
            fit="blur"
            className="transition-transform duration-700 group-hover:scale-[1.015]"
          />
        </div>

        <div className="pt-2 flex flex-col gap-3 flex-1">
          <div>
            <p className={`eyebrow ${toneText[brand.tone]}`}>{brand.tagline}</p>
            <h3 className="font-display text-2xl mt-1.5">{brand.name}</h3>
          </div>
          <p className="text-sm text-ink-400 leading-relaxed">{brand.shortDescription}</p>

          <ul className="flex flex-wrap gap-2 mt-1">
            {brand.categories.filter((c) => c.name).map((c) => (
              <li
                key={c.name}
                className="text-[11px] font-mono uppercase tracking-wide px-2.5 py-1 rounded-full bg-ink/5 text-ink-400"
              >
                {c.name}
              </li>
            ))}
          </ul>

          <Link
            to={`/products?brand=${brand.slug}`}
            className="mt-auto pt-3 inline-flex items-center gap-1.5 text-sm font-medium text-ink group/link w-fit"
          >
            Explore Brand
            <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
          </Link>
        </div>
      </div>
    </Reveal>
  );
}

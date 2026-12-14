import ImagePlaceholder from "./ImagePlaceholder";

const toneText = {
  mastiyarri: "text-mastiyarri",
  servora: "text-servora",
  freshilla: "text-freshilla",
  sachets: "text-brass-dark",
};

export default function ProductCard({ product, tone }) {
  const t = tone || product.tone || "ink";
  return (
    <div className="group rounded-card border border-ink/10 bg-white/60 overflow-hidden flex flex-col transition-all duration-500 hover:shadow-card hover:-translate-y-1">
      <div className="overflow-hidden">
        <ImagePlaceholder
          src={product.image}
          tone={t}
          label={product.name}
          fit="contain"
          ratio="aspect-square"
          rounded="rounded-none"
          className="transition-transform duration-700 group-hover:scale-[1.06]"
        />
      </div>
      <div className="p-5 flex flex-col gap-2 flex-1">
        <div className="flex items-center justify-between gap-2">
          <span className={`text-[10px] font-mono uppercase tracking-widest2 ${toneText[t] || "text-brass-dark"}`}>
            {product.brand || product.category}
          </span>
        </div>
        <h4 className="font-display text-lg leading-snug">{product.name}</h4>
        <p className="text-sm text-ink-400 leading-relaxed flex-1">{product.description}</p>
      </div>
    </div>
  );
}

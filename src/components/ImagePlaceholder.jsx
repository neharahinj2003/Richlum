import { ImageIcon } from "lucide-react";

/**
 * Reusable placeholder box. Pass a real `src` later and it renders the
 * image with object-fit: cover at the same aspect ratio — nothing else
 * about the layout needs to change.
 */
export default function ImagePlaceholder({
  src = null,
  label = "Image",
  ratio = "aspect-[4/5]",
  tone = "ink",
  className = "",
  rounded = "rounded-card",
  fit = "cover",
}) {
  if (src && fit === "blur") {
    return (
      <div className={`${ratio} ${rounded} overflow-hidden relative bg-ink ${className}`}>
        <img src={src} alt="" aria-hidden className="absolute inset-0 w-full h-full object-cover blur-2xl scale-110 opacity-70" />
        <img src={src} alt={label} className="relative w-full h-full object-contain" />
      </div>
    );
  }

  if (src) {
    return (
      <div className={`${ratio} ${rounded} overflow-hidden ${fit === "contain" ? "bg-white" : ""} ${className}`}>
        <img src={src} alt={label} className={`w-full h-full ${fit === "contain" ? "object-contain" : "object-cover"}`} />
      </div>
    );
  }

  const toneMap = {
    ink: "from-ink-800 to-ink-900 border-ivory/10 text-ivory/50",
    ivory: "from-ivory to-[#EFE9DA] border-ink/10 text-ink/35",
    mastiyarri: "from-mastiyarri-tint to-[#e9c9b6] border-mastiyarri/20 text-mastiyarri/60",
    servora: "from-servora-tint to-[#c3dcd8] border-servora/20 text-servora/60",
    sachets: "from-ivory to-[#EFE9DA] border-ink/10 text-ink/35",
    freshilla: "from-freshilla-tint to-[#cddab0] border-freshilla/20 text-freshilla/60",
  };

  return (
    <div
      className={`${ratio} ${rounded} border ${toneMap[tone]} bg-gradient-to-br flex flex-col items-center justify-center gap-2.5 relative overflow-hidden group ${className}`}
    >
      <div className="absolute inset-0 opacity-[0.06] [background-image:repeating-linear-gradient(45deg,currentColor_0,currentColor_1px,transparent_0,transparent_10px)]" />
      <ImageIcon className="w-6 h-6 md:w-7 md:h-7 opacity-70 transition-transform duration-500 group-hover:scale-110" strokeWidth={1.25} />
      <span className="font-mono text-[10px] md:text-[11px] tracking-widest2 uppercase text-center px-4">
        {label}
      </span>
    </div>
  );
}

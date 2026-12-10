import Reveal from "./Reveal";

export default function SectionTitle({
  eyebrow,
  title,
  description,
  align = "left",
  light = false,
  className = "",
}) {
  const alignClass = align === "center" ? "items-center text-center mx-auto" : "items-start text-left";
  return (
    <div className={`flex flex-col gap-4 max-w-2xl ${alignClass} ${className}`}>
      {eyebrow && (
        <Reveal variant="fade">
          <span className={`eyebrow ${light ? "text-brass-light" : ""}`}>{eyebrow}</span>
        </Reveal>
      )}
      <Reveal delay={0.08}>
        <h2
          className={`font-display font-medium text-[2rem] leading-[1.12] md:text-[2.75rem] ${
            light ? "text-ivory" : "text-ink"
          }`}
        >
          {title}
        </h2>
      </Reveal>
      {description && (
        <Reveal delay={0.16}>
          <p className={`text-[15px] md:text-base leading-relaxed ${light ? "text-ivory/70" : "text-ink-400"}`}>
            {description}
          </p>
        </Reveal>
      )}
    </div>
  );
}

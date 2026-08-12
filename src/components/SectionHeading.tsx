import RevealText from "./RevealText";
import FadeIn from "./FadeIn";

type SectionHeadingProps = {
  label?: string;
  title: string;
  align?: "left" | "center";
  theme?: "light" | "dark";
  subtitle?: string;
  className?: string;
};

export default function SectionHeading({
  label,
  title,
  align = "left",
  theme = "light",
  subtitle,
  className = "",
}: SectionHeadingProps) {
  const textColor = theme === "light" ? "text-obsidian" : "text-ivory";
  const mutedColor = theme === "light" ? "text-stone" : "text-stone-light";
  const alignClass = align === "center" ? "items-center text-center mx-auto" : "items-start text-left";

  return (
    <div className={`flex flex-col gap-5 ${alignClass} ${className}`}>
      {label && (
        <FadeIn>
          <span className={`flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.32em] ${mutedColor}`}>
            <span className="h-px w-8 bg-champagne" aria-hidden />
            {label}
          </span>
        </FadeIn>
      )}
      <h2
        className={`font-display max-w-3xl text-[clamp(2.1rem,5vw,3.75rem)] leading-[1.08] font-normal ${textColor}`}
      >
        <RevealText>{title}</RevealText>
      </h2>
      {subtitle && (
        <FadeIn delay={0.15} className={`max-w-xl text-[15px] leading-relaxed ${mutedColor}`}>
          <p>{subtitle}</p>
        </FadeIn>
      )}
    </div>
  );
}

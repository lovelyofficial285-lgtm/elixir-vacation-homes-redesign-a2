import Image from "next/image";
import { SERVICES } from "@/lib/data";
import FadeIn from "./FadeIn";
import RevealText from "./RevealText";
import CTAButton from "./CTAButton";

const BENEFITS: Record<string, string[]> = {
  "Luxury Apartments": ["Prime Dubai addresses", "Elegant interior design", "Fully serviced living"],
  "Luxury Villas": ["Private pools", "Panoramic views", "Expansive living spaces"],
  "Residential Property": ["Flexible layouts", "Comfort & convenience", "A true sense of belonging"],
  "Hotel": ["Attentive service", "Refined comfort", "Memorable stays"],
};

export default function ServicesDetail() {
  return (
    <div className="bg-ivory">
      {SERVICES.map((service, i) => {
        const dark = i % 2 === 1;
        return (
          <section
            key={service.number}
            className={`px-6 py-20 sm:px-10 sm:py-28 ${dark ? "bg-obsidian text-ivory" : "bg-ivory text-obsidian"}`}
          >
            <div className="mx-auto max-w-[1500px]">
              <div
                className={`grid grid-cols-1 items-center gap-12 md:grid-cols-12 md:gap-10 ${
                  i % 2 === 1 ? "md:[&>*:first-child]:order-2" : ""
                }`}
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden md:col-span-7">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    sizes="(min-width: 768px) 55vw, 100vw"
                    className="object-cover"
                    data-cursor="view"
                    data-cursor-label="view"
                  />
                </div>

                <div className="md:col-span-5">
                  <span className={`font-display text-lg ${dark ? "text-champagne" : "text-champagne-dark"}`}>
                    {service.number} / 04
                  </span>
                  <h2 className="font-display mt-4 text-[clamp(1.9rem,4vw,3rem)] leading-[1.08]">
                    <RevealText>{service.title}</RevealText>
                  </h2>
                  <FadeIn delay={0.15}>
                    <p className={`mt-6 max-w-md text-[15px] leading-relaxed ${dark ? "text-ivory/70" : "text-stone"}`}>
                      {service.description}
                    </p>
                  </FadeIn>
                  <FadeIn delay={0.25}>
                    <ul
                      className={`mt-8 flex flex-col gap-3 border-t pt-6 text-[13px] uppercase tracking-[0.12em] ${
                        dark ? "border-ivory/15 text-ivory/60" : "border-obsidian/10 text-stone"
                      }`}
                    >
                      {BENEFITS[service.title]?.map((b) => (
                        <li key={b} className="flex items-center gap-3">
                          <span className="h-px w-5 bg-champagne" aria-hidden />
                          {b}
                        </li>
                      ))}
                    </ul>
                  </FadeIn>
                  <FadeIn delay={0.35} className="mt-9">
                    <CTAButton href="/contact" variant={dark ? "ghost-light" : "ghost-dark"} arrow={false}>
                      Speak With Our Team
                    </CTAButton>
                  </FadeIn>
                </div>
              </div>
            </div>
          </section>
        );
      })}
    </div>
  );
}

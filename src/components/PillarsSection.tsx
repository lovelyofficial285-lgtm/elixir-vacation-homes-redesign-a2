import Image from "next/image";
import { PILLARS } from "@/lib/data";
import FadeIn from "./FadeIn";
import RevealText from "./RevealText";
import SectionHeading from "./SectionHeading";

export default function PillarsSection() {
  return (
    <section className="bg-obsidian px-6 py-24 text-ivory sm:px-10 sm:py-32">
      <div className="mx-auto max-w-[1500px]">
        <SectionHeading
          theme="dark"
          label="What Sets Us Apart"
          title="The Elixir Standard"
          className="mb-20"
        />

        <div className="flex flex-col gap-24 sm:gap-32">
          {PILLARS.map((pillar, i) => (
            <div
              key={pillar.number}
              className={`grid grid-cols-1 items-center gap-10 md:grid-cols-12 md:gap-8 ${
                i % 2 === 1 ? "md:[&>*:first-child]:order-2" : ""
              }`}
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden md:col-span-7">
                <FadeIn className="h-full w-full">
                  <div className="relative h-full w-full">
                    <Image
                      src={pillar.image}
                      alt={pillar.title}
                      fill
                      sizes="(min-width: 768px) 55vw, 100vw"
                      className="object-cover"
                      data-cursor="view"
                      data-cursor-label="view"
                    />
                  </div>
                </FadeIn>
              </div>

              <div className="md:col-span-5">
                <span className="font-display text-5xl text-champagne/70">{pillar.number}</span>
                <h3 className="font-display mt-4 text-[clamp(1.6rem,3vw,2.4rem)] leading-tight">
                  <RevealText>{pillar.title}</RevealText>
                </h3>
                <FadeIn delay={0.15}>
                  <p className="mt-5 max-w-md text-[15px] leading-relaxed text-ivory/65">{pillar.description}</p>
                </FadeIn>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

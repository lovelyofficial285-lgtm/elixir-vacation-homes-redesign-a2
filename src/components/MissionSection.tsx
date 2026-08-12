import Image from "next/image";
import { GALLERY_IMAGES } from "@/lib/data";
import RevealText from "./RevealText";
import FadeIn from "./FadeIn";

export default function MissionSection() {
  return (
    <section className="relative overflow-hidden bg-ivory px-6 py-24 sm:px-10 sm:py-32">
      <div className="mx-auto grid max-w-[1500px] grid-cols-1 items-center gap-16 md:grid-cols-12">
        <div className="md:col-span-6 md:pr-6">
          <span className="mb-6 flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.32em] text-stone">
            <span className="h-px w-8 bg-champagne" aria-hidden />
            Our Mission
          </span>
          <h2 className="font-display max-w-lg text-[clamp(2rem,4.4vw,3.2rem)] leading-[1.12] text-obsidian">
            <RevealText>Redefining the Art</RevealText>
            <RevealText delay={0.1}>of Hospitality</RevealText>
          </h2>
          <FadeIn delay={0.2} className="mt-8 max-w-lg">
            <p className="text-[15px] leading-relaxed text-stone sm:text-base">
              Our mission is to redefine the art of hospitality by providing unparalleled experiences that
              transcend the ordinary. We are dedicated to curating exceptional spaces that become the backdrop
              for unforgettable moments, creating a home away from home for every traveler.
            </p>
          </FadeIn>
        </div>

        <div className="relative aspect-[4/5] w-full overflow-hidden sm:aspect-[3/4] md:col-span-6">
          <Image
            src={GALLERY_IMAGES[12].src}
            alt={GALLERY_IMAGES[12].alt}
            fill
            sizes="(min-width: 768px) 45vw, 100vw"
            className="object-cover"
            data-cursor="view"
            data-cursor-label="view"
          />
        </div>
      </div>
    </section>
  );
}

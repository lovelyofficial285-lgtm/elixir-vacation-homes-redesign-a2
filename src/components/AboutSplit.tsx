import Image from "next/image";
import FadeIn from "./FadeIn";
import RevealText from "./RevealText";
import CTAButton from "./CTAButton";
import { GALLERY_IMAGES } from "@/lib/data";

export default function AboutSplit() {
  return (
    <section className="relative overflow-hidden bg-ivory px-6 pb-32 pt-24 sm:px-10 sm:pb-40 sm:pt-32">
      <div className="mx-auto grid max-w-[1500px] grid-cols-1 items-center gap-16 md:grid-cols-12 md:gap-8">
        <div className="relative md:col-span-6 md:col-start-1 md:row-start-1">
          <div className="relative aspect-[4/5] w-full overflow-hidden sm:aspect-[3/4]">
            <Image
              src={GALLERY_IMAGES[6].src}
              alt={GALLERY_IMAGES[6].alt}
              fill
              sizes="(min-width: 768px) 45vw, 100vw"
              className="object-cover"
              data-cursor="view"
              data-cursor-label="view"
            />
          </div>
        </div>

        <div className="relative z-10 flex flex-col gap-7 md:col-span-6 md:col-start-6 md:-ml-16 md:mt-24 md:bg-ivory md:p-12">
          <span className="flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.32em] text-stone">
            <span className="h-px w-8 bg-champagne" aria-hidden />
            About Elixir
          </span>
          <h2 className="font-display max-w-lg text-[clamp(2rem,4.4vw,3.1rem)] leading-[1.12] text-obsidian">
            <RevealText>Finding Your Dream</RevealText>
            <RevealText delay={0.1}>Vacation Home Oasis</RevealText>
          </h2>
          <FadeIn delay={0.2} className="max-w-md">
            <p className="text-[15px] leading-relaxed text-stone">
              We believe that every vacation should be an unforgettable experience, and that&rsquo;s why we&rsquo;ve
              dedicated ourselves to providing exceptional holiday homes that redefine the meaning of relaxation
              and rejuvenation.
            </p>
          </FadeIn>
          <FadeIn delay={0.3}>
            <CTAButton href="/about" variant="ghost-dark" arrow={false}>
              Discover Our Story
            </CTAButton>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}

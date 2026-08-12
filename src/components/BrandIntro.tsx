import FadeIn from "./FadeIn";
import RevealText from "./RevealText";
import AnimatedCounter from "./AnimatedCounter";

export default function BrandIntro() {
  return (
    <section className="relative bg-ivory px-6 py-24 sm:px-10 sm:py-32">
      <div className="mx-auto grid max-w-[1500px] grid-cols-1 gap-16 md:grid-cols-12 md:gap-8">
        <div className="md:col-span-8">
          <span className="mb-6 flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.32em] text-stone">
            <span className="h-px w-8 bg-champagne" aria-hidden />
            Elixir Vacation Homes
          </span>
          <h2 className="font-display max-w-3xl text-[clamp(1.9rem,4.6vw,3.4rem)] leading-[1.15] text-obsidian">
            <RevealText>Where extraordinary spaces</RevealText>
            <RevealText delay={0.1}>become unforgettable journeys.</RevealText>
          </h2>

          <FadeIn delay={0.2} className="mt-8 max-w-xl">
            <p className="text-[15px] leading-relaxed text-stone sm:text-base">
              We believe that every vacation should be an unforgettable experience, and that&rsquo;s why we&rsquo;ve
              dedicated ourselves to providing exceptional holiday homes that redefine the meaning of relaxation
              and rejuvenation.
            </p>
          </FadeIn>
        </div>

        <div className="flex flex-col justify-end border-t border-obsidian/10 pt-8 md:col-span-4 md:border-t-0 md:border-l md:pl-10 md:pt-0">
          <FadeIn delay={0.15}>
            <p className="font-display flex items-baseline text-[clamp(3.5rem,7vw,5.5rem)] leading-none text-obsidian">
              <AnimatedCounter value={15} />
              <span className="text-champagne">+</span>
            </p>
            <p className="mt-4 text-[11px] font-medium uppercase tracking-[0.28em] text-stone">
              Years of Experience in the Market
            </p>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}

import CTAButton from "@/components/CTAButton";

export default function NotFound() {
  return (
    <section className="flex min-h-[70vh] flex-col items-center justify-center gap-6 bg-ivory px-6 py-32 text-center">
      <span className="text-[11px] font-medium uppercase tracking-[0.32em] text-champagne-dark">404</span>
      <h1 className="font-display text-[clamp(2rem,5vw,3.5rem)] text-obsidian">This Page Has Wandered Off</h1>
      <p className="max-w-md text-[15px] leading-relaxed text-stone">
        The page you&rsquo;re looking for can&rsquo;t be found. Let us guide you back to our finest Dubai
        vacation homes.
      </p>
      <CTAButton href="/" variant="primary">
        Return Home
      </CTAButton>
    </section>
  );
}

import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import ServicesDetail from "@/components/ServicesDetail";
import Features from "@/components/Features";
import SectionHeading from "@/components/SectionHeading";
import FadeIn from "@/components/FadeIn";
import CTAButton from "@/components/CTAButton";
import { GALLERY_IMAGES } from "@/lib/data";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore Elixir Vacation Homes' services — luxury apartments, luxury villas, residential properties and hotel hospitality across Dubai.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        image={GALLERY_IMAGES[7].src}
        imageAlt={GALLERY_IMAGES[7].alt}
        label="Our Services"
        title="Spaces Designed Around You."
      />

      <ServicesDetail />
      <Features />

      <section className="bg-obsidian px-6 py-24 text-ivory sm:px-10 sm:py-28">
        <div className="mx-auto flex max-w-[1500px] flex-col items-start gap-8 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            theme="dark"
            label="Begin Your Stay"
            title="Ready to Experience Elixir?"
            className="max-w-xl"
          />
          <FadeIn delay={0.2}>
            <CTAButton href="/contact" variant="ghost-light">
              Speak With Our Team
            </CTAButton>
          </FadeIn>
        </div>
      </section>
    </>
  );
}

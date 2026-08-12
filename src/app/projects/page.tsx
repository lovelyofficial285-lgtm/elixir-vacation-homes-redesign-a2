import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import PropertyGallery from "@/components/PropertyGallery";
import SectionHeading from "@/components/SectionHeading";
import FadeIn from "@/components/FadeIn";
import CTAButton from "@/components/CTAButton";
import { GALLERY_IMAGES } from "@/lib/data";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Browse the Elixir Vacation Homes portfolio — a curated collection of luxury apartments, villas, residences and hotel spaces in Dubai.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        image={GALLERY_IMAGES[3].src}
        imageAlt={GALLERY_IMAGES[3].alt}
        label="Portfolio"
        title="A Collection of Extraordinary Spaces"
        subtitle="Explore the Elixir portfolio."
      />

      <PropertyGallery />

      <section className="bg-ivory px-6 pb-24 sm:px-10 sm:pb-32">
        <div className="mx-auto flex max-w-[1500px] flex-col items-start gap-8 border-t border-obsidian/10 pt-16 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            label="Ready When You Are"
            title="Begin Your Elixir Experience"
            className="max-w-xl"
          />
          <FadeIn delay={0.2}>
            <CTAButton href="/contact" variant="primary">
              Contact Elixir
            </CTAButton>
          </FadeIn>
        </div>
      </section>
    </>
  );
}

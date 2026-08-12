import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import MissionSection from "@/components/MissionSection";
import PillarsSection from "@/components/PillarsSection";
import VisionSection from "@/components/VisionSection";
import FounderSection from "@/components/FounderSection";
import BrandIntro from "@/components/BrandIntro";
import SectionHeading from "@/components/SectionHeading";
import FadeIn from "@/components/FadeIn";
import { GALLERY_IMAGES } from "@/lib/data";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Elixir Vacation Homes — 15+ years redefining luxury hospitality with handpicked vacation homes across Dubai.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        image={GALLERY_IMAGES[8].src}
        imageAlt={GALLERY_IMAGES[8].alt}
        label="About Elixir"
        title="Hospitality, Elevated."
      />

      <section className="bg-ivory px-6 py-24 sm:px-10 sm:py-32">
        <div className="mx-auto max-w-[1500px]">
          <SectionHeading label="Our Commitment" title="Every Detail, Considered." className="mb-10" />
          <FadeIn delay={0.15} className="max-w-2xl">
            <p className="text-[15px] leading-relaxed text-stone sm:text-base">
              At the heart of our commitment is a passion for hospitality and a dedication to exceeding your
              expectations. We handpick each property, ensuring it not only meets our high standards for comfort
              and luxury but also captures the essence of its unique surroundings.
            </p>
          </FadeIn>
        </div>
      </section>

      <BrandIntro />
      <MissionSection />
      <PillarsSection />
      <VisionSection />
      <FounderSection />
    </>
  );
}

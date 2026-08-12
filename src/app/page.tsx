import type { Metadata } from "next";
import Hero from "@/components/Hero";
import BrandIntro from "@/components/BrandIntro";
import ServiceExperience from "@/components/ServiceExperience";
import AboutSplit from "@/components/AboutSplit";
import Features from "@/components/Features";
import ProjectsPreview from "@/components/ProjectsPreview";
import FounderSection from "@/components/FounderSection";

export const metadata: Metadata = {
  title: "Elixir Vacation Homes | Luxury Vacation Homes in Dubai",
  description:
    "Discover exceptional luxury vacation homes, apartments, villas and hospitality experiences in Dubai with Elixir Vacation Homes.",
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <BrandIntro />
      <ServiceExperience />
      <AboutSplit />
      <Features />
      <ProjectsPreview />
      <FounderSection />
    </>
  );
}

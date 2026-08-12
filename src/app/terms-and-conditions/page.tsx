import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import FadeIn from "@/components/FadeIn";
import { BRAND, GALLERY_IMAGES } from "@/lib/data";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "Read the Elixir Vacation Homes terms and conditions.",
  alternates: { canonical: "/terms-and-conditions" },
};

export default function TermsPage() {
  return (
    <>
      <PageHero
        image={GALLERY_IMAGES[1].src}
        imageAlt={GALLERY_IMAGES[1].alt}
        label="Legal"
        title="Terms & Conditions"
      />
      <section className="bg-ivory px-6 py-20 sm:px-10 sm:py-28">
        <div className="mx-auto max-w-3xl">
          <FadeIn className="flex flex-col gap-6 text-[15px] leading-relaxed text-stone">
            <p>
              By accessing and using this website, you agree to be bound by these terms and conditions.
              Elixir Vacation Homes provides information about our vacation homes and hospitality services for
              general informational purposes only.
            </p>
            <p>
              All content, imagery and branding on this website are the property of Elixir Vacation Homes and
              may not be reproduced without prior written consent. Property availability, pricing and specific
              inclusions are confirmed directly with our team upon inquiry.
            </p>
            <p>
              We make every effort to ensure the information presented on this website is accurate, but we do
              not guarantee that all details are free of error at all times.
            </p>
            <p>
              For questions about these terms, please contact us at{" "}
              <a href={`mailto:${BRAND.email}`} className="text-obsidian underline underline-offset-4">
                {BRAND.email}
              </a>
              .
            </p>
          </FadeIn>
        </div>
      </section>
    </>
  );
}

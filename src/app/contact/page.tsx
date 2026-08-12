import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import ContactForm from "@/components/ContactForm";
import MapSection from "@/components/MapSection";
import FadeIn from "@/components/FadeIn";
import { BRAND, GALLERY_IMAGES } from "@/lib/data";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with Elixir Vacation Homes to begin planning your luxury Dubai vacation home experience.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        image={GALLERY_IMAGES[11].src}
        imageAlt={GALLERY_IMAGES[11].alt}
        label="Get in Touch"
        title="Let's Create Your Next Extraordinary Stay."
      />

      <section className="bg-ivory px-6 py-24 sm:px-10 sm:py-32">
        <div className="mx-auto grid max-w-[1500px] grid-cols-1 gap-16 md:grid-cols-12">
          <div className="md:col-span-4">
            <span className="mb-8 flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.32em] text-stone">
              <span className="h-px w-8 bg-champagne" aria-hidden />
              Contact Information
            </span>

            <FadeIn>
              <div className="flex flex-col gap-10">
                <div>
                  <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-champagne-dark">Email</p>
                  <a
                    href={`mailto:${BRAND.email}`}
                    className="font-display mt-2 block text-xl text-obsidian transition-colors hover:text-champagne-dark sm:text-2xl"
                  >
                    {BRAND.email}
                  </a>
                </div>
                <div>
                  <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-champagne-dark">Phone</p>
                  <a
                    href={`tel:${BRAND.phoneHref}`}
                    className="font-display mt-2 block text-xl text-obsidian transition-colors hover:text-champagne-dark sm:text-2xl"
                  >
                    {BRAND.phone}
                  </a>
                </div>
                <div>
                  <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-champagne-dark">Location</p>
                  <p className="mt-2 max-w-xs text-[15px] leading-relaxed text-stone">
                    {BRAND.address.map((line) => (
                      <span key={line} className="block">
                        {line}
                      </span>
                    ))}
                  </p>
                </div>
              </div>
            </FadeIn>
          </div>

          <div className="md:col-span-8">
            <FadeIn delay={0.1}>
              <ContactForm />
            </FadeIn>
          </div>
        </div>
      </section>

      <MapSection />
    </>
  );
}

import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import FadeIn from "@/components/FadeIn";
import { BRAND, GALLERY_IMAGES } from "@/lib/data";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Read the Elixir Vacation Homes privacy policy.",
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHero
        image={GALLERY_IMAGES[0].src}
        imageAlt={GALLERY_IMAGES[0].alt}
        label="Legal"
        title="Privacy Policy"
      />
      <section className="bg-ivory px-6 py-20 sm:px-10 sm:py-28">
        <div className="mx-auto max-w-3xl">
          <FadeIn className="flex flex-col gap-6 text-[15px] leading-relaxed text-stone">
            <p>
              Elixir Vacation Homes (&ldquo;Elixir&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;) respects your
              privacy. This policy outlines how we collect, use and protect the personal information you share
              with us when you enquire about our vacation homes and hospitality services.
            </p>
            <p>
              Information submitted through our contact form — including your name, email, phone number and
              message — is used solely to respond to your inquiry and to provide information about our
              properties and services. We do not sell or share your personal information with third parties for
              marketing purposes.
            </p>
            <p>
              We retain inquiry information only for as long as necessary to fulfil the purpose for which it was
              collected. You may contact us at any time at{" "}
              <a href={`mailto:${BRAND.email}`} className="text-obsidian underline underline-offset-4">
                {BRAND.email}
              </a>{" "}
              to request access to, or deletion of, your information.
            </p>
            <p>For any questions regarding this policy, please reach us via the contact details above.</p>
          </FadeIn>
        </div>
      </section>
    </>
  );
}

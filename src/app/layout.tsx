import type { Metadata } from "next";
import type { ReactNode } from "react";
import { fraunces, manrope } from "@/lib/fonts";
import { BRAND } from "@/lib/data";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CustomCursor from "@/components/CustomCursor";
import ScrollProgress from "@/components/ScrollProgress";
import Loader from "@/components/Loader";
import "./globals.css";

const siteUrl = "https://www.elixirvacationhomes.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Elixir Vacation Homes | Luxury Vacation Homes in Dubai",
    template: "%s | Elixir Vacation Homes",
  },
  description:
    "Discover exceptional luxury vacation homes, apartments, villas and hospitality experiences in Dubai with Elixir Vacation Homes.",
  keywords: [
    "Elixir Vacation Homes",
    "luxury vacation homes Dubai",
    "Dubai villas",
    "Dubai luxury apartments",
    "Dubai holiday homes",
    "Dubai hospitality",
  ],
  authors: [{ name: "Elixir Vacation Homes" }],
  alternates: { canonical: "/" },
  openGraph: {
    title: "Elixir Vacation Homes | Luxury Vacation Homes in Dubai",
    description:
      "Explore our handpicked selection of exquisite vacation homes nestled amidst the pulsating heart and captivating landscapes of Dubai.",
    url: siteUrl,
    siteName: "Elixir Vacation Homes",
    images: ["/images/projects/34ce34acee.jpeg"],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Elixir Vacation Homes | Luxury Vacation Homes in Dubai",
    description: "Your Gateway to Dubai's Finest Vacation Homes.",
    images: ["/images/projects/34ce34acee.jpeg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LodgingBusiness",
  name: BRAND.fullName,
  image: `${siteUrl}/images/projects/34ce34acee.jpeg`,
  email: BRAND.email,
  telephone: BRAND.phone,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Level 12, Rolex Tower, Sheikh Zayed Road",
    addressLocality: "Dubai",
    addressCountry: "AE",
  },
  url: siteUrl,
  description:
    "Premium vacation homes, luxury apartments, villas, residential properties and hospitality experiences in Dubai.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${fraunces.variable} ${manrope.variable}`}>
      <body className="bg-ivory font-sans text-obsidian antialiased">
        <script
          type="application/ld+json"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Loader />
        <ScrollProgress />
        <CustomCursor />
        <a
          href="#main-content"
          className="fixed left-4 top-4 z-[100] -translate-y-24 bg-champagne px-4 py-2 text-sm font-medium text-obsidian transition-transform focus:translate-y-0"
        >
          Skip to content
        </a>
        <Navbar />
        <main id="main-content">{children}</main>
        <Footer />
      </body>
    </html>
  );
}

import Link from "next/link";
import { BRAND, NAV_LINKS } from "@/lib/data";
import FadeIn from "./FadeIn";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="grain relative bg-obsidian px-6 pb-8 pt-20 text-ivory sm:px-10 sm:pt-28">
      <div className="mx-auto max-w-[1500px]">
        <div className="grid grid-cols-1 gap-14 border-b border-ivory/10 pb-16 md:grid-cols-12">
          <FadeIn className="md:col-span-5">
            <span className="font-display block text-5xl tracking-[0.08em] sm:text-6xl">ELIXIR</span>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-stone-light">{BRAND.tagline}</p>
          </FadeIn>

          <FadeIn delay={0.1} className="md:col-span-3">
            <span className="text-[11px] font-medium uppercase tracking-[0.28em] text-champagne">Navigate</span>
            <ul className="mt-6 flex flex-col gap-3 text-sm text-stone-light">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="transition-colors hover:text-ivory">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </FadeIn>

          <FadeIn delay={0.2} className="md:col-span-4">
            <span className="text-[11px] font-medium uppercase tracking-[0.28em] text-champagne">Contact</span>
            <ul className="mt-6 flex flex-col gap-3 text-sm text-stone-light">
              <li>
                <a href={`mailto:${BRAND.email}`} className="transition-colors hover:text-ivory">
                  {BRAND.email}
                </a>
              </li>
              <li>
                <a href={`tel:${BRAND.phoneHref}`} className="transition-colors hover:text-ivory">
                  {BRAND.phone}
                </a>
              </li>
              <li className="leading-relaxed">
                {BRAND.address.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </li>
            </ul>
          </FadeIn>
        </div>

        <div className="flex flex-col-reverse items-center justify-between gap-6 pt-8 text-xs text-stone-light md:flex-row">
          <p>© {year} Elixir Vacation Homes. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link href="/privacy-policy" className="transition-colors hover:text-ivory">
              Privacy Policy
            </Link>
            <Link href="/terms-and-conditions" className="transition-colors hover:text-ivory">
              Terms &amp; Conditions
            </Link>
          </div>
          <p className="font-display tracking-[0.15em] text-champagne">15+ YEARS OF EXPERIENCE</p>
        </div>
      </div>
    </footer>
  );
}

"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import MobileMenu from "./MobileMenu";

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 60);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  const solid = scrolled || menuOpen;

  const links = [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about" },
    { label: "Services", href: "/services" },
    { label: "Projects", href: "/projects" },
  ];

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-[80] transition-all duration-500 ${
          solid
            ? "bg-ivory/90 py-4 shadow-[0_1px_0_rgba(21,19,15,0.08)] backdrop-blur-md"
            : "bg-transparent py-6 sm:py-8"
        }`}
      >
        <div className="mx-auto flex max-w-[1500px] items-center justify-between px-6 sm:px-10">
          <Link
            href="/"
            className={`font-display text-xl tracking-[0.3em] transition-colors duration-500 sm:text-2xl ${
              solid ? "text-obsidian" : "text-ivory"
            }`}
          >
            ELIXIR
          </Link>

          <nav
            className={`hidden items-center gap-10 text-[12px] font-medium uppercase tracking-[0.16em] transition-colors duration-500 md:flex ${
              solid ? "text-obsidian/80" : "text-ivory/90"
            }`}
          >
            {links.map((link) => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`group relative py-1 transition-colors duration-300 hover:${
                    solid ? "text-obsidian" : "text-ivory"
                  } ${active ? (solid ? "text-obsidian" : "text-ivory") : ""}`}
                >
                  {link.label}
                  <span
                    className={`absolute -bottom-0.5 left-0 h-px bg-champagne transition-all duration-300 ${
                      active ? "w-full" : "w-0 group-hover:w-full"
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/projects"
              className={`hidden items-center gap-2 border px-5 py-2.5 text-[11px] font-medium uppercase tracking-[0.16em] transition-colors duration-300 lg:inline-flex ${
                solid
                  ? "border-obsidian text-obsidian hover:bg-obsidian hover:text-ivory"
                  : "border-ivory/60 text-ivory hover:bg-ivory hover:text-obsidian"
              }`}
            >
              Explore Properties
            </Link>
            <Link
              href="/contact"
              className={`hidden items-center gap-2 px-2 py-2.5 text-[11px] font-medium uppercase tracking-[0.16em] transition-colors duration-300 sm:inline-flex ${
                solid ? "text-obsidian" : "text-ivory"
              }`}
            >
              Contact Us
            </Link>

            <button
              onClick={() => setMenuOpen((v) => !v)}
              aria-label="Open menu"
              aria-expanded={menuOpen}
              className={`flex h-10 w-10 flex-col items-center justify-center gap-[5px] md:hidden ${
                solid ? "text-obsidian" : "text-ivory"
              }`}
            >
              <span className="block h-px w-5 bg-current" />
              <span className="block h-px w-5 bg-current" />
            </button>
          </div>
        </div>
      </header>

      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}

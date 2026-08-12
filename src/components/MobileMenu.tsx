"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect } from "react";
import { NAV_LINKS, BRAND } from "@/lib/data";
import { EASE_LUXURY } from "@/lib/motion";

type MobileMenuProps = {
  open: boolean;
  onClose: () => void;
};

export default function MobileMenu({ open, onClose }: MobileMenuProps) {
  const pathname = usePathname();

  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ clipPath: "inset(0% 0% 100% 0%)" }}
          animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
          exit={{ clipPath: "inset(0% 0% 100% 0%)" }}
          transition={{ duration: 0.65, ease: EASE_LUXURY }}
          className="fixed inset-0 z-[90] flex flex-col bg-obsidian text-ivory md:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          <div className="flex items-center justify-between px-6 pt-6">
            <span className="font-display text-xl tracking-[0.25em]">ELIXIR</span>
            <button
              onClick={onClose}
              aria-label="Close menu"
              className="flex h-11 w-11 items-center justify-center border border-ivory/25 text-ivory transition hover:border-champagne hover:text-champagne"
            >
              <span className="relative block h-4 w-4">
                <span className="absolute left-1/2 top-1/2 h-px w-4 -translate-x-1/2 -translate-y-1/2 rotate-45 bg-current" />
                <span className="absolute left-1/2 top-1/2 h-px w-4 -translate-x-1/2 -translate-y-1/2 -rotate-45 bg-current" />
              </span>
            </button>
          </div>

          <nav className="flex flex-1 flex-col justify-center gap-2 px-8">
            {NAV_LINKS.map((link, i) => {
              const active = pathname === link.href;
              return (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.15 + i * 0.07, ease: EASE_LUXURY }}
                  className="overflow-hidden border-b border-ivory/10 py-3"
                >
                  <Link
                    href={link.href}
                    onClick={onClose}
                    className={`font-display block text-[13vw] leading-none transition-colors sm:text-5xl ${
                      active ? "text-champagne" : "text-ivory"
                    }`}
                  >
                    {link.label.toUpperCase()}
                  </Link>
                </motion.div>
              );
            })}
          </nav>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.55, ease: EASE_LUXURY }}
            className="flex flex-col gap-4 border-t border-ivory/10 px-8 py-8 text-sm"
          >
            <Link
              href="/contact"
              onClick={onClose}
              className="inline-flex w-fit items-center gap-2 border border-champagne px-6 py-3.5 text-[12px] font-medium uppercase tracking-[0.2em] text-champagne transition hover:bg-champagne hover:text-obsidian"
            >
              Contact Us →
            </Link>
            <a href={`mailto:${BRAND.email}`} className="text-stone-light">
              {BRAND.email}
            </a>
            <a href={`tel:${BRAND.phoneHref}`} className="text-stone-light">
              {BRAND.phone}
            </a>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

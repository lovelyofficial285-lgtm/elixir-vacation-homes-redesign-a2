"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { EASE_LUXURY } from "@/lib/motion";
import RevealText from "./RevealText";

type PageHeroProps = {
  image: string;
  label: string;
  title: string;
  subtitle?: string;
  imageAlt: string;
};

export default function PageHero({ image, label, title, subtitle, imageAlt }: PageHeroProps) {
  return (
    <section className="relative flex h-[78vh] min-h-[520px] w-full items-end overflow-hidden bg-obsidian text-ivory">
      <motion.div
        initial={{ scale: 1.15 }}
        animate={{ scale: 1 }}
        transition={{ duration: 2.2, ease: EASE_LUXURY }}
        className="absolute inset-0"
      >
        <Image src={image} alt={imageAlt} fill priority sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/30 to-obsidian/50" />
      </motion.div>

      <div className="relative z-10 mx-auto flex w-full max-w-[1500px] flex-col gap-6 px-6 pb-16 sm:px-10 sm:pb-24">
        <motion.span
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6, ease: EASE_LUXURY }}
          className="flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.4em] text-champagne"
        >
          <span className="h-px w-10 bg-champagne" aria-hidden />
          {label}
        </motion.span>
        <h1 className="font-display max-w-3xl text-[clamp(2.4rem,6.5vw,5rem)] font-normal leading-[1.02]">
          <RevealText delay={0.75}>{title}</RevealText>
        </h1>
        {subtitle && (
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 1.05, ease: EASE_LUXURY }}
            className="max-w-lg text-sm leading-relaxed text-ivory/75 sm:text-base"
          >
            {subtitle}
          </motion.p>
        )}
      </div>
    </section>
  );
}

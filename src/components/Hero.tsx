"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { EASE_LUXURY } from "@/lib/motion";
import CTAButton from "./CTAButton";
import RevealText from "./RevealText";

export default function Hero() {
  return (
    <section className="relative flex h-[100svh] min-h-[640px] w-full items-end overflow-hidden bg-obsidian text-ivory">
      <motion.div
        initial={{ scale: 1.18 }}
        animate={{ scale: 1 }}
        transition={{ duration: 2.4, ease: EASE_LUXURY }}
        className="absolute inset-0"
      >
        <Image
          src="/images/projects/34ce34acee.jpeg"
          alt="Luxury Elixir vacation home overlooking the Dubai skyline"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/25 to-obsidian/45" />
        <div className="absolute inset-0 bg-gradient-to-b from-obsidian/50 via-transparent to-transparent" />
      </motion.div>

      <div className="relative z-10 mx-auto flex w-full max-w-[1500px] flex-col gap-8 px-6 pb-16 sm:px-10 sm:pb-24 md:pb-28">
        <motion.span
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.3, ease: EASE_LUXURY }}
          className="flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.4em] text-champagne"
        >
          <span className="h-px w-10 bg-champagne" aria-hidden />
          Elixir Vacation Homes
        </motion.span>

        <h1 className="font-display max-w-4xl text-[clamp(2.6rem,8vw,6.4rem)] font-normal leading-[0.98]">
          <RevealText delay={1.5}>Your Dream</RevealText>
          <RevealText delay={1.65}>Vacation Awaits</RevealText>
        </h1>

        <div className="flex max-w-xl flex-col gap-5">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 1.9, ease: EASE_LUXURY }}
            className="text-[15px] font-medium uppercase tracking-[0.08em] text-ivory/90 sm:text-base"
          >
            Your Gateway to Dubai&rsquo;s Finest Vacation Homes
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 2.05, ease: EASE_LUXURY }}
            className="text-sm leading-relaxed text-ivory/70 sm:text-[15px]"
          >
            Explore our handpicked selection of exquisite vacation homes nestled amidst the pulsating heart
            and captivating landscapes of Dubai.
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 2.2, ease: EASE_LUXURY }}
          className="flex flex-wrap items-center gap-5 pt-2 sm:gap-8"
        >
          <CTAButton href="/projects" variant="secondary">
            Explore Properties
          </CTAButton>
          <CTAButton href="/about" variant="ghost-light" arrow={false}>
            Discover Elixir
          </CTAButton>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 2.6 }}
        className="absolute bottom-8 right-6 z-10 hidden flex-col items-center gap-3 sm:right-10 sm:flex"
      >
        <span className="text-[10px] font-medium uppercase tracking-[0.3em] text-ivory/70 [writing-mode:vertical-rl]">
          Scroll to Explore
        </span>
        <span className="relative block h-16 w-px overflow-hidden bg-ivory/25">
          <motion.span
            className="absolute inset-x-0 top-0 h-1/2 bg-champagne"
            animate={{ y: ["-100%", "200%"] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
          />
        </span>
      </motion.div>
    </section>
  );
}

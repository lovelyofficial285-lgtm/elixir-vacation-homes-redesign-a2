"use client";

import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FOUNDER } from "@/lib/data";
import { EASE_LUXURY } from "@/lib/motion";
import FadeIn from "./FadeIn";
import RevealText from "./RevealText";

export default function FounderSection() {
  const [expanded, setExpanded] = useState(false);

  return (
    <section className="grain relative overflow-hidden bg-obsidian px-6 py-24 text-ivory sm:px-10 sm:py-32">
      <div className="mx-auto grid max-w-[1500px] grid-cols-1 gap-16 md:grid-cols-12">
        <div className="md:col-span-5">
          <span className="mb-6 flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.32em] text-champagne">
            <span className="h-px w-8 bg-champagne" aria-hidden />
            Leadership
          </span>
          <h2 className="font-display max-w-md text-[clamp(2rem,4.4vw,3.1rem)] leading-[1.12]">
            <RevealText>The Vision</RevealText>
            <RevealText delay={0.1}>Behind Elixir</RevealText>
          </h2>

          <div className="relative mt-10 aspect-[3/4] w-full max-w-sm overflow-hidden bg-obsidian-2">
            <Image src={FOUNDER.image} alt="Interior detail representing the Elixir founder's vision" fill sizes="(min-width: 768px) 30vw, 90vw" className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-obsidian/70 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6">
              <p className="font-display text-2xl">{FOUNDER.name}</p>
              <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-champagne">{FOUNDER.role}</p>
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-center md:col-span-7 md:pl-6">
          <FadeIn>
            <blockquote className="font-display border-l border-champagne pl-6 text-[clamp(1.4rem,2.6vw,2rem)] italic leading-snug text-ivory/95">
              &ldquo;{FOUNDER.quote}&rdquo;
            </blockquote>
          </FadeIn>

          <FadeIn delay={0.15} className="mt-8 max-w-xl">
            <p className="text-[15px] leading-relaxed text-ivory/70">{FOUNDER.intro}</p>
          </FadeIn>

          <AnimatePresence initial={false}>
            {expanded && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.6, ease: EASE_LUXURY }}
                className="max-w-xl overflow-hidden"
              >
                <div className="flex flex-col gap-4 pt-5">
                  {FOUNDER.paragraphs.map((p) => (
                    <p key={p} className="text-[15px] leading-relaxed text-ivory/70">
                      {p}
                    </p>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <button
            onClick={() => setExpanded((v) => !v)}
            className="group mt-8 flex w-fit items-center gap-3 text-[11px] font-medium uppercase tracking-[0.24em] text-champagne"
            aria-expanded={expanded}
          >
            {expanded ? "Read Less" : "Read More"}
            <span
              className={`inline-block h-px w-6 bg-champagne transition-transform duration-500 ${
                expanded ? "-rotate-45" : ""
              }`}
            />
          </button>
        </div>
      </div>
    </section>
  );
}

"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { SERVICES } from "@/lib/data";
import { EASE_LUXURY } from "@/lib/motion";
import SectionHeading from "./SectionHeading";
import FadeIn from "./FadeIn";
import CTAButton from "./CTAButton";

export default function ServiceExperience() {
  const [active, setActive] = useState(0);
  const service = SERVICES[active];

  return (
    <section className="bg-obsidian px-6 py-24 text-ivory sm:px-10 sm:py-32">
      <div className="mx-auto max-w-[1500px]">
        <SectionHeading
          theme="dark"
          label="What We Offer"
          title="Exceptional Spaces. Extraordinary Stays."
          className="mb-16"
        />

        {/* Desktop interactive experience */}
        <div className="hidden gap-16 md:grid md:grid-cols-12">
          <div className="col-span-6 flex flex-col">
            {SERVICES.map((item, i) => (
              <button
                key={item.number}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                onClick={() => setActive(i)}
                className={`group flex items-center gap-6 border-b py-7 text-left transition-colors duration-500 ${
                  active === i ? "border-champagne" : "border-ivory/10"
                }`}
              >
                <span
                  className={`font-display text-lg transition-colors duration-500 ${
                    active === i ? "text-champagne" : "text-ivory/40"
                  }`}
                >
                  {item.number}
                </span>
                <span
                  className={`font-display text-3xl transition-colors duration-500 lg:text-4xl ${
                    active === i ? "text-ivory" : "text-ivory/40"
                  }`}
                >
                  {item.title}
                </span>
              </button>
            ))}

            <div className="mt-10 max-w-md">
              <AnimatePresence mode="wait">
                <motion.p
                  key={service.number}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.5, ease: EASE_LUXURY }}
                  className="text-[15px] leading-relaxed text-ivory/65"
                >
                  {service.description}
                </motion.p>
              </AnimatePresence>
              <div className="mt-8">
                <CTAButton href="/services" variant="ghost-light" arrow={false}>
                  Discover Our Services
                </CTAButton>
              </div>
            </div>
          </div>

          <div className="relative col-span-6 aspect-[4/5] overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={service.number}
                initial={{ opacity: 0, scale: 1.06 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.02 }}
                transition={{ duration: 0.7, ease: EASE_LUXURY }}
                className="absolute inset-0"
              >
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  sizes="(min-width: 768px) 45vw, 100vw"
                  className="object-cover"
                  data-cursor="view"
                  data-cursor-label="view"
                />
              </motion.div>
            </AnimatePresence>
            <div className="absolute left-6 top-6 font-display text-xl text-ivory drop-shadow-md">
              {service.number} / 04
            </div>
            <div className="absolute inset-x-6 bottom-6 h-px bg-ivory/20">
              <motion.div
                key={service.number}
                className="h-full bg-champagne"
                initial={{ width: 0 }}
                animate={{ width: `${((active + 1) / SERVICES.length) * 100}%` }}
                transition={{ duration: 0.6, ease: EASE_LUXURY }}
              />
            </div>
          </div>
        </div>

        {/* Mobile vertical cinematic story */}
        <div className="flex flex-col gap-14 md:hidden">
          {SERVICES.map((item) => (
            <FadeIn key={item.number}>
              <div className="relative mb-5 aspect-[4/5] w-full overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="100vw"
                  className="object-cover"
                />
                <span className="absolute left-4 top-4 font-display text-lg text-ivory">{item.number} / 04</span>
              </div>
              <h3 className="font-display text-2xl text-ivory">{item.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-ivory/65">{item.description}</p>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

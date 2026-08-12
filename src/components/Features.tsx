import type { ReactNode } from "react";
import { FEATURES } from "@/lib/data";
import SectionHeading from "./SectionHeading";
import FadeIn from "./FadeIn";

const ICONS: Record<string, ReactNode> = {
  "01": (
    <svg viewBox="0 0 40 40" fill="none" className="h-8 w-8" aria-hidden>
      <path d="M6 30V13l14-7 14 7v17" stroke="currentColor" strokeWidth="1.1" />
      <path d="M14 30V20h12v10" stroke="currentColor" strokeWidth="1.1" />
      <path d="M6 20h28" stroke="currentColor" strokeWidth="1.1" />
    </svg>
  ),
  "02": (
    <svg viewBox="0 0 40 40" fill="none" className="h-8 w-8" aria-hidden>
      <circle cx="20" cy="20" r="14" stroke="currentColor" strokeWidth="1.1" />
      <path d="M20 12v8l6 4" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" />
    </svg>
  ),
  "03": (
    <svg viewBox="0 0 40 40" fill="none" className="h-8 w-8" aria-hidden>
      <path d="M20 6l12 5v9c0 8-5 13-12 14-7-1-12-6-12-14v-9z" stroke="currentColor" strokeWidth="1.1" />
      <path d="M15 20l4 4 7-8" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  "04": (
    <svg viewBox="0 0 40 40" fill="none" className="h-8 w-8" aria-hidden>
      <path d="M8 24c0-8 5-14 12-14s12 6 12 14" stroke="currentColor" strokeWidth="1.1" />
      <path d="M6 24h28v2a3 3 0 01-3 3H9a3 3 0 01-3-3v-2z" stroke="currentColor" strokeWidth="1.1" />
      <path d="M20 8v2" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" />
    </svg>
  ),
};

export default function Features() {
  return (
    <section className="bg-ivory px-6 py-24 sm:px-10 sm:py-32">
      <div className="mx-auto max-w-[1500px]">
        <SectionHeading
          label="Around the Clock"
          title="Everything Considered."
          subtitle="Thoughtful service, available around the clock."
          className="mb-16"
        />

        <div className="flex flex-col border-t border-obsidian/10">
          {FEATURES.map((feature) => (
            <FadeIn key={feature.number}>
              <div className="grid grid-cols-1 items-center gap-6 border-b border-obsidian/10 py-10 sm:grid-cols-12 sm:gap-8">
                <div className="flex items-center gap-6 sm:col-span-5">
                  <span className="text-champagne">{ICONS[feature.number]}</span>
                  <div>
                    <span className="text-[11px] font-medium uppercase tracking-[0.28em] text-stone">
                      {feature.number}
                    </span>
                    <h3 className="font-display mt-1 text-2xl text-obsidian sm:text-[1.7rem]">{feature.title}</h3>
                  </div>
                </div>
                <p className="text-[15px] leading-relaxed text-stone sm:col-span-7">{feature.description}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { GALLERY_IMAGES, type GalleryImage } from "@/lib/data";
import FadeIn from "./FadeIn";
import Lightbox from "./Lightbox";

const FILTERS = ["All", "Apartments", "Villas", "Residential", "Hotel"] as const;

const SPANS = [
  "sm:col-span-4 sm:aspect-[4/3]",
  "sm:col-span-2 sm:aspect-[3/4]",
  "sm:col-span-2 sm:aspect-[3/4]",
  "sm:col-span-3 sm:aspect-[4/5]",
  "sm:col-span-3 sm:aspect-[4/5]",
  "sm:col-span-6 sm:aspect-[16/8]",
];

export default function PropertyGallery() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const filtered = useMemo<GalleryImage[]>(() => {
    if (filter === "All") return GALLERY_IMAGES;
    return GALLERY_IMAGES.filter((img) => img.category === filter);
  }, [filter]);

  return (
    <section className="bg-ivory px-6 py-20 sm:px-10 sm:py-28">
      <div className="mx-auto max-w-[1500px]">
        <div className="mb-14 flex flex-wrap gap-x-8 gap-y-4 border-b border-obsidian/10 pb-8">
          {FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`text-[12px] font-medium uppercase tracking-[0.22em] transition-colors duration-300 ${
                filter === f ? "text-obsidian" : "text-stone hover:text-obsidian"
              }`}
              aria-pressed={filter === f}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-6 sm:gap-5">
          {filtered.map((image, i) => {
            const realIndex = GALLERY_IMAGES.indexOf(image);
            return (
              <FadeIn key={image.src + image.caption} delay={(i % 6) * 0.05} className={SPANS[i % SPANS.length]}>
                <button
                  onClick={() => setActiveIndex(realIndex)}
                  className="group relative block aspect-[4/3] w-full overflow-hidden sm:aspect-auto sm:h-full"
                  aria-label={`Open ${image.caption} in viewer`}
                  data-cursor="explore"
                  data-cursor-label="explore"
                >
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    sizes="(min-width: 640px) 45vw, 100vw"
                    className="object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-obsidian/55 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                  <span className="absolute bottom-4 left-4 text-[11px] font-medium uppercase tracking-[0.24em] text-ivory opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                    {image.caption}
                  </span>
                </button>
              </FadeIn>
            );
          })}
        </div>
      </div>

      <Lightbox
        images={GALLERY_IMAGES}
        index={activeIndex}
        onClose={() => setActiveIndex(null)}
        onNavigate={setActiveIndex}
      />
    </section>
  );
}

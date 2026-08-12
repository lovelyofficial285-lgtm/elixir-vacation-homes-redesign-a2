"use client";

import Image from "next/image";
import { AnimatePresence, motion, type PanInfo } from "framer-motion";
import { useCallback, useEffect } from "react";
import type { GalleryImage } from "@/lib/data";
import { EASE_LUXURY } from "@/lib/motion";

type LightboxProps = {
  images: GalleryImage[];
  index: number | null;
  onClose: () => void;
  onNavigate: (index: number) => void;
};

export default function Lightbox({ images, index, onClose, onNavigate }: LightboxProps) {
  const open = index !== null;
  const total = images.length;

  const goNext = useCallback(() => {
    if (index === null) return;
    onNavigate((index + 1) % total);
  }, [index, onNavigate, total]);

  const goPrev = useCallback(() => {
    if (index === null) return;
    onNavigate((index - 1 + total) % total);
  }, [index, onNavigate, total]);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";

    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") goNext();
      if (e.key === "ArrowLeft") goPrev();
    }
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose, goNext, goPrev]);

  function handleDragEnd(_: unknown, info: PanInfo) {
    if (info.offset.x < -80) goNext();
    else if (info.offset.x > 80) goPrev();
  }

  if (index === null) return null;
  const image = images[index];

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4, ease: EASE_LUXURY }}
          className="fixed inset-0 z-[150] flex flex-col bg-obsidian"
          role="dialog"
          aria-modal="true"
          aria-label={`Image viewer, ${image.caption}`}
        >
          <div className="flex items-center justify-between px-6 py-5 text-ivory sm:px-10">
            <span className="text-[12px] font-medium uppercase tracking-[0.22em] text-stone-light">
              {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
            </span>
            <button
              onClick={onClose}
              aria-label="Close viewer"
              className="flex h-10 w-10 items-center justify-center border border-ivory/25 transition hover:border-champagne hover:text-champagne"
            >
              <span className="relative block h-4 w-4">
                <span className="absolute left-1/2 top-1/2 h-px w-4 -translate-x-1/2 -translate-y-1/2 rotate-45 bg-current" />
                <span className="absolute left-1/2 top-1/2 h-px w-4 -translate-x-1/2 -translate-y-1/2 -rotate-45 bg-current" />
              </span>
            </button>
          </div>

          <div className="relative flex flex-1 items-center justify-center overflow-hidden px-4 pb-6 sm:px-16">
            <button
              onClick={goPrev}
              aria-label="Previous image"
              className="absolute left-2 top-1/2 z-10 hidden h-12 w-12 -translate-y-1/2 items-center justify-center border border-ivory/20 text-ivory transition hover:border-champagne hover:text-champagne sm:flex"
            >
              ←
            </button>

            <AnimatePresence mode="wait">
              <motion.div
                key={image.src}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.6}
                onDragEnd={handleDragEnd}
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.45, ease: EASE_LUXURY }}
                className="relative h-full max-h-[75vh] w-full max-w-4xl cursor-grab active:cursor-grabbing"
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="90vw"
                  className="object-contain"
                  draggable={false}
                />
              </motion.div>
            </AnimatePresence>

            <button
              onClick={goNext}
              aria-label="Next image"
              className="absolute right-2 top-1/2 z-10 hidden h-12 w-12 -translate-y-1/2 items-center justify-center border border-ivory/20 text-ivory transition hover:border-champagne hover:text-champagne sm:flex"
            >
              →
            </button>
          </div>

          <div className="flex items-center justify-between px-6 pb-6 text-ivory sm:px-10">
            <p className="text-[13px] uppercase tracking-[0.2em] text-stone-light">{image.caption}</p>
            <div className="flex gap-4 sm:hidden">
              <button onClick={goPrev} aria-label="Previous image" className="text-champagne">
                ←
              </button>
              <button onClick={goNext} aria-label="Next image" className="text-champagne">
                →
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

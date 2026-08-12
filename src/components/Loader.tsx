"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { EASE_LUXURY } from "@/lib/motion";

export default function Loader() {
  const [show, setShow] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const alreadySeen = sessionStorage.getItem("elixir-loaded");
    if (alreadySeen) {
      setDone(true);
      return;
    }
    setShow(true);
    const timer = setTimeout(() => {
      setDone(true);
      sessionStorage.setItem("elixir-loaded", "1");
    }, 1900);
    return () => clearTimeout(timer);
  }, []);

  if (!show) return null;

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-obsidian"
          exit={{ y: "-100%" }}
          transition={{ duration: 0.9, ease: EASE_LUXURY }}
        >
          <div className="flex flex-col items-center gap-3">
            <motion.span
              initial={{ opacity: 0, letterSpacing: "0.1em" }}
              animate={{ opacity: 1, letterSpacing: "0.35em" }}
              transition={{ duration: 1, ease: EASE_LUXURY }}
              className="font-display text-3xl text-ivory sm:text-4xl"
            >
              ELIXIR
            </motion.span>
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="text-[11px] font-medium uppercase tracking-[0.5em] text-champagne"
            >
              Vacation Homes
            </motion.span>
          </div>
          <div className="absolute bottom-16 h-px w-40 overflow-hidden bg-ivory/10">
            <motion.div
              className="h-full bg-champagne"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              style={{ transformOrigin: "left" }}
              transition={{ duration: 1.6, ease: EASE_LUXURY }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

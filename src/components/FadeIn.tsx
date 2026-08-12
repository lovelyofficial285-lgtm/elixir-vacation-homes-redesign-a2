"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { EASE_LUXURY } from "@/lib/motion";

type FadeInProps = {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  duration?: number;
  once?: boolean;
};

export default function FadeIn({
  children,
  delay = 0,
  y = 28,
  className,
  duration = 0.9,
  once = true,
}: FadeInProps) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, amount: 0.25 }}
      transition={{ duration, delay, ease: EASE_LUXURY }}
    >
      {children}
    </motion.div>
  );
}

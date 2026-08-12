"use client";

import { motion } from "framer-motion";
import type { ElementType, ReactNode } from "react";
import { EASE_LUXURY } from "@/lib/motion";

type RevealTextProps = {
  children: ReactNode;
  as?: ElementType;
  delay?: number;
  className?: string;
  once?: boolean;
};

/** Masked line reveal — used for editorial headline treatments. */
export default function RevealText({
  children,
  as: Tag = "div",
  delay = 0,
  className,
  once = true,
}: RevealTextProps) {
  return (
    <Tag className={className} style={{ overflow: "hidden", display: "block" }}>
      <motion.span
        initial={{ y: "115%" }}
        whileInView={{ y: "0%" }}
        viewport={{ once, amount: 0.4 }}
        transition={{ duration: 1, delay, ease: EASE_LUXURY }}
        style={{ display: "block", willChange: "transform" }}
      >
        {children}
      </motion.span>
    </Tag>
  );
}

"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { EASE_LUXURY } from "@/lib/motion";

export default function Template({ children }: { children: ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: EASE_LUXURY }}
    >
      {children}
    </motion.div>
  );
}

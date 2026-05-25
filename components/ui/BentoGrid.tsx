"use client";

import { motion } from "framer-motion";
import { staggerContainerVariants } from "@/lib/animations";

export function BentoGrid({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      variants={staggerContainerVariants}
      initial="hidden"
      animate="visible"
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 auto-rows-min"
    >
      {children}
    </motion.div>
  );
}

"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

export function Section({ children }: { children: ReactNode }) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="py-24"
    >
      {children}
    </motion.section>
  );
}

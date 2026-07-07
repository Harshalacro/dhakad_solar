"use client";

import { motion } from "framer-motion";
import { SunArc } from "@/components/motifs/SunArc";
import { SunMark } from "@/components/motifs/SunMark";

export function HeroVisual() {
  const panels = Array.from({ length: 12 });

  return (
    <div className="relative mx-auto aspect-[4/5] w-full max-w-md overflow-hidden rounded-[2rem] bg-gradient-to-b from-navy-800 to-navy-900 shadow-2xl shadow-navy-900/30">
      {/* glow */}
      <motion.div
        animate={{ opacity: [0.5, 0.85, 0.5], scale: [1, 1.08, 1] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-6 left-1/2 h-40 w-40 -translate-x-1/2 rounded-full bg-sun-400/40 blur-3xl"
      />

      {/* sunrise arc */}
      <SunArc className="absolute top-8 left-1/2 h-32 w-[22rem] -translate-x-1/2 text-sun-400" />

      {/* tilted solar panel array */}
      <div
        className="absolute inset-x-6 bottom-10 grid grid-cols-4 gap-1.5"
        style={{ transform: "perspective(500px) rotateX(52deg)" }}
      >
        {panels.map((_, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0.3 }}
            animate={{ opacity: [0.3, 0.9, 0.3] }}
            transition={{
              duration: 2.6,
              repeat: Infinity,
              ease: "easeInOut",
              delay: (i % 4) * 0.2 + Math.floor(i / 4) * 0.15,
            }}
            className="aspect-square rounded-[3px] border border-sun-300/40 bg-gradient-to-br from-navy-600 to-navy-500"
          />
        ))}
      </div>

      {/* floating stat chip */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 0.6 }}
        className="absolute bottom-4 left-4 flex items-center gap-3 rounded-2xl bg-cream/95 px-4 py-3 shadow-lg backdrop-blur"
      >
        <SunMark className="h-8 w-8 shrink-0 text-sun-500" />
        <div>
          <p className="text-sm font-bold text-navy-900">Up to 90%</p>
          <p className="text-xs text-navy-600">lower electricity bills</p>
        </div>
      </motion.div>
    </div>
  );
}

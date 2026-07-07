"use client";

import { animate, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";

/** Animates a stat like "1,800+" or "25 Yr" by counting up its numeric portion when scrolled into view. */
export function AnimatedCounter({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });

  const match = value.match(/[\d,]+(\.\d+)?/);
  const numeric = match ? parseFloat(match[0].replace(/,/g, "")) : 0;
  const prefix = match ? value.slice(0, match.index) : value;
  const suffix = match ? value.slice((match.index ?? 0) + match[0].length) : "";
  const hasComma = match ? match[0].includes(",") : false;

  const [display, setDisplay] = useState(`${prefix}0${suffix}`);

  useEffect(() => {
    if (!inView || !match) return;
    const controls = animate(0, numeric, {
      duration: 1.6,
      ease: "easeOut",
      onUpdate(latest) {
        const rounded = Math.round(latest);
        setDisplay(`${prefix}${hasComma ? rounded.toLocaleString("en-IN") : rounded}${suffix}`);
      },
    });
    return () => controls.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView]);

  return <span ref={ref}>{display}</span>;
}

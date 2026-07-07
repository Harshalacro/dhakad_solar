"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { SunMark } from "@/components/motifs/SunMark";
import { siteConfig } from "@/lib/config";

const SEEN_KEY = "dhakad-intro-seen";
const AUTO_DISMISS_MS = 3800;

export function IntroSplash() {
  const [visible, setVisible] = useState<boolean | null>(null);

  // sessionStorage isn't available during SSR, so whether to show the intro
  // can only be resolved client-side after mount — not derivable during render.
  /* eslint-disable react-hooks/set-state-in-effect */
  useEffect(() => {
    if (sessionStorage.getItem(SEEN_KEY)) {
      setVisible(false);
      return;
    }
    sessionStorage.setItem(SEEN_KEY, "1");
    setVisible(true);
    const timer = setTimeout(() => setVisible(false), AUTO_DISMISS_MS);
    return () => clearTimeout(timer);
  }, []);
  /* eslint-enable react-hooks/set-state-in-effect */

  useEffect(() => {
    document.body.style.overflow = visible ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [visible]);

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          role="button"
          aria-label="Dismiss intro"
          tabIndex={0}
          onClick={() => setVisible(false)}
          onKeyDown={(e) => e.key === "Enter" && setVisible(false)}
          exit={{ opacity: 0, transition: { duration: 0.6, ease: "easeInOut" } }}
          className="fixed inset-0 z-[100] flex cursor-pointer items-center justify-center overflow-hidden bg-navy-900"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.2 }}
            className="absolute h-[36rem] w-[36rem] rounded-full bg-sun-500/25 blur-3xl"
          />
          <div className="absolute inset-0 [background-image:radial-gradient(circle_at_1px_1px,rgba(255,255,255,0.06)_1px,transparent_0)] [background-size:28px_28px]" />

          <div className="relative flex flex-col items-center px-6 text-center">
            <motion.div
              initial={{ scale: 0.3, opacity: 0, rotate: -45 }}
              animate={{ scale: 1, opacity: 1, rotate: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <SunMark className="h-16 w-16 text-sun-400" />
            </motion.div>

            <motion.h1
              initial={{ y: 18, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.35, duration: 0.6, ease: "easeOut" }}
              className="mt-6 text-4xl font-bold tracking-tight text-cream sm:text-6xl"
            >
              {siteConfig.name}
            </motion.h1>

            <motion.p
              initial={{ y: 12, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.55, duration: 0.6, ease: "easeOut" }}
              className="mt-4 text-sm font-semibold tracking-[0.35em] text-sun-400 uppercase"
            >
              {siteConfig.city}, Madhya Pradesh
            </motion.p>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.85, duration: 0.7 }}
              className="mt-7 max-w-md text-balance text-navy-100 sm:text-lg"
            >
              &ldquo;{siteConfig.quote}&rdquo;
            </motion.p>

            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 1.1, duration: AUTO_DISMISS_MS / 1000 - 1.1, ease: "linear" }}
              className="mt-10 h-0.5 w-40 origin-left bg-sun-400/80"
            />

            <motion.button
              type="button"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2, duration: 0.5 }}
              onClick={(e) => {
                e.stopPropagation();
                setVisible(false);
              }}
              className="mt-6 text-xs font-semibold tracking-widest text-navy-300 uppercase hover:text-sun-400"
            >
              Skip Intro →
            </motion.button>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

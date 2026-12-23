"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { siteConfig } from "@/data/site";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

const SESSION_KEY = "nexora_intro_seen_v2";

/**
 * Horizontal dock assembly splash matching teseract.in .tsi__lock:
 * 4-facet solid prism starts centered and glides left as the stacked wordmark reveals,
 * then the veil lifts upward with a soft gradient tail.
 */
export const IntroLoader = () => {
  const prefersReduced = usePrefersReducedMotion();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (prefersReduced) return;
    try {
      if (sessionStorage.getItem(SESSION_KEY)) return;
      sessionStorage.setItem(SESSION_KEY, "1");
    } catch {
      return;
    }

    const showTimer = window.setTimeout(() => setVisible(true), 0);
    const hideTimer = window.setTimeout(() => setVisible(false), 2300);
    return () => {
      window.clearTimeout(showTimer);
      window.clearTimeout(hideTimer);
    };
  }, [prefersReduced]);

  const dismiss = () => setVisible(false);
  const brandLetters = siteConfig.name.toUpperCase().split("");

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="dialog"
          aria-label="Loading portfolio"
          initial={{ y: 0 }}
          exit={{
            y: "-100%",
            transition: { duration: 0.6, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed inset-0 z-[400] bg-black text-[#f4f4f2] flex items-center justify-center overflow-visible select-none"
        >
          {/* 120px soft bottom gradient tail while lifting like a cinema curtain */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-0 right-0 top-full h-[120px] bg-gradient-to-b from-black to-transparent"
          />

          {/* 320px radial silver studio light bloom */}
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0, scale: 1.8 }}
            animate={{ opacity: [0, 1, 0.65], scale: [1.8, 1, 1.15] }}
            transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none absolute left-1/2 top-1/2 -ml-[160px] -mt-[160px] w-[320px] h-[320px] rounded-full bg-[radial-gradient(closest-side,rgba(244,244,242,0.12),rgba(244,244,242,0.035)_50%,transparent)]"
          />

          {/* Horizontal Lockup: prism docks left, stacked wordmark reveals right */}
          <div className="relative flex items-center gap-4 sm:gap-5 px-6">
            <motion.div
              initial={{ x: 96, scale: 1.45, opacity: 0 }}
              animate={{ x: 0, scale: 1, opacity: 1 }}
              transition={{
                opacity: { duration: 0.35, ease: [0.22, 1, 0.36, 1] },
                x: { duration: 0.75, delay: 0.35, ease: [0.22, 1, 0.36, 1] },
                scale: { duration: 0.75, delay: 0.35, ease: [0.22, 1, 0.36, 1] },
              }}
              className="relative w-11 h-11 sm:w-14 sm:h-14 shrink-0"
            >
              <svg
                viewBox="0 0 100 100"
                fill="currentColor"
                aria-hidden="true"
                className="w-full h-full overflow-visible"
              >
                <motion.path
                  d="M50 0.73 L92.11 73.66 L7.89 73.66Z"
                  initial={{ scale: 0.45, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  style={{ transformOrigin: "50px 50px" }}
                  transition={{ duration: 0.44, ease: [0.22, 1, 0.36, 1] }}
                />
                <motion.path
                  d="M6.14 24.03 L47.76 0 L6.14 55.27Z"
                  initial={{ x: -18, y: -14, opacity: 0 }}
                  animate={{ x: 0, y: 0, opacity: 1 }}
                  transition={{ duration: 0.42, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
                />
                <motion.path
                  d="M66.81 8.41 L93.86 24.03 L93.86 72.09Z"
                  initial={{ x: 18, y: -10, opacity: 0 }}
                  animate={{ x: 0, y: 0, opacity: 1 }}
                  transition={{ duration: 0.42, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                />
                <motion.path
                  d="M8.38 75.97 L77.05 84.38 L50 100Z"
                  initial={{ y: 18, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.42, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
                />
              </svg>
            </motion.div>

            <div className="flex flex-col items-start overflow-hidden">
              <div className="flex items-center overflow-hidden">
                {brandLetters.map((ch, idx) => (
                  <motion.span
                    key={`${ch}-${idx}`}
                    initial={{ y: 18, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{
                      duration: 0.38,
                      delay: 0.72 + idx * 0.028,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="text-[19px] sm:text-[26px] font-medium tracking-[0.26em] uppercase leading-none"
                  >
                    {ch === " " ? "\u00A0" : ch}
                  </motion.span>
                ))}
              </div>
              <motion.span
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 0.58, x: 0 }}
                transition={{ duration: 0.48, delay: 1.05, ease: [0.22, 1, 0.36, 1] }}
                className="mt-2 text-[10px] sm:text-[11px] font-normal tracking-[0.32em] uppercase text-[#f4f4f2]"
              >
                Teseract Creative Studios
              </motion.span>
            </div>
          </div>

          {/* Skip cue */}
          <motion.button
            type="button"
            onClick={dismiss}
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.55 }}
            whileHover={{ opacity: 1 }}
            transition={{ delay: 0.35 }}
            className="absolute bottom-8 text-[11px] tracking-[0.2em] uppercase text-[#f4f4f2] hover:text-white transition-colors"
          >
            Skip
          </motion.button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

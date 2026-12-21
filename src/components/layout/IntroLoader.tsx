"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { siteConfig } from "@/data/site";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

const SESSION_KEY = "nexora_intro_seen_v1";

/**
 * 4-piece geometric faceted mark (visually inspired by solid geometric prism marks)
 * assembled during the intro splash and used across header/footer/hero/assistant.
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
    const hideTimer = window.setTimeout(() => setVisible(false), 2150);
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
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } }}
          className="fixed inset-0 z-[400] bg-black text-[#f4f4f2] flex flex-col items-center justify-center overflow-hidden select-none"
        >
          {/* Expanding orbital rings */}
          <motion.div
            aria-hidden="true"
            initial={{ scale: 0.45, opacity: 0 }}
            animate={{ scale: [0.45, 1.35, 1.9], opacity: [0, 0.35, 0] }}
            transition={{ duration: 1.85, ease: [0.22, 1, 0.36, 1], times: [0, 0.45, 1] }}
            className="pointer-events-none absolute w-[260px] h-[260px] rounded-full border border-white/25"
          />
          <motion.div
            aria-hidden="true"
            initial={{ scale: 0.35, opacity: 0 }}
            animate={{ scale: [0.35, 1.15, 1.55], opacity: [0, 0.22, 0] }}
            transition={{ duration: 1.7, delay: 0.16, ease: [0.22, 1, 0.36, 1], times: [0, 0.45, 1] }}
            className="pointer-events-none absolute w-[260px] h-[260px] rounded-full border border-[#fb2629]/40"
          />

          {/* Assembling 4-facet solid geometric prism mark */}
          <div className="relative w-20 h-20 mb-7">
            <svg
              viewBox="0 0 100 100"
              fill="currentColor"
              aria-hidden="true"
              className="w-full h-full overflow-visible"
            >
              {/* Top-left facet */}
              <motion.polygon
                points="50,4 11,26.5 34,50"
                initial={{ x: -24, y: -20, opacity: 0 }}
                animate={{ x: 0, y: 0, opacity: 1 }}
                transition={{ duration: 0.58, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              />
              {/* Top-right facet */}
              <motion.polygon
                points="50,4 89,26.5 66,50"
                initial={{ x: 24, y: -20, opacity: 0 }}
                animate={{ x: 0, y: 0, opacity: 1 }}
                transition={{ duration: 0.58, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
              />
              {/* Center bright triangle core */}
              <motion.polygon
                points="50,18 76,68 24,68"
                initial={{ scale: 0.2, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                style={{ transformOrigin: "50px 50px" }}
                transition={{ duration: 0.62, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
              />
              {/* Bottom facet */}
              <motion.polygon
                points="14,76 86,76 50,96"
                initial={{ y: 26, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.58, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
              />
            </svg>
          </div>

          {/* Staggered letter reveal wordmark */}
          <div className="flex flex-col items-center gap-2">
            <div className="flex items-center overflow-hidden">
              {brandLetters.map((ch, idx) => (
                <motion.span
                  key={`${ch}-${idx}`}
                  initial={{ y: 22, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{
                    duration: 0.42,
                    delay: 0.45 + idx * 0.032,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="text-[18px] sm:text-[22px] font-medium tracking-[0.26em] uppercase"
                >
                  {ch === " " ? "\u00A0" : ch}
                </motion.span>
              ))}
            </div>
            <motion.span
              initial={{ opacity: 0, letterSpacing: "0.4em" }}
              animate={{ opacity: 0.55, letterSpacing: "0.32em" }}
              transition={{ duration: 0.6, delay: 0.85, ease: [0.22, 1, 0.36, 1] }}
              className="text-[10px] font-normal uppercase text-[#f4f4f2]"
            >
              NEXORA DIGITAL
            </motion.span>
          </div>

          {/* Skip cue */}
          <motion.button
            type="button"
            onClick={dismiss}
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.55 }}
            whileHover={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="absolute bottom-8 text-[11px] tracking-[0.2em] uppercase text-[#f4f4f2] hover:text-white transition-colors"
          >
            Skip
          </motion.button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

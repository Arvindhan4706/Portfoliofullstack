"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import {
  Reveal,
  StaggerGrid,
  StaggerItem,
  ScrollBeamDivider,
} from "@/components/motion/MotionPrimitives";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

const steps = [
  {
    num: "01",
    title: "Discover",
    desc: "Understand the business bottleneck, goals, and technical scope.",
    color: "text-on-primary-container",
  },
  {
    num: "02",
    title: "Architect",
    desc: "Design schemas, API contracts, UI flows, and deployment plan.",
    color: "text-on-primary-container",
  },
  {
    num: "03",
    title: "Engineer",
    desc: "Build full-stack systems, integrate AI workflows, and keep code modular.",
    color: "text-tertiary",
  },
  {
    num: "04",
    title: "Validate",
    desc: "Test edge cases, check accessibility, and optimize load speed.",
    color: "text-tertiary",
  },
  {
    num: "05",
    title: "Deploy",
    desc: "Ship cleanly to production with clear docs and ongoing iteration.",
    color: "text-on-surface",
  },
];

const CYCLE_MS = 3200;

export const Process = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReduced = usePrefersReducedMotion();
  const [activeIdx, setActiveIdx] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 85%", "center 40%"],
  });
  const beamProgress = useSpring(
    useTransform(scrollYProgress, [0, 1], [0.1, 1]),
    { stiffness: 160, damping: 24 }
  );

  useEffect(() => {
    if (prefersReduced || isPaused) return;
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % steps.length);
    }, CYCLE_MS);
    return () => clearInterval(timer);
  }, [prefersReduced, isPaused]);

  return (
    <section
      ref={sectionRef}
      id="process"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="py-24 border-b border-outline-variant"
    >
      <div className="max-w-7xl mx-auto px-6 flex flex-col gap-8">
        <Reveal className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="font-label text-[11px] tracking-[0.08em] text-on-primary-container uppercase">
              AUTOMATED EXECUTION MODEL {"//"} STEP {steps[activeIdx].num} OF 05
            </span>
            <h2 className="font-display text-4xl sm:text-5xl md:text-[64px] md:leading-[64px] tracking-[0.02em] text-on-surface uppercase mt-1">
              DEVELOPMENT PROCESS
            </h2>
          </div>
          <span className="font-label text-[11px] tracking-[0.08em] text-on-surface-variant uppercase">
            {isPaused ? "PAUSED" : "AUTO-CYCLING"}
          </span>
        </Reveal>

        <div className="relative">
          <div
            aria-hidden="true"
            className="hidden md:block h-[2px] w-full bg-outline-variant mb-4 overflow-hidden rounded-full"
          >
            <motion.div
              style={
                prefersReduced
                  ? { scaleX: 1, transformOrigin: "0% 50%" }
                  : { scaleX: beamProgress, transformOrigin: "0% 50%" }
              }
              className="h-full w-full bg-gradient-to-r from-primary via-tertiary to-on-surface"
            />
          </div>

          <ScrollBeamDivider className="md:hidden mb-4" />

          <StaggerGrid
            stagger={0.05}
            className="grid grid-cols-1 md:grid-cols-5 gap-4 items-stretch"
          >
            {steps.map((s, idx) => {
              const isActive = idx === activeIdx;
              return (
                <StaggerItem key={s.num} className="h-full">
                  <motion.article
                    onClick={() => setActiveIdx(idx)}
                    whileHover={{ y: -4 }}
                    transition={{ type: "spring", stiffness: 360, damping: 24 }}
                    className={`relative bg-surface-container rounded-lg p-6 flex flex-col gap-2 h-full cursor-pointer overflow-hidden border transition-colors duration-300 ${
                      isActive
                        ? "border-primary bg-surface-container-high shadow-[0_14px_34px_-20px_rgba(229,9,20,0.65)]"
                        : "border-outline-variant hover:border-primary/60"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="process-active-top"
                        className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-primary to-tertiary"
                      />
                    )}
                    <span className={`font-display text-5xl tabular-nums ${s.color}`}>
                      {s.num}
                    </span>
                    <h3 className="font-headline text-lg font-semibold text-on-surface uppercase">
                      {s.title}
                    </h3>
                    <p className="font-body text-[13px] leading-5 text-on-surface-variant">
                      {s.desc}
                    </p>
                    {isActive && !prefersReduced && !isPaused && (
                      <div className="mt-auto pt-3">
                        <div className="h-[2px] w-full bg-outline-variant overflow-hidden rounded-full">
                          <motion.div
                            key={`${s.num}-${activeIdx}`}
                            initial={{ scaleX: 0 }}
                            animate={{ scaleX: 1 }}
                            transition={{
                              duration: CYCLE_MS / 1000,
                              ease: "linear",
                            }}
                            style={{ transformOrigin: "0% 50%" }}
                            className="h-full bg-primary"
                          />
                        </div>
                      </div>
                    )}
                  </motion.article>
                </StaggerItem>
              );
            })}
          </StaggerGrid>
        </div>
      </div>
    </section>
  );
};

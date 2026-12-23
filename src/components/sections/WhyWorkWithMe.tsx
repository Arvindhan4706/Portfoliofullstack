"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Pause, Play } from "lucide-react";
import {
  Reveal,
  StaggerGrid,
  StaggerItem,
  ScrollBeamDivider,
} from "@/components/motion/MotionPrimitives";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

const reasons = [
  {
    title: "Production-ready delivery",
    desc: "Clean repositories, typed APIs, responsive UI, and real deployed builds you can verify immediately.",
  },
  {
    title: "Practical AI integration",
    desc: "LLMs and automation applied only where they save real hours or improve operational accuracy.",
  },
  {
    title: "Direct founder-to-engineer workflow",
    desc: "Zero agency middlemen. Clear milestones, fast communication, and accountable execution.",
  },
  {
    title: "End-to-end ownership",
    desc: "One developer covering UI/UX, frontend, backend APIs, database modeling, testing, and launch.",
  },
  {
    title: "Maintainable architecture",
    desc: "Modular TypeScript & Python codebases built so your team can iterate without rewrites.",
  },
  {
    title: "Performance-first craft",
    desc: "Fast load paths, clean accessibility, and sharp editorial polish across mobile and desktop.",
  },
];

const capabilities = [
  {
    num: "CAPABILITY 01",
    title: "Problem Solving",
    desc: "Decomposing complex operational bottlenecks into clear technical systems.",
    accent: "text-on-primary-container",
  },
  {
    num: "CAPABILITY 02",
    title: "Software Architecture",
    desc: "Designing modular APIs, schemas, and state boundaries that scale cleanly.",
    accent: "text-on-primary-container",
  },
  {
    num: "CAPABILITY 03",
    title: "AI Integration",
    desc: "Embedding LLM reasoning, AST analysis, and retrieval into production apps.",
    accent: "text-tertiary",
  },
  {
    num: "CAPABILITY 04",
    title: "Full-Stack Development",
    desc: "Shipping cohesive web platforms from pixel-accurate UI to backend storage.",
    accent: "text-tertiary",
  },
  {
    num: "CAPABILITY 05",
    title: "Automation",
    desc: "Eliminating repetitive manual work through event-driven pipelines.",
    accent: "text-on-primary-container",
  },
  {
    num: "CAPABILITY 06",
    title: "Product Engineering",
    desc: "Bridging design craft and software engineering under Teseract Creative Studios.",
    accent: "text-tertiary",
  },
];

export const WhyWorkWithMe = () => {
  const [manualOffset, setManualOffset] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const prefersReduced = usePrefersReducedMotion();

  const nudgeTrack = (delta: number) => {
    setIsPaused(true);
    setManualOffset((prev) => Math.max(-520, Math.min(220, prev + delta)));
  };

  return (
    <section className="py-24 bg-surface-container-low border-b border-outline-variant overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 flex flex-col gap-10">
        <Reveal>
          <span className="font-label text-[11px] tracking-[0.08em] text-tertiary uppercase">
            WHY CLIENTS &amp; TEAMS CHOOSE Teseract Creative Studios
          </span>
          <h2 className="font-display text-4xl sm:text-5xl md:text-[64px] md:leading-[64px] tracking-[0.02em] text-on-surface uppercase mt-1">
            WHY WORK WITH ME
          </h2>
        </Reveal>

        <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {reasons.map((r) => (
            <StaggerItem key={r.title} className="h-full">
              <motion.div
                whileHover={{ y: -4 }}
                transition={{ type: "spring", stiffness: 360, damping: 24 }}
                className="bg-surface-container border border-outline-variant hover:border-primary/60 rounded-lg p-6 flex flex-col gap-2 h-full transition-colors duration-300"
              >
                <h3 className="font-headline text-lg font-semibold text-on-surface">
                  {r.title}
                </h3>
                <p className="font-body text-[13px] leading-5 text-on-surface-variant">
                  {r.desc}
                </p>
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerGrid>

        <ScrollBeamDivider />

        <div
          className="flex flex-col gap-5"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <Reveal className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <span className="font-label text-[10px] tracking-[0.1em] text-on-primary-container uppercase block">
                {isPaused ? "PAUSED" : "AUTOMATED CONTINUOUS LOOP"}
              </span>
              <h3 className="font-headline text-2xl font-bold text-on-surface">
                Engineering Capabilities Showcase
              </h3>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <motion.button
                type="button"
                whileHover={{ scale: 1.06 }}
                whileTap={{ scale: 0.92 }}
                onClick={() => setIsPaused((p) => !p)}
                aria-label={isPaused ? "Resume capabilities loop" : "Pause capabilities loop"}
                className="w-9 h-9 rounded-full bg-surface-container border border-outline text-on-surface-variant hover:text-on-surface hover:border-primary flex items-center justify-center transition-colors"
              >
                {isPaused ? <Play size={14} /> : <Pause size={14} />}
              </motion.button>
              <motion.button
                type="button"
                whileHover={{ scale: 1.06 }}
                whileTap={{ scale: 0.92 }}
                onClick={() => nudgeTrack(280)}
                aria-label="Slide capabilities left"
                className="w-9 h-9 rounded-full bg-surface-container border border-outline text-on-surface hover:border-primary flex items-center justify-center transition-colors"
              >
                <ArrowLeft size={16} aria-hidden="true" />
              </motion.button>
              <motion.button
                type="button"
                whileHover={{ scale: 1.06 }}
                whileTap={{ scale: 0.92 }}
                onClick={() => nudgeTrack(-280)}
                aria-label="Slide capabilities right"
                className="w-9 h-9 rounded-full bg-surface-container border border-outline text-on-surface hover:border-primary flex items-center justify-center transition-colors"
              >
                <ArrowRight size={16} aria-hidden="true" />
              </motion.button>
            </div>
          </Reveal>

          {prefersReduced ? (
            <div className="flex gap-4 overflow-x-auto pb-2">
              {capabilities.map((c) => (
                <div
                  key={c.num}
                  className="min-w-[280px] bg-surface-container border border-outline-variant rounded-lg p-6 shrink-0"
                >
                  <span
                    className={`font-label text-[10px] tracking-[0.1em] uppercase ${c.accent}`}
                  >
                    {c.num}
                  </span>
                  <h4 className="font-headline text-lg font-semibold text-on-surface mt-1.5">
                    {c.title}
                  </h4>
                  <p className="font-body text-[13px] leading-5 text-on-surface-variant mt-1.5">
                    {c.desc}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <div className="relative overflow-hidden py-1 -mx-2 px-2">
              <div className="pointer-events-none absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-surface-container-low to-transparent z-10" />
              <div className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-surface-container-low to-transparent z-10" />

              <motion.div
                animate={{ x: manualOffset }}
                transition={{ type: "spring", stiffness: 200, damping: 28 }}
              >
                <div
                  className="flex gap-4 w-max animate-marquee-left"
                  style={{
                    animationPlayState: isPaused ? "paused" : "running",
                    animationDuration: "30s",
                  }}
                >
                  {[...capabilities, ...capabilities, ...capabilities].map(
                    (c, idx) => (
                      <motion.article
                        key={`${c.num}-${idx}`}
                        whileHover={{ y: -5, borderColor: "#e50914" }}
                        transition={{ type: "spring", stiffness: 320, damping: 24 }}
                        className="w-[300px] sm:w-[320px] bg-surface-container border border-outline-variant rounded-lg p-6 shrink-0 transition-colors duration-300"
                      >
                        <span
                          className={`font-label text-[10px] tracking-[0.1em] uppercase ${c.accent}`}
                        >
                          {c.num}
                        </span>
                        <h4 className="font-headline text-lg font-semibold text-on-surface mt-1.5">
                          {c.title}
                        </h4>
                        <p className="font-body text-[13px] leading-5 text-on-surface-variant mt-1.5">
                          {c.desc}
                        </p>
                      </motion.article>
                    )
                  )}
                </div>
              </motion.div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ArrowUpRight, FlaskConical, AlertTriangle, Pause, Play } from "lucide-react";
import { researchWorks } from "@/data/research";
import {
  Reveal,
  ScrollBeamDivider,
  STUDIO_EASE,
} from "@/components/motion/MotionPrimitives";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

interface ResearchSectionProps {
  standalone?: boolean;
}

export const ResearchSection = ({ standalone = false }: ResearchSectionProps) => {
  const [selectedId, setSelectedId] = useState<string>(researchWorks[0].id);
  const [isPaused, setIsPaused] = useState(false);
  const prefersReduced = usePrefersReducedMotion();
  const active =
    researchWorks.find((r) => r.id === selectedId) ?? researchWorks[0];

  useEffect(() => {
    if (prefersReduced || isPaused) return;
    const timer = setInterval(() => {
      setSelectedId((curr) => {
        const idx = researchWorks.findIndex((r) => r.id === curr);
        return researchWorks[(idx + 1) % researchWorks.length].id;
      });
    }, 9000);
    return () => clearInterval(timer);
  }, [prefersReduced, isPaused]);

  return (
    <section
      id="research"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className={
        standalone
          ? "py-20 lg:py-24 bg-surface"
          : "py-24 border-b border-outline-variant bg-surface"
      }
    >
      <div className="max-w-7xl mx-auto px-6">
        <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-3xl">
            <span className="font-label text-[11px] uppercase tracking-[0.08em] text-tertiary block mb-2">
              {standalone
                ? "RESEARCH & INNOVATION // DEEP-DIVE"
                : "RESEARCH & INNOVATION"}
            </span>
            <h1 className="font-display text-4xl sm:text-5xl md:text-[64px] md:leading-[64px] tracking-[0.02em] text-on-surface uppercase mb-4">
              METHODOLOGY &amp; EMPIRICAL BOUNDS
            </h1>
            <p className="font-body text-base text-on-surface-variant leading-relaxed">
              Structured technical investigations across static/graph code
              intelligence, audio anti-spoofing, explainable phishing detection,
              and simulated bio-telemetry. All reports reflect internal project
              deliverables unless explicitly noted.
            </p>
          </div>
          {!standalone && (
            <Link
              href="/research"
              className="group inline-flex items-center gap-2 font-label text-xs uppercase text-on-primary-container hover:text-primary transition-colors shrink-0"
            >
              Open Full Research View
              <ArrowRight
                size={15}
                className="transition-transform duration-200 group-hover:translate-x-1"
              />
            </Link>
          )}
          <button
            type="button"
            onClick={() => setIsPaused((p) => !p)}
            aria-label={isPaused ? "Resume research rotation" : "Pause research rotation"}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-surface-container border border-outline font-label text-[10px] tracking-[0.08em] text-on-surface-variant hover:text-on-surface hover:border-primary uppercase transition-colors shrink-0"
          >
            {isPaused ? <Play size={12} /> : <Pause size={12} />}
            <span>{isPaused ? "Paused" : "Auto-Cycling"}</span>
          </button>
        </Reveal>

        <ScrollBeamDivider className="mb-8" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Selector List */}
          <Reveal
            direction="right"
            className="lg:col-span-4 space-y-2.5 lg:sticky lg:top-24"
          >
            {researchWorks.map((item, idx) => {
              const selected = item.id === active.id;
              return (
                <motion.button
                  key={item.id}
                  type="button"
                  whileHover={{ x: 3 }}
                  whileTap={{ scale: 0.99 }}
                  onClick={() => setSelectedId(item.id)}
                  className={`relative w-full text-left rounded-lg p-4 border transition-colors overflow-hidden ${
                    selected
                      ? "bg-surface-container-high border-primary text-on-surface"
                      : "bg-surface-container border-outline-variant text-on-surface-variant hover:border-outline hover:text-on-surface"
                  }`}
                >
                  {selected && (
                    <motion.span
                      layoutId="research-selector-bar"
                      transition={{ type: "spring", stiffness: 360, damping: 28 }}
                      className="absolute inset-y-0 left-0 w-1 bg-primary"
                    />
                  )}
                  <div className="font-label text-[10px] uppercase tracking-[0.08em] text-tertiary mb-1">
                    0{idx + 1} {"//"} {item.domain}
                  </div>
                  <div className="font-headline text-sm sm:text-base font-semibold leading-snug">
                    {item.title}
                  </div>
                </motion.button>
              );
            })}
          </Reveal>

          {/* Right Research Specification Sheet */}
          <div className="lg:col-span-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.28, ease: STUDIO_EASE }}
                className="rounded-lg border border-outline-variant bg-surface-container p-6 sm:p-8 space-y-6"
              >
                <div className="border-b border-outline-variant pb-5 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-1.5 font-label text-[11px] text-tertiary uppercase">
                      <FlaskConical size={14} />
                      {active.domain}
                    </span>
                    <div className="flex items-center gap-4 font-label text-xs uppercase">
                      <Link
                        href={`/projects/${active.projectSlug}`}
                        className="inline-flex items-center gap-1 text-on-surface hover:text-tertiary transition-colors"
                      >
                        Case Study
                        <ArrowRight size={13} />
                      </Link>
                      <a
                        href={active.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-on-surface-variant hover:text-on-surface transition-colors"
                      >
                        GitHub
                        <ArrowUpRight size={13} />
                      </a>
                    </div>
                  </div>
                  <h2 className="font-headline text-2xl sm:text-3xl font-bold text-on-surface">
                    {active.title}
                  </h2>
                  <p className="font-label text-[11px] text-on-primary-container">
                    Status: {active.publicationStatus}
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
                  <div className="space-y-1.5">
                    <h3 className="font-label text-[11px] uppercase tracking-[0.08em] text-tertiary">
                      1. Research Problem
                    </h3>
                    <p className="font-body text-on-surface-variant leading-relaxed">
                      {active.researchProblem}
                    </p>
                  </div>
                  <div className="space-y-1.5">
                    <h3 className="font-label text-[11px] uppercase tracking-[0.08em] text-tertiary">
                      2. Existing Gap
                    </h3>
                    <p className="font-body text-on-surface-variant leading-relaxed">
                      {active.existingGap}
                    </p>
                  </div>
                  <div className="space-y-1.5">
                    <h3 className="font-label text-[11px] uppercase tracking-[0.08em] text-tertiary">
                      3. Proposed Methodology
                    </h3>
                    <p className="font-body text-on-surface-variant leading-relaxed">
                      {active.proposedMethodology}
                    </p>
                  </div>
                  <div className="space-y-1.5">
                    <h3 className="font-label text-[11px] uppercase tracking-[0.08em] text-tertiary">
                      4. System Architecture
                    </h3>
                    <p className="text-on-surface-variant leading-relaxed font-label text-xs bg-surface-container-low p-3 rounded border border-outline-variant">
                      {active.architecture}
                    </p>
                  </div>
                  <div className="space-y-1.5">
                    <h3 className="font-label text-[11px] uppercase tracking-[0.08em] text-tertiary">
                      5. Experiments
                    </h3>
                    <p className="font-body text-on-surface-variant leading-relaxed">
                      {active.experiments}
                    </p>
                  </div>
                  <div className="space-y-1.5">
                    <h3 className="font-label text-[11px] uppercase tracking-[0.08em] text-tertiary">
                      6. Evaluation Results
                    </h3>
                    <p className="font-body text-on-surface-variant leading-relaxed">
                      {active.evaluation}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-outline-variant text-xs sm:text-sm">
                  <div className="rounded border border-primary/40 bg-primary-container/25 p-4 space-y-2">
                    <h3 className="font-label text-[11px] uppercase tracking-[0.08em] text-tertiary flex items-center gap-1.5">
                      <AlertTriangle size={13} />
                      7. Known Limitations
                    </h3>
                    <ul className="space-y-1.5 text-on-surface-variant">
                      {active.limitations.map((lim) => (
                        <li key={lim} className="flex items-start gap-2">
                          <span className="h-1 w-1 rounded-full bg-tertiary shrink-0 mt-2" />
                          <span>{lim}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded border border-outline-variant bg-surface-container-low p-4 space-y-2">
                    <h3 className="font-label text-[11px] uppercase tracking-[0.08em] text-on-primary-container">
                      8. Future Work
                    </h3>
                    <ul className="space-y-1.5 text-on-surface-variant">
                      {active.futureWork.map((fw) => (
                        <li key={fw} className="flex items-start gap-2">
                          <span className="h-1 w-1 rounded-full bg-primary shrink-0 mt-2" />
                          <span>{fw}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};

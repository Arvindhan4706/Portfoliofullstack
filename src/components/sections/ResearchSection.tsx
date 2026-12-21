"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ArrowUpRight, Pause, Play } from "lucide-react";
import { researchWorks } from "@/data/research";
import { Reveal, STUDIO_EASE } from "@/components/motion/MotionPrimitives";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

export const ResearchSection = ({ standalone = false }: { standalone?: boolean }) => {
  const [selectedId, setSelectedId] = useState<string>(researchWorks[0].id);
  const [isPaused, setIsPaused] = useState(false);
  const prefersReduced = usePrefersReducedMotion();
  const active = researchWorks.find((r) => r.id === selectedId) ?? researchWorks[0];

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
      data-chapter="dark"
      data-tone="dark"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className={`${
        standalone ? "pt-36 pb-24 md:pt-44 md:pb-32" : "py-24"
      } bg-black text-[#f4f4f2]`}
    >
      <div className="max-w-[1344px] mx-auto px-6 md:px-12 space-y-14">
        <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 border-b border-white/[0.1] pb-10">
          <div className="max-w-3xl space-y-4">
            <span className="pill-label">Research &amp; Innovation</span>
            <h1 className="text-[48px] sm:text-[64px] md:text-[84px] font-light leading-[0.95] tracking-[-0.05em]">
              Methodology &amp; Empirical Bounds
            </h1>
            <p className="text-[16px] md:text-[18px] font-light leading-[1.6] text-[#f4f4f2]/65">
              Structured technical investigations across static/graph code
              intelligence, audio anti-spoofing, explainable phishing detection,
              and simulated bio-telemetry.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setIsPaused((p) => !p)}
            aria-label={isPaused ? "Resume rotation" : "Pause rotation"}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/[0.16] bg-white/[0.04] text-[11px] tracking-[0.12em] uppercase text-[#f4f4f2]/75 hover:border-white/35 transition-colors shrink-0"
          >
            {isPaused ? <Play size={12} /> : <Pause size={12} />}
            <span>{isPaused ? "Paused" : "Auto-Cycling"}</span>
          </button>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-4 space-y-2.5 lg:sticky lg:top-28">
            {researchWorks.map((item, idx) => {
              const selected = item.id === active.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedId(item.id)}
                  className={`relative w-full text-left rounded-[18px] p-5 border transition-colors ${
                    selected
                      ? "bg-[#111111] border-white/30 text-[#f4f4f2]"
                      : "bg-[#080808] border-white/[0.08] text-[#f4f4f2]/62 hover:border-white/20 hover:text-[#f4f4f2]"
                  }`}
                >
                  <div className="text-[10px] uppercase tracking-[0.14em] text-[#fb2629] mb-1 tabular-nums">
                    0{idx + 1} · {item.domain}
                  </div>
                  <div className="text-[16px] font-light leading-snug">
                    {item.title}
                  </div>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.28, ease: STUDIO_EASE }}
                className="rounded-[28px] border border-white/[0.12] bg-[#0b0b0b] p-7 sm:p-10 space-y-8"
              >
                <div className="border-b border-white/[0.1] pb-6 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-3 text-[11px] uppercase tracking-[0.14em]">
                    <span className="text-[#fb2629]">{active.domain}</span>
                    <div className="flex items-center gap-4">
                      <Link
                        href={`/projects/${active.projectSlug}`}
                        className="inline-flex items-center gap-1 text-[#f4f4f2] hover:opacity-75"
                      >
                        Case Study <ArrowRight size={12} />
                      </Link>
                      <a
                        href={active.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[#f4f4f2]/65 hover:text-white"
                      >
                        GitHub <ArrowUpRight size={12} />
                      </a>
                    </div>
                  </div>
                  <h2 className="text-[28px] sm:text-[36px] font-light tracking-[-0.03em]">
                    {active.title}
                  </h2>
                  <p className="text-[12px] text-[#f4f4f2]/55">
                    Status: {active.publicationStatus}
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-7 text-[14px] font-light leading-[1.65]">
                  <div>
                    <h3 className="text-[11px] uppercase tracking-[0.14em] text-[#fb2629] mb-2">
                      1. Research Problem
                    </h3>
                    <p className="text-[#f4f4f2]/72">{active.researchProblem}</p>
                  </div>
                  <div>
                    <h3 className="text-[11px] uppercase tracking-[0.14em] text-[#fb2629] mb-2">
                      2. Existing Gap
                    </h3>
                    <p className="text-[#f4f4f2]/72">{active.existingGap}</p>
                  </div>
                  <div>
                    <h3 className="text-[11px] uppercase tracking-[0.14em] text-[#fb2629] mb-2">
                      3. Proposed Methodology
                    </h3>
                    <p className="text-[#f4f4f2]/72">{active.proposedMethodology}</p>
                  </div>
                  <div>
                    <h3 className="text-[11px] uppercase tracking-[0.14em] text-[#fb2629] mb-2">
                      4. System Architecture
                    </h3>
                    <p className="font-mono text-[12px] text-[#f4f4f2]/78 bg-black border border-white/[0.08] rounded-[14px] p-4">
                      {active.architecture}
                    </p>
                  </div>
                  <div>
                    <h3 className="text-[11px] uppercase tracking-[0.14em] text-[#fb2629] mb-2">
                      5. Experiments
                    </h3>
                    <p className="text-[#f4f4f2]/72">{active.experiments}</p>
                  </div>
                  <div>
                    <h3 className="text-[11px] uppercase tracking-[0.14em] text-[#fb2629] mb-2">
                      6. Evaluation
                    </h3>
                    <p className="text-[#f4f4f2]/72">{active.evaluation}</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6 border-t border-white/[0.08] text-[13px] font-light">
                  <div className="rounded-[18px] border border-[#fb2629]/30 bg-[#fb2629]/[0.05] p-5 space-y-2">
                    <h3 className="text-[11px] uppercase tracking-[0.14em] text-[#fb2629]">
                      7. Known Limitations
                    </h3>
                    <ul className="space-y-1.5 text-[#f4f4f2]/75">
                      {active.limitations.map((lim) => (
                        <li key={lim}>— {lim}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="rounded-[18px] border border-white/[0.1] bg-black p-5 space-y-2">
                    <h3 className="text-[11px] uppercase tracking-[0.14em] text-[#f4f4f2]/60">
                      8. Future Work
                    </h3>
                    <ul className="space-y-1.5 text-[#f4f4f2]/75">
                      {active.futureWork.map((fw) => (
                        <li key={fw}>— {fw}</li>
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

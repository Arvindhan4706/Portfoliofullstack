"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
} from "framer-motion";
import { ArrowDown, ArrowUpRight, Terminal, Layers, Cpu, Globe } from "lucide-react";
import { siteConfig } from "@/data/site";
import { projects } from "@/data/projects";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { STUDIO_EASE } from "@/components/motion/MotionPrimitives";

const roles = [
  "AI ENGINEER",
  "FULL-STACK DEVELOPER",
  "SOFTWARE ENGINEER",
  "PRODUCT BUILDER",
];

const heroSystems = [
  {
    num: "01",
    name: "CodeMind",
    slug: "codemind",
    tag: "AST & CODE INTELLIGENCE",
    status: "Source Available",
    pipeline: ["TS/JS Repo", "Tree-sitter Graph", "Grounded Ollama"],
    stack: "Python · FastAPI · Tree-sitter",
    accent: "text-primary",
  },
  {
    num: "02",
    name: "CyberShield AI",
    slug: "cybershield-ai",
    tag: "EXPLAINABLE THREAT ENGINE",
    status: "Live",
    pipeline: ["URL / EML / QR", "ML + SHAP Score", "SOC + Extension"],
    stack: "FastAPI · Scikit-learn · Next.js",
    accent: "text-tertiary",
  },
  {
    num: "03",
    name: "MECELFAB",
    slug: "mecelfab",
    tag: "ENTERPRISE CLIENT PLATFORM",
    status: "Live",
    pipeline: ["Public Showcase", "NextAuth RBAC", "Prisma + PDF Quotes"],
    stack: "Next.js 16 · Prisma · Playwright",
    accent: "text-primary",
  },
  {
    num: "04",
    name: "LedgerOS",
    slug: "ledgeros",
    tag: "CLIENT PORTAL & LEDGER",
    status: "Live",
    pipeline: ["Owner Workspace", "Decimal.js Math", "Isolated Client Portal"],
    stack: "Next.js 15 · Drizzle · PostgreSQL",
    accent: "text-tertiary",
  },
];

const CYCLE_MS = 4200;

export const Hero = () => {
  const [roleIndex, setRoleIndex] = useState(0);
  const [sysIndex, setSysIndex] = useState(0);
  const [sysPaused, setSysPaused] = useState(false);
  const prefersReduced = usePrefersReducedMotion();
  const heroRef = useRef<HTMLElement>(null);

  const liveCount = projects.filter((p) => p.status === "Live").length;
  const activeSys = heroSystems[sysIndex];

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const watermarkY = useTransform(scrollYProgress, [0, 1], [0, 56]);
  const watermarkX = useTransform(scrollYProgress, [0, 1], [0, -32]);
  const copyY = useTransform(scrollYProgress, [0, 1], [0, 24]);
  const cardY = useTransform(scrollYProgress, [0, 1], [0, 36]);

  useEffect(() => {
    if (prefersReduced) return;
    const timer = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }, 2600);
    return () => clearInterval(timer);
  }, [prefersReduced]);

  useEffect(() => {
    if (prefersReduced || sysPaused) return;
    const timer = setInterval(() => {
      setSysIndex((prev) => (prev + 1) % heroSystems.length);
    }, CYCLE_MS);
    return () => clearInterval(timer);
  }, [prefersReduced, sysPaused]);

  return (
    <section
      ref={heroRef}
      className="relative bg-grid-subtle border-b border-outline-variant overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-primary-container/25 via-surface to-surface pointer-events-none" />
      <motion.div
        style={prefersReduced ? undefined : { y: watermarkY, x: watermarkX }}
        className="absolute -bottom-6 left-6 font-display text-[140px] lg:text-[220px] leading-none text-watermark select-none pointer-events-none uppercase will-change-transform"
      >
        ENGINEER
      </motion.div>

      <div className="relative max-w-7xl mx-auto px-6 py-16 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <motion.div
          style={prefersReduced ? undefined : { y: copyY }}
          className="lg:col-span-7 flex flex-col gap-6 will-change-transform"
        >
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: STUDIO_EASE }}
            className="flex flex-wrap items-center gap-3"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1 rounded bg-primary-container border border-primary text-on-primary-container">
              <Terminal size={14} aria-hidden="true" />
              <span className="font-label text-[11px] leading-[16px] tracking-[0.08em] font-medium uppercase">
                NEXORA DIGITAL {"//"} CHENNAI, INDIA
              </span>
            </div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-surface-container border border-outline-variant">
              <span className="relative flex w-2 h-2">
                {!prefersReduced && (
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-success opacity-75" />
                )}
                <span className="relative inline-flex w-2 h-2 rounded-full bg-success" />
              </span>
              <span className="font-label text-[10px] leading-[14px] tracking-[0.08em] text-on-surface-variant uppercase">
                Available for Client Builds
              </span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease: STUDIO_EASE }}
            className="flex flex-col gap-2"
          >
            <h1 className="font-display text-[52px] leading-[52px] md:text-[96px] md:leading-[92px] tracking-[0.02em] text-on-surface uppercase">
              {siteConfig.name}
            </h1>
            <p className="font-headline text-[24px] leading-[30px] md:text-[36px] md:leading-[42px] tracking-[-0.015em] font-bold text-on-primary-container text-balance">
              SHIPPING PRODUCTION WEB PLATFORMS &amp; APPLIED AI SYSTEMS.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.16, ease: STUDIO_EASE }}
            className="flex items-center gap-2 min-h-[24px]"
          >
            <span className="font-label text-[11px] tracking-[0.08em] font-medium text-tertiary uppercase">
              ACTIVE ROLE {"//"}
            </span>
            <div className="relative overflow-hidden h-5 flex items-center">
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={roles[roleIndex]}
                  initial={{ y: 12, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -12, opacity: 0 }}
                  transition={{ duration: 0.28, ease: STUDIO_EASE }}
                  className="font-label text-[13px] tracking-[0.06em] font-semibold text-on-surface uppercase inline-block"
                >
                  {roles[roleIndex]}
                </motion.span>
              </AnimatePresence>
            </div>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.22, ease: STUDIO_EASE }}
            className="font-body text-[18px] leading-[28px] text-on-surface-variant max-w-prose"
          >
            {siteConfig.heroDescription}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.28, ease: STUDIO_EASE }}
            className="flex flex-wrap items-center gap-4 pt-2"
          >
            <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
              <Link
                href="/contact"
                className="group inline-flex items-center justify-center gap-2 px-6 py-4 rounded bg-gradient-to-r from-primary to-primary-container text-on-primary border border-primary"
              >
                <span className="font-label text-[13px] leading-[18px] tracking-[0.06em] font-semibold uppercase">
                  Start a Project
                </span>
                <ArrowUpRight
                  size={18}
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </Link>
            </motion.div>
            <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
              <Link
                href="#featured-work"
                className="group inline-flex items-center justify-center gap-2 px-6 py-4 rounded bg-surface-container text-on-surface border border-outline transition-colors hover:border-primary hover:bg-surface-container-high"
              >
                <span className="font-label text-[13px] leading-[18px] tracking-[0.06em] font-semibold uppercase">
                  View {projects.length} Builds ({liveCount} Live)
                </span>
                <ArrowDown
                  size={16}
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:translate-y-0.5"
                />
              </Link>
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Right Column: Automated Live Architecture Blueprint Console */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          style={prefersReduced ? undefined : { y: cardY }}
          transition={{ duration: 0.6, delay: 0.14, ease: STUDIO_EASE }}
          className="lg:col-span-5 will-change-transform"
          onMouseEnter={() => setSysPaused(true)}
          onMouseLeave={() => setSysPaused(false)}
        >
          <div className="rounded-lg border border-outline bg-surface-container overflow-hidden shadow-[0_28px_80px_-28px_rgba(229,9,20,0.42)]">
            {/* Console Header */}
            <div className="flex items-center justify-between px-5 py-3.5 bg-surface-container-low border-b border-outline-variant">
              <div className="flex items-center gap-2">
                <span className="relative flex h-2 w-2">
                  {!prefersReduced && !sysPaused && (
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
                  )}
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
                </span>
                <span className="font-label text-[10px] tracking-[0.1em] text-on-surface uppercase">
                  SYSTEM BLUEPRINT // {activeSys.num} OF 04
                </span>
              </div>
              <span className="font-label text-[10px] tracking-[0.08em] text-tertiary uppercase">
                {sysPaused ? "PAUSED" : "AUTO-CYCLE"}
              </span>
            </div>

            {/* Active System Body */}
            <div className="p-6 flex flex-col gap-5 min-h-[260px]">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={activeSys.slug}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25, ease: STUDIO_EASE }}
                  className="flex flex-col gap-5"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span
                        className={`font-label text-[10px] tracking-[0.1em] uppercase ${activeSys.accent}`}
                      >
                        {activeSys.tag}
                      </span>
                      <h2 className="font-headline text-2xl font-bold text-on-surface mt-1">
                        {activeSys.name}
                      </h2>
                    </div>
                    <span className="font-label text-[10px] px-2.5 py-1 rounded border border-outline bg-surface-container-low text-on-surface-variant uppercase shrink-0">
                      {activeSys.status}
                    </span>
                  </div>

                  {/* 3-Node Architecture Pipeline */}
                  <div className="grid grid-cols-3 gap-2.5">
                    {activeSys.pipeline.map((node, i) => (
                      <div
                        key={node}
                        className="rounded border border-outline-variant bg-surface-container-low p-3 flex flex-col gap-1.5"
                      >
                        <span className="font-label text-[9px] text-on-surface-variant uppercase flex items-center gap-1">
                          {i === 0 ? (
                            <Layers size={10} className="text-primary" />
                          ) : i === 1 ? (
                            <Cpu size={10} className="text-tertiary" />
                          ) : (
                            <Globe size={10} className="text-success" />
                          )}
                          0{i + 1}
                        </span>
                        <span className="font-headline text-xs font-semibold text-on-surface leading-snug">
                          {node}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="flex items-center justify-between gap-3 pt-2 border-t border-outline-variant">
                    <span className="font-label text-[11px] text-on-surface-variant truncate">
                      {activeSys.stack}
                    </span>
                    <Link
                      href={`/projects/${activeSys.slug}`}
                      className="inline-flex items-center gap-1 font-label text-[11px] tracking-[0.06em] font-semibold text-on-surface uppercase hover:text-tertiary shrink-0 transition-colors"
                    >
                      Inspect
                      <ArrowUpRight size={13} />
                    </Link>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Selector Tabs */}
            <div className="grid grid-cols-4 border-t border-outline-variant bg-surface-container-low">
              {heroSystems.map((sys, idx) => {
                const isActive = idx === sysIndex;
                return (
                  <button
                    key={sys.slug}
                    type="button"
                    onClick={() => setSysIndex(idx)}
                    className={`relative py-3 px-2 font-label text-[10px] tracking-[0.08em] uppercase transition-colors border-r border-outline-variant last:border-r-0 ${
                      isActive
                        ? "text-on-surface bg-surface-container"
                        : "text-on-surface-variant hover:text-on-surface"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="hero-console-tab"
                        className="absolute inset-x-0 top-0 h-[2px] bg-primary"
                      />
                    )}
                    {sys.num}
                  </button>
                );
              })}
            </div>

            {/* Compact Studio Stats Footer */}
            <div className="grid grid-cols-3 divide-x divide-outline-variant border-t border-outline-variant bg-surface">
              <div className="p-3.5 text-center">
                <div className="font-display text-2xl text-on-surface leading-none">
                  {projects.length}
                </div>
                <div className="font-label text-[9px] tracking-[0.08em] text-on-surface-variant uppercase mt-1">
                  Builds
                </div>
              </div>
              <div className="p-3.5 text-center">
                <div className="font-display text-2xl text-tertiary leading-none">
                  {liveCount}
                </div>
                <div className="font-label text-[9px] tracking-[0.08em] text-on-surface-variant uppercase mt-1">
                  Live
                </div>
              </div>
              <div className="p-3.5 text-center">
                <div className="font-display text-2xl text-on-primary-container leading-none">
                  2028
                </div>
                <div className="font-label text-[9px] tracking-[0.08em] text-on-surface-variant uppercase mt-1">
                  Grad Year
                </div>
              </div>
            </div>

            {/* Auto-Cycle Progress Line */}
            {!prefersReduced && (
              <div className="h-[2px] w-full bg-outline-variant overflow-hidden">
                <motion.div
                  key={`${sysIndex}-${sysPaused ? "paused" : "play"}`}
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: sysPaused ? 0 : 1 }}
                  transition={{
                    duration: sysPaused ? 0.15 : CYCLE_MS / 1000,
                    ease: "linear",
                  }}
                  style={{ transformOrigin: "0% 50%" }}
                  className="h-full bg-gradient-to-r from-primary to-tertiary"
                />
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

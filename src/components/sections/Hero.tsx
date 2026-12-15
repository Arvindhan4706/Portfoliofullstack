"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Compass, FileDown, Mail, GraduationCap } from "lucide-react";
import { siteConfig } from "@/data/site";
import { projects } from "@/data/projects";
import { ArchitectureTopology } from "@/components/visuals/ArchitectureTopology";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

export const Hero = () => {
  const prefersReduced = usePrefersReducedMotion();

  const fadeUp = (delay: number) =>
    prefersReduced
      ? {}
      : {
          initial: { opacity: 0, y: 20 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] as const },
        };

  return (
    <section className="relative pt-28 pb-20 lg:pt-36 lg:pb-28 overflow-hidden border-b border-white/10">
      {/* Subtle architectural background */}
      <div className="absolute inset-0 bg-architectural-grid opacity-60 pointer-events-none -z-20" />
      <div
        className="absolute -top-32 left-1/4 w-[520px] h-[340px] rounded-full blur-[120px] pointer-events-none -z-10"
        style={{ background: "rgba(16, 185, 129, 0.09)" }}
      />

      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Editorial Column */}
          <div className="lg:col-span-7">
            {/* Identity & Education Eyebrow */}
            <motion.div
              {...fadeUp(0)}
              className="inline-flex flex-wrap items-center gap-2.5 rounded-full border border-white/12 bg-surface/90 px-3.5 py-1.5 mb-7"
            >
              <span className="h-2 w-2 rounded-full bg-emerald-400 shrink-0" />
              <span className="font-mono text-[11px] uppercase tracking-wider text-foreground/90">
                {siteConfig.education.degree}
              </span>
              <span className="text-white/25 hidden sm:inline">|</span>
              <span className="inline-flex items-center gap-1 font-mono text-[11px] text-muted-foreground">
                <GraduationCap size={13} className="text-emerald-400" />
                {siteConfig.education.institution}
              </span>
            </motion.div>

            {/* Positioning Strip */}
            <motion.div
              {...fadeUp(0.05)}
              className="flex flex-wrap items-center gap-2 mb-5"
            >
              {siteConfig.positioning.map((role) => (
                <span
                  key={role}
                  className="font-mono text-xs px-3 py-1 rounded-md border border-emerald-500/25 bg-emerald-500/10 text-emerald-300"
                >
                  {role}
                </span>
              ))}
            </motion.div>

            {/* Main Headline */}
            <motion.h1
              {...fadeUp(0.1)}
              className="font-display text-4xl sm:text-5xl xl:text-6xl font-bold tracking-tight leading-[1.06] text-foreground mb-6"
            >
              Building Intelligent Systems.{" "}
              <span className="text-emerald-400">
                Engineering Real Products.
              </span>
            </motion.h1>

            {/* Supporting Description */}
            <motion.p
              {...fadeUp(0.16)}
              className="text-base sm:text-lg text-muted-foreground leading-relaxed max-w-2xl mb-8"
            >
              {siteConfig.heroDescription}
            </motion.p>

            {/* Action Buttons */}
            <motion.div
              {...fadeUp(0.22)}
              className="flex flex-wrap items-center gap-3 mb-10"
            >
              <Link
                href="/#featured-work"
                className="inline-flex items-center justify-center gap-2 bg-emerald-500 text-[#06130e] px-6 py-3.5 rounded-full text-sm font-semibold hover:bg-emerald-400 transition-colors"
              >
                View Projects
                <ArrowRight size={16} />
              </Link>
              <Link
                href="/projects"
                className="inline-flex items-center justify-center gap-2 bg-surface-elevated text-foreground border border-white/15 px-6 py-3.5 rounded-full text-sm font-medium hover:border-white/30 transition-colors"
              >
                <Compass size={16} className="text-emerald-400" />
                Explore My Work
              </Link>
              <Link
                href="/resume"
                className="inline-flex items-center justify-center gap-2 bg-transparent text-foreground border border-white/15 px-5 py-3.5 rounded-full text-sm font-medium hover:bg-white/5 transition-colors"
              >
                <FileDown size={16} />
                Download Resume
              </Link>
              <Link
                href="/#contact"
                className="inline-flex items-center justify-center gap-2 text-muted-foreground hover:text-foreground px-4 py-3.5 text-sm font-medium transition-colors"
              >
                <Mail size={15} />
                Contact Me
              </Link>
            </motion.div>

            {/* Grounded Engineering Highlights */}
            <motion.div
              {...fadeUp(0.28)}
              className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 border-t border-white/10"
            >
              <div>
                <div className="font-display text-xl font-bold text-foreground">
                  {projects.length}
                </div>
                <div className="font-mono text-[11px] text-muted-foreground">
                  Verified Projects &amp; Systems
                </div>
              </div>
              <div>
                <div className="font-display text-xl font-bold text-foreground">
                  AI + ML
                </div>
                <div className="font-mono text-[11px] text-muted-foreground">
                  PyTorch · AST · XAI · MLOps
                </div>
              </div>
              <div>
                <div className="font-display text-xl font-bold text-foreground">
                  Full-Stack
                </div>
                <div className="font-mono text-[11px] text-muted-foreground">
                  Next.js · FastAPI · Prisma
                </div>
              </div>
              <div>
                <div className="font-display text-xl font-bold text-foreground">
                  Chennai
                </div>
                <div className="font-mono text-[11px] text-muted-foreground">
                  B.Tech AI &amp; Data Science
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Interactive System Visual */}
          <motion.div
            {...fadeUp(0.18)}
            className="lg:col-span-5"
          >
            <ArchitectureTopology />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

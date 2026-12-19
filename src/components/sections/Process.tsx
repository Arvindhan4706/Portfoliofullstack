"use client";

import { useRef } from "react";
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
    desc: "Understand the problem and requirements.",
    color: "text-on-primary-container",
  },
  {
    num: "02",
    title: "Architect",
    desc: "Research, plan and design the solution.",
    color: "text-on-primary-container",
  },
  {
    num: "03",
    title: "Engineer",
    desc: "Build the application and integrate systems.",
    color: "text-tertiary",
  },
  {
    num: "04",
    title: "Validate",
    desc: "Test, optimize and refine.",
    color: "text-tertiary",
  },
  {
    num: "05",
    title: "Deploy",
    desc: "Release and continuously improve.",
    color: "text-on-surface",
  },
];

export const Process = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReduced = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 82%", "center 40%"],
  });
  const beamProgress = useSpring(
    useTransform(scrollYProgress, [0, 1], [0.08, 1]),
    { stiffness: 160, damping: 24 }
  );

  return (
    <section
      ref={sectionRef}
      id="process"
      className="py-24 border-b border-outline-variant"
    >
      <div className="max-w-7xl mx-auto px-6 flex flex-col gap-8">
        <Reveal>
          <span className="font-label text-[11px] tracking-[0.08em] text-on-primary-container uppercase">
            EXECUTION MODEL
          </span>
          <h2 className="font-display text-4xl sm:text-5xl md:text-[64px] md:leading-[64px] tracking-[0.02em] text-on-surface uppercase mt-1">
            DEVELOPMENT PROCESS
          </h2>
        </Reveal>

        <div className="relative">
          {/* Desktop Scroll-Scrubbed Execution Beam */}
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
            stagger={0.08}
            className="grid grid-cols-1 md:grid-cols-5 gap-4 items-stretch"
          >
            {steps.map((s) => (
              <StaggerItem key={s.num} className="h-full">
                <motion.article
                  whileHover={{ y: -4 }}
                  transition={{ type: "spring", stiffness: 360, damping: 24 }}
                  className="bg-surface-container border border-outline-variant hover:border-primary/60 rounded-lg p-6 flex flex-col gap-2 h-full transition-colors duration-300"
                >
                  <span className={`font-display text-5xl tabular-nums ${s.color}`}>
                    {s.num}
                  </span>
                  <h3 className="font-headline text-lg font-semibold text-on-surface uppercase">
                    {s.title}
                  </h3>
                  <p className="font-body text-[13px] leading-5 text-on-surface-variant">
                    {s.desc}
                  </p>
                </motion.article>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </div>
    </section>
  );
};

"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
} from "framer-motion";
import { ArrowDown, Terminal } from "lucide-react";
import { siteConfig } from "@/data/site";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { STUDIO_EASE } from "@/components/motion/MotionPrimitives";

const roles = [
  "AI ENGINEER",
  "FULL-STACK DEVELOPER",
  "SOFTWARE ENGINEER",
  "PRODUCT BUILDER",
];

export const Hero = () => {
  const [roleIndex, setRoleIndex] = useState(0);
  const prefersReduced = usePrefersReducedMotion();
  const heroRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const watermarkY = useTransform(scrollYProgress, [0, 1], [0, 56]);
  const watermarkX = useTransform(scrollYProgress, [0, 1], [0, -32]);
  const copyY = useTransform(scrollYProgress, [0, 1], [0, 24]);
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, 42]);
  const portraitScale = useTransform(scrollYProgress, [0, 1], [1, 0.96]);

  useEffect(() => {
    if (prefersReduced) return;
    const timer = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }, 2600);
    return () => clearInterval(timer);
  }, [prefersReduced]);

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

      <div className="relative max-w-7xl mx-auto px-6 py-16 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <motion.div
          style={prefersReduced ? undefined : { y: copyY }}
          className="lg:col-span-7 flex flex-col gap-6 will-change-transform"
        >
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: STUDIO_EASE }}
            className="inline-flex items-center self-start gap-2 px-4 py-1 rounded bg-primary-container border border-primary text-on-primary-container"
          >
            <Terminal size={14} aria-hidden="true" />
            <span className="font-label text-[11px] leading-[16px] tracking-[0.08em] font-medium uppercase">
              NEXORA DIGITAL {"//"} CHENNAI, INDIA
            </span>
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
              ENGINEERING INTELLIGENT DIGITAL EXPERIENCES.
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
                href="#featured-work"
                className="group inline-flex items-center justify-center gap-2 px-6 py-4 rounded bg-gradient-to-r from-primary to-primary-container text-on-primary border border-primary"
              >
                <span className="font-label text-[13px] leading-[18px] tracking-[0.06em] font-semibold uppercase">
                  Explore My Work
                </span>
                <ArrowDown
                  size={18}
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:translate-y-0.5"
                />
              </Link>
            </motion.div>
            <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded bg-surface-container text-on-surface border border-outline transition-colors hover:border-primary hover:bg-surface-container-high"
              >
                <span className="font-label text-[13px] leading-[18px] tracking-[0.06em] font-semibold uppercase">
                  Let&apos;s Collaborate
                </span>
              </Link>
            </motion.div>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          style={prefersReduced ? undefined : { y: portraitY, scale: portraitScale }}
          transition={{ duration: 0.65, delay: 0.14, ease: STUDIO_EASE }}
          className="lg:col-span-5 flex justify-center lg:justify-end will-change-transform"
        >
          <div className="group relative w-full max-w-sm rounded-lg overflow-hidden border border-outline bg-surface-container hover:border-primary/70 transition-colors duration-300 shadow-[0_24px_70px_-30px_rgba(229,9,20,0.45)]">
            <div className="relative aspect-[3/4] overflow-hidden">
              <Image
                src="/stitch/arvindhan_portrait.jpg"
                alt={`Studio editorial portrait of ${siteConfig.name}`}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 384px"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </div>
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-surface via-surface/80 to-transparent p-6 flex flex-col gap-1">
              <span className="font-label text-[11px] leading-[16px] tracking-[0.08em] font-medium text-tertiary uppercase">
                B.TECH AI &amp; DATA SCIENCE
              </span>
              <span className="font-headline text-[18px] leading-[24px] font-semibold text-on-surface">
                {siteConfig.education.institution}
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

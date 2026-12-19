"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { siteConfig } from "@/data/site";
import {
  Reveal,
  ScrollScaleFrame,
  ScrollParallax,
  ScrollBeamDivider,
} from "@/components/motion/MotionPrimitives";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

export const About = () => {
  const prefersReduced = usePrefersReducedMotion();

  return (
    <section id="about" className="py-24 border-b border-outline-variant">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <Reveal direction="right" className="lg:col-span-5 relative">
          <ScrollScaleFrame>
            <motion.div
              animate={prefersReduced ? undefined : { y: [0, -5, 0] }}
              transition={
                prefersReduced
                  ? undefined
                  : { duration: 6.2, repeat: Infinity, ease: "easeInOut" }
              }
              className="group rounded-lg overflow-hidden border border-outline hover:border-primary/70 bg-gradient-to-b from-[#f5f3ee] via-[#eae6dd] to-[#dcd5c9] transition-colors duration-300 shadow-[0_24px_60px_-28px_rgba(0,0,0,0.9)]"
            >
              <div className="relative aspect-square overflow-hidden pt-4">
                <Image
                  src="/profile/arvindhan-profile.png"
                  alt={`${siteConfig.name} — AI & Full-Stack Engineer`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 480px"
                  className="object-contain object-top scale-[1.08] transition-transform duration-700 ease-out group-hover:scale-[1.12]"
                />
              </div>
            </motion.div>
          </ScrollScaleFrame>
          <div className="mt-4 inline-flex items-center gap-2 px-4 py-1.5 rounded bg-surface-container border border-outline-variant">
            <span className="relative flex w-2 h-2">
              {!prefersReduced && (
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-success opacity-75" />
              )}
              <span className="relative inline-flex w-2 h-2 rounded-full bg-success" />
            </span>
            <span className="font-label text-[11px] leading-[16px] tracking-[0.08em] font-medium text-on-surface-variant uppercase">
              EXPECTED GRADUATION: {siteConfig.education.graduation.toUpperCase()}
            </span>
          </div>
        </Reveal>

        <ScrollParallax yOffset={[20, -20]} className="lg:col-span-7">
          <Reveal direction="left" delay={0.08} className="flex flex-col gap-6">
            <span className="font-label text-[11px] leading-[16px] tracking-[0.08em] font-medium text-on-primary-container uppercase">
              EPISODE SYNOPSIS {"//"} PROFILE
            </span>
            <h2 className="font-display text-[36px] leading-[38px] md:text-[64px] md:leading-[64px] tracking-[0.02em] text-on-surface uppercase">
              ABOUT THE ENGINEER.
            </h2>
            <p className="font-body text-[18px] leading-[28px] text-on-surface-variant max-w-prose">
              {siteConfig.about.intro}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <motion.div
                whileHover={{ y: -3 }}
                transition={{ type: "spring", stiffness: 360, damping: 24 }}
                className="bg-surface-container border border-outline-variant hover:border-tertiary/60 rounded p-4 transition-colors"
              >
                <span className="font-label text-[10px] leading-[14px] tracking-[0.1em] font-medium text-tertiary uppercase block mb-1">
                  TECHNICAL INTERESTS
                </span>
                <p className="font-body text-[13px] leading-[20px] text-on-surface">
                  LLM systems, AST codebase intelligence, real-time web apps, and
                  workflow automation.
                </p>
              </motion.div>
              <motion.div
                whileHover={{ y: -3 }}
                transition={{ type: "spring", stiffness: 360, damping: 24 }}
                className="bg-surface-container border border-outline-variant hover:border-primary/60 rounded p-4 transition-colors"
              >
                <span className="font-label text-[10px] leading-[14px] tracking-[0.1em] font-medium text-on-primary-container uppercase block mb-1">
                  PHILOSOPHY
                </span>
                <p className="font-body text-[13px] leading-[20px] text-on-surface">
                  {siteConfig.philosophy}
                </p>
              </motion.div>
            </div>
            <div>
              <ScrollBeamDivider className="mb-6" />
              <motion.div
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="inline-block"
              >
                <Link
                  href="/about"
                  className="group inline-flex items-center gap-2 px-6 py-4 rounded bg-surface-container text-on-surface border border-outline hover:border-primary transition-colors"
                >
                  <span className="font-label text-[13px] leading-[18px] tracking-[0.06em] font-semibold uppercase">
                    Explore About
                  </span>
                  <ArrowRight
                    size={18}
                    aria-hidden="true"
                    className="transition-transform duration-200 group-hover:translate-x-1"
                  />
                </Link>
              </motion.div>
            </div>
          </Reveal>
        </ScrollParallax>
      </div>
    </section>
  );
};

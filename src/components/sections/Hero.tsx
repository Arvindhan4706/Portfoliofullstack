"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Pause, Play } from "lucide-react";
import { projects } from "@/data/projects";
import { ProjectSchematic } from "@/components/visuals/ProjectSchematic";
import { BrandMark } from "@/components/layout/Navbar";
import { RollText, STUDIO_EASE } from "@/components/motion/MotionPrimitives";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

const rotatingTaglines = [
  "Creativity meets functionality.",
  "We make complex things feel simple.",
  "Simple for people. Powerful for business.",
  "Digital experiences, built around you.",
];

const marqueeWords = [
  "Web Design",
  "Development",
  "E-commerce",
  "Interactive",
  "Branding",
  "Apps",
  "AI",
];

// Varied masonry heights matching reference.mp4 Sheet 1 frames 5–8
const masonryHeights = [
  "h-[240px] md:h-[290px]",
  "h-[280px] md:h-[360px]",
  "h-[220px] md:h-[250px]",
  "h-[270px] md:h-[330px]",
  "h-[240px] md:h-[280px]",
];

// Split all 20 projects cleanly across 4 staggered vertical gallery columns
const galleryColumns = [
  projects.filter((_, i) => i % 4 === 0),
  projects.filter((_, i) => i % 4 === 1),
  projects.filter((_, i) => i % 4 === 2),
  projects.filter((_, i) => i % 4 === 3),
];

export const Hero = () => {
  const [taglineIdx, setTaglineIdx] = useState(0);
  const [motionPaused, setMotionPaused] = useState(false);
  const prefersReduced = usePrefersReducedMotion();

  useEffect(() => {
    if (prefersReduced || motionPaused) return;
    const id = setInterval(() => {
      setTaglineIdx((prev) => (prev + 1) % rotatingTaglines.length);
    }, 3200);
    return () => clearInterval(id);
  }, [prefersReduced, motionPaused]);

  const paused = prefersReduced || motionPaused;

  return (
    <section
      id="hero"
      data-chapter="dark"
      data-tone="dark"
      className="relative bg-transparent pt-24 md:pt-[104px] overflow-hidden"
    >
      {/* Subtle radial studio vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[1150px] h-[680px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.068)_0%,rgba(255,255,255,0.015)_42%,transparent_72%)]"
      />

      <div className="relative max-w-[1100px] mx-auto px-6 flex flex-col items-center text-center pb-8 md:pb-10">
        {/* Top-center rotating glass pill */}
        <div className="inline-flex items-center gap-2.5 mb-5">
          <span className="w-8 h-8 rounded-full bg-[#141414] border border-white/[0.14] flex items-center justify-center text-[#f4f4f2] shrink-0">
            <BrandMark className="w-4 h-4" />
          </span>
          <div className="relative rounded-full border border-white/[0.14] bg-white/[0.04] backdrop-blur-md px-4 py-1.5 min-w-[248px] h-8 flex items-center justify-center overflow-hidden">
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={rotatingTaglines[taglineIdx]}
                initial={{ y: 10, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -10, opacity: 0 }}
                transition={{ duration: 0.32, ease: STUDIO_EASE }}
                className="text-[13px] italic font-light text-[#f4f4f2]/85 tracking-[-0.01em] whitespace-nowrap"
              >
                {rotatingTaglines[taglineIdx]}
              </motion.span>
            </AnimatePresence>
          </div>
        </div>

        {/* Kicker — exact Stitch .hero__kicker */}
        <span className="text-[12px] md:text-[13px] tracking-[0.16em] font-medium uppercase text-[#f4f4f2]/62 mb-4">
          Website Design &amp; Development Studio
        </span>

        {/* Main H1 — exact Stitch Inter Tight tight geometric display */}
        <h1 className="text-[42px] sm:text-[62px] md:text-[74px] lg:text-[82px] font-normal leading-[0.96] tracking-[-0.048em] text-[#f4f4f2] max-w-[880px] text-balance">
          We don&apos;t build ordinary websites.
        </h1>

        <p className="mt-5 text-[16px] md:text-[19px] font-light leading-[1.42] tracking-[-0.015em] text-[#f4f4f2]/90 max-w-xl">
          We create interactive, thoughtful and tailor-made digital experiences
          for businesses that want to be different.
        </p>

        <p className="mt-2.5 text-[13.5px] md:text-[14.5px] font-light leading-[1.55] text-[#f4f4f2]/55 max-w-lg">
          From the first idea to the final interaction, we design and build your
          digital presence around your business, your audience and your vision.
        </p>

        {/* CTA Buttons with + You micro-reveal and vertical text roll */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/contact"
            className="group inline-flex items-center gap-2.5 rounded-[16px] bg-[#f4f4f2] text-black px-5 sm:px-6 py-3 text-[14.5px] font-medium tracking-[-0.01em] hover:bg-white transition-transform duration-200 hover:scale-[1.02] active:scale-[0.98]"
          >
            <span className="inline-flex items-center gap-0 group-hover:gap-1.5 transition-all duration-300">
              <span className="w-6 h-6 rounded-full bg-black text-[#f4f4f2] flex items-center justify-center transition-transform duration-300 group-hover:rotate-45 shrink-0">
                <BrandMark className="w-3.5 h-3.5" />
              </span>
              <span className="max-w-0 overflow-hidden opacity-0 group-hover:max-w-[48px] group-hover:opacity-100 transition-all duration-300 text-[12px] font-medium text-black/65 whitespace-nowrap">
                + You
              </span>
            </span>
            <RollText>Start a Project</RollText>
          </Link>
          <Link
            href="/projects"
            className="group inline-flex items-center justify-center rounded-[16px] border border-white/[0.16] bg-white/[0.04] text-[#f4f4f2] px-6 py-3 text-[14.5px] font-normal tracking-[-0.01em] hover:bg-white/[0.09] hover:border-white/30 transition-all duration-200"
          >
            <RollText>Explore Our Work</RollText>
          </Link>
        </div>

        {/* Badge below buttons */}
        <div className="mt-4 inline-flex items-center gap-2 text-[10.5px] tracking-[0.2em] uppercase text-[#f4f4f2]/45">
          <span className="relative flex w-1.5 h-1.5">
            {!paused && (
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#ff3b3b] opacity-75" />
            )}
            <span className="relative inline-flex w-1.5 h-1.5 rounded-full bg-[#ff3b3b]" />
          </span>
          <span>Build beyond the ordinary</span>
        </div>
      </div>

      {/* Horizontal Marquee Strip with soft edge fade mask */}
      <div className="relative border-t border-b border-white/[0.08] py-4 overflow-hidden ts-marquee-mask">
        <div
          className="flex w-max animate-marquee-left items-center"
          style={{
            animationPlayState: paused ? "paused" : "running",
            animationDuration: "25s",
          }}
        >
          {[...marqueeWords, ...marqueeWords, ...marqueeWords, ...marqueeWords].map(
            (word, idx) => (
              <div key={`${word}-${idx}`} className="flex items-center">
                <span className="text-[13px] md:text-[14px] font-light tracking-[0.06em] uppercase text-[#f4f4f2]/65 px-6 md:px-10 whitespace-nowrap">
                  {word}
                </span>
                <BrandMark className="w-3.5 h-3.5 text-[#f4f4f2]/30 shrink-0" />
              </div>
            )
          )}
        </div>
      </div>

      {/* Full-Bleed 4-Column Masonry Work Gallery Wall (All 20 Projects) */}
      <div className="relative">
        {/* Sticky Pause Motion control (.hero-gallery__ui pattern) */}
        <div className="pointer-events-none absolute inset-0 z-20 flex flex-col items-end px-4 md:px-7 py-3">
          <button
            type="button"
            onClick={() => setMotionPaused((p) => !p)}
            className="pointer-events-auto sticky top-24 inline-flex items-center gap-2 rounded-[10px] border border-white/[0.16] bg-[#0e0e0e]/85 backdrop-blur-md px-3.5 py-2 text-[10px] font-medium tracking-[0.12em] uppercase text-[#f4f4f2]/85 hover:text-[#f4f4f2] hover:border-white/35 transition-colors shadow-lg"
          >
            {paused ? <Play size={11} /> : <Pause size={11} />}
            <span>{paused ? "Play Motion" : "Pause Motion"}</span>
          </button>
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-black/70 to-transparent z-10"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0b0b0b] to-transparent z-10"
        />

        <div className="h-[640px] md:h-[860px] lg:h-[980px] overflow-hidden grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4 px-2 md:px-4">
          {galleryColumns.map((col, colIdx) => {
            const goingUp = colIdx % 2 === 0;
            const durationSec =
              colIdx === 0 ? 44 : colIdx === 1 ? 50 : colIdx === 2 ? 40 : 48;
            return (
              <div
                key={`col-${colIdx}`}
                className={`relative h-full overflow-hidden ${
                  colIdx >= 2
                    ? "hidden lg:block"
                    : colIdx === 1
                    ? "hidden sm:block"
                    : ""
                }`}
              >
                <div
                  className={`flex flex-col gap-3 md:gap-4 hover:[animation-play-state:paused] ${
                    goingUp ? "animate-marquee-up" : "animate-marquee-down"
                  }`}
                  style={{
                    animationPlayState: paused ? "paused" : "running",
                    animationDuration: `${durationSec}s`,
                  }}
                >
                  {[...col, ...col].map((project, itemIdx) => {
                    const heightClass =
                      masonryHeights[(itemIdx + colIdx) % masonryHeights.length];
                    return (
                      <Link
                        key={`${project.slug}-${itemIdx}`}
                        href={`/projects/${project.slug}`}
                        data-cursor="View Project"
                        className="group relative block w-full bg-[#141414] overflow-hidden transition-transform duration-500 hover:z-10"
                      >
                        <ProjectSchematic
                          project={project}
                          eager
                          heightClass={heightClass}
                        />
                        {/* Subtle 4-corner Figma frame handles on hover */}
                        <span aria-hidden="true" className="pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                          <span className="absolute top-1.5 left-1.5 w-2 h-2 rounded-full bg-[#f4f4f2] border border-black/60 shadow-sm" />
                          <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#f4f4f2] border border-black/60 shadow-sm" />
                          <span className="absolute bottom-1.5 left-1.5 w-2 h-2 rounded-full bg-[#f4f4f2] border border-black/60 shadow-sm" />
                          <span className="absolute bottom-1.5 right-1.5 w-2 h-2 rounded-full bg-[#f4f4f2] border border-black/60 shadow-sm" />
                        </span>
                        <div className="absolute inset-0 bg-gradient-to-t from-black/82 via-black/15 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
                          <span className="text-[11px] font-medium tracking-[0.14em] uppercase text-[#f4f4f2]">
                            {project.title}
                          </span>
                          <span className="text-[10px] tracking-[0.1em] uppercase text-[#f4f4f2]/70 mt-0.5">
                            {project.primaryCategoryLabel}
                          </span>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

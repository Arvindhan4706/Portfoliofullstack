"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Pause, Play } from "lucide-react";
import { projects } from "@/data/projects";
import {
  Reveal,
  ScrollWordReveal,
  STUDIO_EASE,
} from "@/components/motion/MotionPrimitives";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

const showcaseProjects = projects
  .filter((p) => p.image && p.status === "Live")
  .slice(0, 6);

export const IdeaSection = () => {
  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const prefersReduced = usePrefersReducedMotion();

  useEffect(() => {
    if (prefersReduced || paused || showcaseProjects.length === 0) return;
    const id = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % showcaseProjects.length);
    }, 3600);
    return () => clearInterval(id);
  }, [prefersReduced, paused]);

  const active = showcaseProjects[activeIdx] ?? projects[0];

  return (
    <section
      id="idea"
      data-chapter="dark"
      data-tone="dark"
      className="relative bg-[#0b0b0b] text-[#f4f4f2] overflow-hidden"
      style={{ boxShadow: "0 24px 60px -30px rgba(0,0,0,0.45)" }}
    >
      {/* Subtle Concentric Orbital Diagram SVG (mirrors teseract.in data-idea-diagram) */}
      <svg
        viewBox="0 0 1440 900"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-24 w-full h-auto opacity-[0.07]"
      >
        <ellipse cx="900" cy="450" rx="680" ry="300" stroke="#f4f4f2" strokeWidth="1" />
        <ellipse cx="900" cy="450" rx="500" ry="220" stroke="#f4f4f2" strokeWidth="1" />
        <ellipse cx="900" cy="450" rx="320" ry="140" stroke="#f4f4f2" strokeWidth="1" />
      </svg>

      {/* Upper Giant Headline */}
      <div className="relative max-w-[1344px] mx-auto px-6 md:px-12 pt-24 md:pt-36">
        <Reveal className="flex flex-wrap items-center justify-between gap-4 mb-8 text-[11px] tracking-[0.14em] uppercase text-[#f4f4f2]/45">
          <span>Arvindhan SM · NEXORA DIGITAL</span>
          <div className="flex flex-wrap items-center gap-4">
            <span>Strategy and Design</span>
            <span className="text-white/20">·</span>
            <span>UX Design</span>
            <span className="text-white/20">·</span>
            <span>UI Design</span>
            <span className="text-white/20">·</span>
            <span>Technology and Storytelling</span>
          </div>
        </Reveal>

        <Reveal>
          <h2 className="text-[42px] sm:text-[64px] md:text-[88px] lg:text-[104px] font-light leading-[1.02] tracking-[-0.048em] text-[#f4f4f2] pb-2">
            Your business is unique.
            <br />
            Your website should be too.
          </h2>
        </Reveal>
      </div>

      {/* Gloved hand pinching thread editorial photograph */}
      <div className="relative w-full max-w-[1440px] mx-auto mt-6 md:mt-10 overflow-hidden">
        <div className="relative aspect-[16/7] w-full">
          <Image
            src="/teseract/idea_thread.jpg"
            alt="Minimalist studio photograph of a gloved hand pinching a taut silver thread"
            fill
            sizes="100vw"
            className="object-cover object-left"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0b0b0b]/45 via-transparent to-[#0b0b0b]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#0b0b0b]/85"
          />
        </div>
      </div>

      {/* Lower Asymmetric Split: Scroll Word Reveal + Laptop on Stone */}
      <div className="relative max-w-[1344px] mx-auto px-6 md:px-12 pb-24 md:pb-36 pt-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
        <div className="lg:col-span-5 flex flex-col gap-10">
          <ScrollWordReveal
            text="You don’t need another template. You don’t need a website that looks like everyone else’s. You need something that feels like you. That’s what we build."
            className="text-[24px] md:text-[30px] font-light leading-[1.3] tracking-[-0.025em] text-[#f4f4f2]"
          />
          <ScrollWordReveal
            text="We combine strategy, design, technology, interaction and storytelling to create websites and digital experiences made specifically for your brand."
            className="text-[20px] md:text-[26px] font-light leading-[1.36] tracking-[-0.02em] text-[#f4f4f2]"
          />
        </div>

        <div className="lg:col-span-7 relative">
          <div className="relative rounded-[28px] overflow-hidden bg-[#0b0b0b]">
            <div className="relative aspect-[16/10] w-full">
              <Image
                src="/teseract/idea_laptop.jpg"
                alt="Modern silver laptop resting on sculptural travertine stone slabs"
                fill
                sizes="(max-width: 1024px) 100vw, 60vw"
                className="object-cover"
              />

              {/* Perspective-aligned live screen reel inside laptop bezel */}
              <Link
                href={`/projects/${active.slug}`}
                data-cursor="View Project"
                aria-label={`View ${active.title} case study`}
                className="group absolute top-[14.8%] left-[41.4%] w-[32.5%] aspect-[16/10.7] rotate-[3.5deg] skew-y-[1.4deg] overflow-hidden rounded-[2px] bg-black shadow-2xl hidden sm:block"
              >
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={active.slug}
                    initial={{ opacity: 0, scale: 1.04 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.45, ease: STUDIO_EASE }}
                    className="relative w-full h-full"
                  >
                    {active.image && (
                      <Image
                        src={active.image}
                        alt={`${active.title} live preview`}
                        fill
                        sizes="360px"
                        className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                      />
                    )}
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-transparent to-transparent px-3 py-2 flex items-end justify-end">
                      <span className="text-[9px] tracking-[0.14em] uppercase text-[#f4f4f2]/90">
                        {active.title}
                      </span>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </Link>
            </div>

            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              aria-label={paused ? "Resume project reel" : "Pause project reel"}
              className="mt-4 inline-flex items-center gap-2 rounded-full border border-white/[0.14] bg-white/[0.04] px-4 py-2 text-[11px] tracking-[0.08em] uppercase text-[#f4f4f2]/75 hover:text-[#f4f4f2] hover:border-white/30 transition-colors"
            >
              {paused ? <Play size={11} /> : <Pause size={11} />}
              <span>{paused ? "Play the reel" : "Pause the reel"}</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

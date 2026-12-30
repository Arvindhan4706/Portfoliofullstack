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
      className="relative bg-[#0b0b0b] text-[#f4f4f2] overflow-hidden rounded-b-[32px] md:rounded-b-[48px] shadow-[0_32px_80px_-24px_rgba(0,0,0,0.65)] z-10"
    >
      {/* Upper Giant Headline + Gloved Hand Pulling Thread with Callout Node Lines */}
      <div className="relative max-w-[1440px] mx-auto pt-20 md:pt-32">
        <div className="px-6 md:px-12 flex items-center justify-end mb-4 text-[10px] sm:text-[11px] tracking-[0.14em] uppercase text-[#f4f4f2]/55">
          <span>{`ARVINDHAN SM`} · LEXUS Creative Studios</span>
        </div>

        <Reveal className="relative z-10 px-6 md:px-12">
          <h2 className="text-[42px] sm:text-[68px] md:text-[96px] lg:text-[124px] font-light leading-[0.93] tracking-[-0.055em] text-[#f4f4f2] whitespace-normal lg:whitespace-nowrap">
            Your business is unique.
            <br />
            Your website should be too.
          </h2>
        </Reveal>

        {/* Gloved hand pinching taut thread + SVG callout diagram matching reference.mp4 Sheet 1 */}
        <div className="relative w-full max-w-[1440px] mx-auto -mt-4 sm:-mt-8 md:-mt-12 overflow-hidden select-none">
          <div className="relative aspect-[16/7.2] w-full">
            <Image
              src="/assets/idea/idea-hand-dk.webp"
              alt="Minimalist studio photograph of a gloved hand pinching a taut silver thread"
              fill
              sizes="100vw"
              loading="eager"
              className="object-cover object-[left_68%]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0b0b0b]/60 via-transparent to-[#0b0b0b]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#0b0b0b]/85"
            />

            {/* Callout lines + dots radiating from gloved hand pinch point (reference.mp4 Sheet 1) */}
            <svg
              viewBox="0 0 1440 620"
              fill="none"
              aria-hidden="true"
              className="hidden sm:block pointer-events-none absolute inset-0 w-full h-full"
            >
              {/* Connecting lines from hand pinch (~270, 395) */}
              <line x1="270" y1="390" x2="430" y2="145" stroke="rgba(244,244,242,0.28)" strokeWidth="1" />
              <line x1="270" y1="390" x2="660" y2="275" stroke="rgba(244,244,242,0.24)" strokeWidth="1" />
              <line x1="270" y1="390" x2="455" y2="485" stroke="rgba(244,244,242,0.28)" strokeWidth="1" />
              <line x1="660" y1="275" x2="980" y2="415" stroke="rgba(244,244,242,0.2)" strokeWidth="1" />

              {/* Subtle orbital anchor dots */}
              <circle cx="270" cy="390" r="3.5" fill="#f4f4f2" />
              <circle cx="430" cy="145" r="3" fill="#f4f4f2" />
              <circle cx="660" cy="275" r="3" fill="#f4f4f2" />
              <circle cx="980" cy="415" r="3" fill="#f4f4f2" />
              <circle cx="455" cy="485" r="3" fill="#f4f4f2" />
            </svg>

            {/* Floating Typography Labels aligned to dots */}
            <div className="hidden sm:block pointer-events-none absolute inset-0 text-[10px] md:text-[11px] tracking-[0.14em] uppercase text-[#f4f4f2]/72 leading-[1.3]">
              <span className="absolute left-[31%] top-[21%]">
                Strategy<br />and design
              </span>
              <span className="absolute left-[47%] top-[42%]">
                UX design
              </span>
              <span className="absolute left-[69.5%] top-[64.5%]">
                UI design
              </span>
              <span className="absolute left-[33%] top-[76%]">
                Technology<br />and storytelling
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Lower Asymmetric Split: Scroll Word Reveal + Laptop on Stone */}
      <div className="relative max-w-[1440px] mx-auto px-6 md:px-12 pb-20 md:pb-32 pt-4 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
        <div className="lg:col-span-4 flex flex-col gap-10">
          <ScrollWordReveal
            text="You don’t need another template. You don’t need a website that looks like everyone else’s. You need something that feels like you. That’s what we build."
            className="text-[22px] md:text-[26px] font-light leading-[1.32] tracking-[-0.025em] text-[#f4f4f2]"
          />
          <ScrollWordReveal
            text="We combine strategy, design, technology, interaction and storytelling to create websites and digital experiences made specifically for your brand."
            className="text-[20px] md:text-[24px] font-light leading-[1.36] tracking-[-0.02em] text-[#f4f4f2]"
          />
          <div>
            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              aria-label={paused ? "Resume project reel" : "Pause project reel"}
              className="inline-flex items-center gap-2 rounded-full border border-white/[0.14] bg-white/[0.04] px-4 py-2 text-[11px] tracking-[0.08em] uppercase text-[#f4f4f2]/75 hover:text-[#f4f4f2] hover:border-white/30 transition-colors"
            >
              {paused ? <Play size={11} /> : <Pause size={11} />}
              <span>{paused ? "Play the reel" : "Pause the reel"}</span>
            </button>
          </div>
        </div>

        <div className="lg:col-span-8 relative lg:-mr-12">
          <div className="relative rounded-[28px] overflow-hidden bg-[#0b0b0b]">
            <div className="relative aspect-[16/10] w-full">
              <Image
                src="/assets/projects/sterling-industrial.png"
                alt="Modern silver laptop resting on sculptural travertine stone slabs"
                fill
                sizes="(max-width: 1024px) 100vw, 66vw"
                loading="eager"
                className="object-cover"
              />

              {/* Perspective-aligned live screen reel matched to idea_laptop.jpg bezel */}
              <Link
                href={`/projects/${active.slug}`}
                data-cursor="View Project"
                aria-label={`View ${active.title} case study`}
                className="group absolute top-[14.2%] left-[40.8%] w-[33.2%] aspect-[16/10.5] rotate-[3.1deg] skew-y-[1.2deg] overflow-hidden rounded-[2px] bg-black shadow-2xl hidden sm:block"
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
                        sizes="420px"
                        className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                      />
                    )}
                  </motion.div>
                </AnimatePresence>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

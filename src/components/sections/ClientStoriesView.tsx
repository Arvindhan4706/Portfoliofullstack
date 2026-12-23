"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { siteConfig } from "@/data/site";
import { BrandMark } from "@/components/layout/Navbar";
import { CornerDots, Reveal, RollText, STUDIO_EASE } from "@/components/motion/MotionPrimitives";

const experiencePoints = [
  { num: "01", text: "We communicate.", tint: "bg-white" },
  { num: "02", text: "We share progress.", tint: "bg-[#faf9f7]" },
  { num: "03", text: "We ask questions.", tint: "bg-[#f8f7f5]" },
  { num: "04", text: "We listen to feedback.", tint: "bg-gradient-to-br from-[#ffffff] to-[#f9ebe8]" },
  { num: "05", text: "And we build together.", tint: "bg-gradient-to-br from-[#fdf5f3] to-[#f4d7d4]" },
];

export const ClientStoriesView = () => {
  return (
    <div className="flex-1">
      {/* S1 — Dark hero (reference.mp4 Sheet 9) */}
      <section
        data-chapter="dark"
        data-tone="dark"
        className="relative bg-transparent text-[var(--ink)] pt-36 pb-24 md:pt-44 md:pb-32 text-center transition-colors duration-500"
      >
        <div className="max-w-4xl mx-auto px-6 space-y-6 flex flex-col items-center">
          <Reveal>
            <span className="pill-label">Client Stories</span>
          </Reveal>
          <Reveal delay={0.04}>
            <h1 className="text-[44px] sm:text-[64px] md:text-[82px] font-light leading-[1.0] tracking-[-0.05em]">
              We can talk about our work.
              <br />
              <span className="text-[#f4f4f2]/55">
                But our clients can tell the story better.
              </span>
            </h1>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="text-[16px] md:text-[18px] font-light text-[#f4f4f2]/62 max-w-xl">
              We believe the best measure of our work is what our clients think
              after working with us.
            </p>
          </Reveal>
        </div>
      </section>

      {/* S2 — Light 5-column horizontal collaboration cards + rounded review bar (reference.mp4 Sheet 10) */}
      <section
        id="experience"
        data-chapter="light"
        data-tone="light"
        className="relative bg-transparent text-[var(--ink)] py-24 md:py-36 transition-colors duration-500"
      >
        <div className="max-w-[1344px] mx-auto px-6 md:px-12 space-y-8">
          <Reveal className="text-center max-w-2xl mx-auto space-y-4 mb-10 flex flex-col items-center">
            <span className="pill-label">Client Experience</span>
            <h2 className="text-[42px] sm:text-[58px] font-light leading-[1.02] tracking-[-0.045em]">
              Good work starts with good collaboration.
            </h2>
            <p className="text-[15px] font-light text-[#0b0b0b]/60">
              We don&apos;t disappear after sending a proposal.
            </p>
          </Reveal>

          {/* Unified rounded recessed outer frame wrapping 5 collaboration cards + callout (Stitch Sheet 10) */}
          <div className="relative rounded-[32px] border border-black/[0.08] bg-[#f7f7f5] p-4 sm:p-6 md:p-7 space-y-5 shadow-[0_24px_60px_-30px_rgba(0,0,0,0.16)]">
            <CornerDots />
            <div className="relative z-[2] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
              {experiencePoints.map((pt, idx) => (
                <motion.div
                  key={pt.num}
                  initial={{ opacity: 0.45, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{ duration: 0.38, delay: idx * 0.04, ease: STUDIO_EASE }}
                  className={`rounded-[20px] border border-black/[0.08] ${pt.tint} p-6 min-h-[210px] flex flex-col justify-between shadow-[0_8px_24px_-18px_rgba(0,0,0,0.12)]`}
                >
                  <span className="text-[11px] tabular-nums text-[#0b0b0b]/45">
                    <span className="text-[#0b0b0b] font-medium">{pt.num}</span> /05
                  </span>
                  <div className="text-[22px] font-light leading-[1.15] tracking-[-0.03em] text-[#0b0b0b]">
                    {pt.text}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Caption strip directly anchored inside the unified frame */}
            <Reveal className="relative z-[2] rounded-[22px] border border-black/[0.07] bg-white/90 text-[#0b0b0b] px-6 py-5 flex flex-col sm:flex-row sm:items-center gap-4">
              <span className="w-10 h-10 rounded-full bg-[#f4f4f2] border border-black/[0.08] flex items-center justify-center shrink-0">
                <BrandMark className="w-5 h-5 text-[#0b0b0b]" />
              </span>
              <p className="text-[18px] md:text-[21px] font-light tracking-[-0.02em] text-[#0b0b0b]/84">
                Because the best results happen when the client isn&apos;t just
                watching the process.{" "}
                <em className="italic underline decoration-wavy underline-offset-4 decoration-[#fb2629]/75 text-[#0b0b0b]">
                  They&apos;re part of it.
                </em>
              </p>
            </Reveal>
          </div>

          {/* Centered floating "Worked with us?" bar matching Stitch Sheet 10 */}
          <Reveal className="relative max-w-2xl mx-auto rounded-[28px] border border-black/[0.09] bg-white text-[#0b0b0b] px-7 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-6 shadow-[0_18px_40px_-24px_rgba(0,0,0,0.16)]">
            <CornerDots />
            <div className="relative z-[2] flex items-center gap-4">
              <span className="w-10 h-10 rounded-full bg-[#f4f4f2] border border-black/[0.06] flex items-center justify-center shrink-0">
                <BrandMark className="w-5 h-5 text-[#0b0b0b]" />
              </span>
              <div>
                <div className="text-[20px] font-light tracking-[-0.02em]">
                  Worked with us?
                </div>
                <div className="text-[13px] font-light text-[#0b0b0b]/58">
                  We&apos;d love to hear what you thought.
                </div>
              </div>
            </div>

            <div className="relative z-[2] flex flex-col sm:items-end gap-1.5">
              <a
                href={`mailto:${siteConfig.email}?subject=Project%20Review%20%E2%80%94%20Teseract%20Creative%20Studios`}
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-[#0b0b0b] text-[#f4f4f2] px-7 py-3 text-[13px] font-medium hover:bg-black transition-transform hover:scale-[1.02]"
              >
                <RollText>Leave a Review</RollText>
                <ArrowRight size={14} />
              </a>
              <span className="text-[10px] tracking-[0.08em] uppercase text-[#0b0b0b]/45">
                {siteConfig.email}
              </span>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
};

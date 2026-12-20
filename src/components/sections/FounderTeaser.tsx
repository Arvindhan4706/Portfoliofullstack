"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { siteConfig } from "@/data/site";
import { Reveal, RollText } from "@/components/motion/MotionPrimitives";

export const FounderTeaser = () => {
  return (
    <section
      id="founder-teaser"
      data-chapter="light"
      data-tone="light"
      className="relative bg-white text-[#0b0b0b] py-28 md:py-40 overflow-hidden transition-colors"
    >
      {/* Warm founder accent radial glow (#f75817) mirroring teseract.in .fdt */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[520px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(247,88,23,0.16)_0%,rgba(255,118,46,0.06)_45%,transparent_72%)]"
      />

      <div className="relative max-w-[1200px] mx-auto px-6 md:px-12 text-center flex flex-col items-center gap-7">
        <Reveal>
          <span className="pill-label">The person behind NEXORA DIGITAL</span>
        </Reveal>

        <Reveal delay={0.04}>
          <h2 className="text-[52px] sm:text-[84px] md:text-[112px] lg:text-[128px] font-light leading-[0.94] tracking-[-0.052em] text-[#0b0b0b]">
            {siteConfig.name}
          </h2>
        </Reveal>

        {/* Minimal editorial founder portrait strip (matching data-fdr-strip) */}
        <Reveal delay={0.08}>
          <Link
            href="/about#founder"
            data-cursor="Meet Founder"
            className="group inline-flex items-center gap-4 rounded-full border border-black/[0.1] bg-[#f4f4f2] p-2 pr-6 shadow-[0_14px_38px_-14px_rgba(247,88,23,0.3)] hover:border-[#f75817]/50 transition-colors"
          >
            <span className="relative w-12 h-12 rounded-full overflow-hidden bg-[#eae6dd] shrink-0">
              <Image
                src="/profile/arvindhan-profile.png"
                alt={siteConfig.name}
                fill
                sizes="48px"
                loading="eager"
                className="object-cover object-top"
              />
            </span>
            <span className="text-[11px] sm:text-[12px] tracking-[0.16em] uppercase text-[#f75817] font-medium">
              Founder · AI &amp; Full-Stack Engineer · Product Builder
            </span>
          </Link>
        </Reveal>

        <Reveal delay={0.12}>
          <blockquote className="text-[22px] sm:text-[28px] md:text-[36px] font-light leading-[1.3] tracking-[-0.025em] text-[#0b0b0b]/85 max-w-2xl mt-2">
            &ldquo;Great design doesn&apos;t just look different. It makes
            people experience something differently.&rdquo;
          </blockquote>
        </Reveal>

        <Reveal delay={0.16}>
          <Link
            href="/about#founder"
            className="group mt-3 inline-flex items-center gap-2 rounded-full bg-[#0b0b0b] text-[#f4f4f2] px-7 py-3.5 text-[14px] font-medium hover:bg-black transition-transform duration-200 hover:scale-[1.02] active:scale-[0.98]"
          >
            <RollText>Meet the founder</RollText>
            <ArrowRight
              size={14}
              className="transition-transform duration-200 group-hover:translate-x-1"
            />
          </Link>
        </Reveal>
      </div>
    </section>
  );
};

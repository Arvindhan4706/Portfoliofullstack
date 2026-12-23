"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { siteConfig } from "@/data/site";
import { Reveal } from "@/components/motion/MotionPrimitives";

export const FounderTeaser = () => {
  return (
    <section
      id="founder-teaser"
      data-chapter="light"
      data-tone="light"
      className="relative bg-transparent text-[var(--ink)] py-24 md:py-36 overflow-hidden border-b border-black/[0.08] transition-colors duration-500"
    >
      {/* Clean 2-column editorial split matching reference.mp4 Sheet 3 */}
      <div className="max-w-[1344px] mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        <Reveal className="lg:col-span-6 space-y-5">
          <span className="inline-flex items-center rounded-full bg-[#0b0b0b] text-[#f4f4f2] px-3.5 py-1.5 text-[10px] tracking-[0.16em] uppercase font-medium">
            The Person Behind Teseract Creative Studios
          </span>
          <h2
            aria-label={siteConfig.name}
            className="text-[64px] sm:text-[96px] md:text-[124px] lg:text-[142px] font-light leading-[0.88] tracking-[-0.06em] text-[#0b0b0b]"
          >
            {siteConfig.shortName}
          </h2>
          <p className="text-[11px] sm:text-[12px] tracking-[0.18em] uppercase text-[#0b0b0b]/55">
            {siteConfig.name} · Founder · AI &amp; Full-Stack Engineer
          </p>

          {/* Minimal geometric accent line matching Sheet 3 */}
          <div aria-hidden="true" className="pt-4 flex items-center gap-3 text-[#0b0b0b]/35">
            <span className="w-24 h-[1px] bg-black/20" />
            <span className="w-2 h-2 border border-black/30 rotate-45" />
            <span className="w-16 h-[1px] bg-black/20" />
            <span className="w-3 h-3 bg-[#0b0b0b] [clip-path:polygon(50%_0%,100%_100%,0%_100%)]" />
          </div>
        </Reveal>

        <Reveal delay={0.08} className="lg:col-span-6 space-y-6">
          <div
            aria-hidden="true"
            className="text-[64px] leading-none font-serif text-[#f75817] select-none -mb-6"
          >
            &ldquo;
          </div>
          <blockquote className="text-[28px] sm:text-[36px] md:text-[42px] font-light leading-[1.18] tracking-[-0.032em] text-[#0b0b0b]/85 max-w-xl">
            Great design doesn&apos;t just look different. It makes people
            experience something differently.&rdquo;
          </blockquote>
          <div>
            <Link
              href="/about#founder"
              className="group inline-flex items-center gap-2 text-[14px] font-normal text-[#0b0b0b]/72 hover:text-[#0b0b0b] underline underline-offset-4 decoration-black/25 hover:decoration-black transition-colors"
            >
              <span>Meet the founder</span>
              <ArrowRight
                size={14}
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

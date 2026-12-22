"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { siteConfig } from "@/data/site";
import { Reveal } from "@/components/motion/MotionPrimitives";

export const FounderTeaser = () => {
  return (
    <section
      id="founder-teaser"
      data-chapter="dark"
      data-tone="dark"
      className="relative bg-black text-[#f4f4f2] py-24 md:py-36 overflow-hidden border-t border-white/[0.06]"
    >
      {/* Clean 2-column dark obsidian editorial split matching Stitch home_3.png */}
      <div className="max-w-[1344px] mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        <Reveal className="lg:col-span-6 space-y-5">
          <span className="inline-flex items-center gap-2 rounded-full bg-[#f4f4f2] text-[#0b0b0b] px-3.5 py-1.5 text-[10px] tracking-[0.16em] uppercase font-medium">
            The Person Behind
            <span className="text-[#0b0b0b]/60">NEXORA DIGITAL</span>
          </span>
          <h2
            aria-label={siteConfig.name}
            className="ts-fdr-silver text-[68px] sm:text-[104px] md:text-[128px] lg:text-[148px] font-light leading-[0.88] tracking-[-0.06em]"
          >
            {siteConfig.shortName}
          </h2>
          <p className="text-[11px] sm:text-[12px] tracking-[0.18em] uppercase text-[#f4f4f2]/52">
            {siteConfig.name} · Founder · AI &amp; Full-Stack Engineer
          </p>

          {/* Minimal geometric arc & triangle accent line matching Stitch home_3.png */}
          <svg viewBox="0 0 360 32" fill="none" aria-hidden="true" className="w-72 h-8 text-[#f4f4f2]/55 pt-2">
            <path d="M2 24 C30 4 70 4 98 24" stroke="currentColor" strokeWidth="1.2" />
            <line x1="110" y1="22" x2="180" y2="22" stroke="currentColor" strokeWidth="1" strokeDasharray="3 4" />
            <polyline points="190,22 205,10 220,22 245,22 258,12 272,22 318,22" stroke="currentColor" strokeWidth="1" />
            <polygon points="330,26 352,26 341,6" fill="#f4f4f2" />
            <polygon points="334,26 356,26 345,10" fill="#f75817" opacity="0.45" />
          </svg>
        </Reveal>

        <Reveal delay={0.08} className="lg:col-span-6 space-y-6 lg:border-l lg:border-white/[0.08] lg:pl-14">
          <div
            aria-hidden="true"
            className="text-[64px] leading-none font-serif text-[#f75817] select-none -mb-6"
          >
            &ldquo;
          </div>
          <blockquote className="text-[28px] sm:text-[36px] md:text-[42px] font-light leading-[1.18] tracking-[-0.032em] text-[#f4f4f2]/88 max-w-xl">
            <span className="text-[#f4f4f2]/58">Great design doesn&apos;t just look different.</span>{" "}
            It makes people experience something differently.&rdquo;
          </blockquote>
          <div>
            <Link
              href="/about#founder"
              className="group inline-flex items-center gap-2 text-[14px] font-normal text-[#f4f4f2]/75 hover:text-white underline underline-offset-4 decoration-white/25 hover:decoration-white transition-colors"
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

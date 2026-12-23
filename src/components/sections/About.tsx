"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { siteConfig } from "@/data/site";
import { Reveal, ScrollScaleFrame } from "@/components/motion/MotionPrimitives";

export const About = () => {
  return (
    <section
      id="about"
      className="py-20 md:py-28 border-b border-white/[0.06] bg-black"
    >
      <div className="max-w-[1344px] mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <Reveal direction="right" className="lg:col-span-5 space-y-4">
          <ScrollScaleFrame>
            <div className="group rounded-[32px] overflow-hidden border border-white/[0.12] bg-gradient-to-b from-[#f5f3ee] via-[#eae6dd] to-[#dcd5c9]">
              <div className="relative aspect-[4/5] overflow-hidden pt-4">
                <Image
                  src="/profile/arvindhan-profile.png"
                  alt={`${siteConfig.name} — Founder of Teseract Creative Studios`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 480px"
                  className="object-contain object-bottom scale-[1.03] transition-transform duration-700 ease-out group-hover:scale-[1.07]"
                />
              </div>
            </div>
          </ScrollScaleFrame>
          <div className="pill-label">
            <span className="w-1.5 h-1.5 rounded-full bg-[#22c55e]" />
            <span>Expected Graduation: {siteConfig.education.graduation}</span>
          </div>
        </Reveal>

        <Reveal direction="left" delay={0.08} className="lg:col-span-7 flex flex-col gap-6">
          <span className="pill-label self-start">Who We Are · Founder</span>
          <h1 className="text-[44px] sm:text-[60px] md:text-[72px] font-light leading-[0.98] tracking-[-0.045em] text-[#f4f4f2]">
            {siteConfig.name}
          </h1>
          <p className="text-[17px] md:text-[19px] font-light leading-[1.6] text-[#f4f4f2]/75 max-w-prose">
            {siteConfig.about.intro}
          </p>
          <p className="text-[15px] md:text-[16px] font-light leading-[1.65] text-[#f4f4f2]/60 max-w-prose">
            {siteConfig.about.engineeringApproach}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <div className="rounded-[20px] border border-white/[0.1] bg-[#0b0b0b] p-6 space-y-2">
              <span className="text-[11px] tracking-[0.16em] uppercase text-[#f4f4f2]/45 block">
                Technical Focus
              </span>
              <p className="text-[14px] font-light leading-[1.6] text-[#f4f4f2]/85">
                Custom web platforms, LLM systems, AST codebase intelligence,
                real-time applications, and workflow automation.
              </p>
            </div>
            <div className="rounded-[20px] border border-white/[0.1] bg-[#0b0b0b] p-6 space-y-2">
              <span className="text-[11px] tracking-[0.16em] uppercase text-[#f4f4f2]/45 block">
                Philosophy
              </span>
              <p className="text-[14px] font-light leading-[1.6] text-[#f4f4f2]/85">
                {siteConfig.philosophy}
              </p>
            </div>
          </div>

          <div className="pt-2">
            <Link
              href="/projects"
              className="group inline-flex items-center gap-2 rounded-[16px] bg-[#f4f4f2] text-black px-7 py-4 text-[15px] font-medium hover:bg-white transition-transform duration-200 hover:scale-[1.02]"
            >
              <span>Explore The Work</span>
              <ArrowRight
                size={16}
                className="transition-transform duration-200 group-hover:translate-x-1"
              />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

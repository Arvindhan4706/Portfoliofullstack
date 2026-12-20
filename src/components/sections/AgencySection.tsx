"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BrandMark } from "@/components/layout/Navbar";
import {
  Reveal,
  RollText,
  StaggerGrid,
  StaggerItem,
} from "@/components/motion/MotionPrimitives";

const pillars = [
  {
    num: "01",
    title: "No unnecessary layers",
    sub: "We communicate. We share progress.",
  },
  {
    num: "02",
    title: "No confusing language",
    sub: "Communicate your business clearly.",
  },
  {
    num: "03",
    title: "No copy-paste solutions",
    sub: "Every project starts from zero.",
  },
  {
    num: "04",
    title: "Just good thinking",
    sub: "Good design and technology that serves a purpose.",
  },
];

export const AgencySection = () => {
  return (
    <section
      id="agency"
      data-chapter="dark"
      data-tone="dark"
      className="relative bg-black text-[#f4f4f2] py-24 md:py-36 border-b border-white/[0.06] overflow-hidden"
    >
      {/* Signature teseract.in crimson atmospheric glow (.agc-fig__glow) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[640px] rounded-full bg-[radial-gradient(closest-side,rgba(251,38,41,0.22)_0%,rgba(222,24,28,0.1)_48%,rgba(180,10,14,0.03)_76%,transparent_100%)]"
      />

      <div className="relative max-w-[1344px] mx-auto px-6 md:px-12 flex flex-col gap-20 md:gap-28">
        {/* Heading + Geometric Node Index Line (matching data-agc-fig) */}
        <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-8 space-y-6">
            <h2 className="text-[48px] sm:text-[74px] md:text-[104px] lg:text-[122px] font-light leading-[0.88] tracking-[-0.048em] text-[#f4f4f2] max-w-[11ch]">
              A Different Kind of Agency.
            </h2>
            <p className="text-[18px] md:text-[22px] font-light leading-[1.45] text-[#f4f4f2]/68 max-w-lg">
              We don&apos;t want to look like every other agency.
              <br />
              Because we&apos;re not trying to be one.
            </p>
          </div>

          <div className="lg:col-span-4 flex items-center lg:justify-end gap-4 pb-2">
            <div className="flex items-center gap-3 rounded-full border border-[#fb2629]/30 bg-black/50 backdrop-blur-md px-5 py-3">
              {["01", "02", "03", "04"].map((n, i) => (
                <div key={n} className="flex items-center gap-3">
                  <span className="text-[12px] tabular-nums tracking-[0.1em] text-[#f4f4f2]/85">
                    {n}
                  </span>
                  {i < 3 && <span className="w-4 h-[1px] bg-[#fb2629]/60" />}
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        {/* 4 Numbered Pillars */}
        <StaggerGrid className="border-t border-white/[0.1]">
          {pillars.map((pillar) => (
            <StaggerItem key={pillar.num}>
              <div className="group border-b border-white/[0.1] py-10 md:py-14 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-baseline hover:bg-white/[0.02] transition-colors px-2 -mx-2">
                <span className="md:col-span-2 text-[14px] tabular-nums tracking-[0.08em] text-[#fb2629]">
                  {pillar.num}
                </span>
                <h3 className="md:col-span-6 text-[32px] sm:text-[38px] md:text-[46px] font-light leading-[1.02] tracking-[-0.04em] text-[#f4f4f2] uppercase transition-transform duration-300 group-hover:translate-x-1">
                  {pillar.title}
                </h3>
                <p className="md:col-span-4 text-[14px] md:text-[15px] font-light tracking-[0.02em] text-[#f4f4f2]/68 md:text-right uppercase">
                  {pillar.sub}
                </p>
              </div>
            </StaggerItem>
          ))}
        </StaggerGrid>

        {/* Closing Giant Statement */}
        <Reveal className="pt-8 space-y-8">
          <h3 className="text-[44px] sm:text-[68px] md:text-[90px] lg:text-[104px] font-light leading-[0.88] tracking-[-0.045em] text-[#f4f4f2] uppercase max-w-[14ch]">
            We work closely with our clients.
          </h3>
          <p className="text-[18px] md:text-[22px] font-light leading-[1.5] text-[#f4f4f2]/68 max-w-xl">
            We understand what they&apos;re trying to achieve and build around
            that.
          </p>

          <div className="flex flex-wrap items-center gap-6 pt-4">
            <Link
              href="/contact"
              className="group inline-flex items-center gap-3 rounded-[16px] bg-[#f4f4f2] text-black px-7 py-4 text-[15px] font-medium tracking-[-0.01em] hover:bg-white transition-transform duration-200 hover:scale-[1.02] active:scale-[0.98]"
            >
              <span className="w-6 h-6 rounded-full bg-black text-[#f4f4f2] flex items-center justify-center">
                <BrandMark className="w-3.5 h-3.5" />
              </span>
              <RollText>Start a Project</RollText>
            </Link>

            <Link
              href="/about"
              className="group inline-flex items-center gap-2 text-[14px] font-light text-[#f4f4f2]/75 hover:text-[#f4f4f2] transition-colors"
            >
              <span>Who we are and why NEXORA DIGITAL exists</span>
              <ArrowRight
                size={14}
                className="transition-transform duration-200 group-hover:translate-x-1"
              />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BrandMark } from "@/components/layout/Navbar";
import { Reveal, RollText } from "@/components/motion/MotionPrimitives";

export const AgencySection = () => {
  return (
    <section
      id="agency"
      data-chapter="light"
      data-tone="light"
      className="relative bg-transparent text-[var(--ink)] pt-24 md:pt-36 pb-28 md:pb-40 overflow-hidden transition-colors duration-500"
    >
      <div className="max-w-[1344px] mx-auto px-6 md:px-12 flex flex-col gap-28 md:gap-40">
        {/* Part A — "A DIFFERENT KIND OF AGENCY." on pure white with astronaut + crimson brain centerpiece */}
        <div className="space-y-12 md:space-y-16">
          <Reveal className="flex flex-col md:flex-row md:items-start justify-between gap-6">
            <h2 className="text-[46px] sm:text-[68px] md:text-[88px] lg:text-[102px] font-light leading-[0.94] tracking-[-0.052em] text-[#0b0b0b] uppercase max-w-[10ch]">
              A Different Kind of Agency.
            </h2>
            <p className="text-[15px] md:text-[17px] font-light leading-[1.55] text-[#0b0b0b]/68 md:max-w-[260px] md:text-right md:pt-4">
              We don&apos;t want to look like every other agency.
              <br />
              Because we&apos;re not trying to be one.
            </p>
          </Reveal>

          {/* Visual Stage: Astronaut + Red Brain + 4 Corner Callouts matching reference.mp4 Sheet 3 */}
          <div className="relative min-h-[520px] md:min-h-[680px] flex items-center justify-center -mt-4 md:-mt-12">
            {/* Subtle L-shaped leader lines connecting 01–04 crosshairs toward the central artwork */}
            <svg
              viewBox="0 0 1344 680"
              fill="none"
              aria-hidden="true"
              className="hidden lg:block pointer-events-none absolute inset-0 w-full h-full"
            >
              <path d="M 278 134 L 380 134 L 468 220" stroke="rgba(11,11,11,0.14)" strokeWidth="1" />
              <path d="M 1066 164 L 964 164 L 866 240" stroke="rgba(11,11,11,0.14)" strokeWidth="1" />
              <path d="M 278 552 L 372 552 L 468 462" stroke="rgba(11,11,11,0.14)" strokeWidth="1" />
              <path d="M 1066 576 L 972 576 L 896 484" stroke="rgba(11,11,11,0.14)" strokeWidth="1" />
            </svg>

            {/* Pure-white seamless studio artwork melted into light veil via mix-blend-multiply */}
            <div className="relative w-full max-w-[920px] aspect-[3/2] mx-auto">
              <Image
                src="/assets/agency/agency-astronaut-body.webp"
                alt="Minimalist editorial artwork of a floating astronaut beneath a sculptural crimson brain"
                fill
                sizes="(max-width: 1024px) 100vw, 920px"
                loading="eager"
                className="object-contain select-none pointer-events-none mix-blend-multiply"
              />
            </div>

            {/* Desktop corner-positioned pillars with subtle + crosshair marks */}
            <div className="hidden lg:block pointer-events-none absolute inset-0">
              {/* 01 Top-Left */}
              <div className="absolute left-0 top-[14%] max-w-[260px] space-y-2">
                <span className="text-[11px] tabular-nums tracking-[0.14em] text-[#0b0b0b]/45 flex items-center gap-3">
                  01
                  <span className="text-[#fb2629] text-[14px] leading-none">+</span>
                </span>
                <h3 className="text-[28px] font-light leading-[1.06] tracking-[-0.03em] text-[#0b0b0b] uppercase">
                  &lsquo;No unnecessary layers&rsquo;
                </h3>
                <p className="text-[11px] tracking-[0.1em] uppercase text-[#0b0b0b]/55">
                  We communicate. We share progress.
                </p>
              </div>

              {/* 02 Top-Right */}
              <div className="absolute right-0 top-[18%] max-w-[260px] space-y-2 text-right">
                <span className="text-[11px] tabular-nums tracking-[0.14em] text-[#0b0b0b]/45 flex items-center justify-end gap-3">
                  <span className="text-[#fb2629] text-[14px] leading-none">+</span>
                  02
                </span>
                <h3 className="text-[28px] font-light leading-[1.06] tracking-[-0.03em] text-[#0b0b0b] uppercase">
                  &lsquo;No confusing language&rsquo;
                </h3>
                <p className="text-[11px] tracking-[0.1em] uppercase text-[#0b0b0b]/55">
                  Communicate your business clearly.
                </p>
              </div>

              {/* 03 Bottom-Left */}
              <div className="absolute left-0 bottom-[10%] max-w-[260px] space-y-2">
                <span className="text-[11px] tabular-nums tracking-[0.14em] text-[#0b0b0b]/45 flex items-center gap-3">
                  03
                  <span className="text-[#fb2629] text-[14px] leading-none">+</span>
                </span>
                <h3 className="text-[28px] font-light leading-[1.06] tracking-[-0.03em] text-[#0b0b0b] uppercase">
                  &lsquo;No copy-paste solutions&rsquo;
                </h3>
                <p className="text-[11px] tracking-[0.1em] uppercase text-[#0b0b0b]/55">
                  Every project starts from zero.
                </p>
              </div>

              {/* 04 Bottom-Right */}
              <div className="absolute right-0 bottom-[6%] max-w-[260px] space-y-2 text-right">
                <span className="text-[11px] tabular-nums tracking-[0.14em] text-[#0b0b0b]/45 flex items-center justify-end gap-3">
                  <span className="text-[#fb2629] text-[14px] leading-none">+</span>
                  04
                </span>
                <h3 className="text-[28px] font-light leading-[1.06] tracking-[-0.03em] text-[#0b0b0b] uppercase">
                  &lsquo;Just good thinking&rsquo;
                </h3>
                <p className="text-[11px] tracking-[0.1em] uppercase text-[#0b0b0b]/55">
                  Good design and technology that serves a purpose.
                </p>
              </div>
            </div>
          </div>

          {/* Mobile / Tablet fallback grid for 01–04 */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 lg:hidden border-t border-black/[0.1] pt-8">
            {[
              { n: "01", t: "'No unnecessary layers'", s: "We communicate. We share progress." },
              { n: "02", t: "'No confusing language'", s: "Communicate your business clearly." },
              { n: "03", t: "'No copy-paste solutions'", s: "Every project starts from zero." },
              { n: "04", t: "'Just good thinking'", s: "Good design and technology that serves a purpose." },
            ].map((p) => (
              <div key={p.n} className="space-y-1.5 border-b border-black/[0.08] pb-5">
                <span className="text-[11px] tabular-nums text-[#fb2629]">{p.n}</span>
                <h3 className="text-[24px] font-light uppercase tracking-[-0.03em]">{p.t}</h3>
                <p className="text-[12px] uppercase tracking-[0.08em] text-[#0b0b0b]/55">{p.s}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Part B — "WE WORK CLOSELY WITH OUR CLIENTS." + overhead collab photo (reference.mp4 Sheet 3) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center pt-6">
          <Reveal className="lg:col-span-6 space-y-6">
            <h2 className="text-[46px] sm:text-[64px] md:text-[82px] lg:text-[90px] font-light leading-[0.94] tracking-[-0.052em] text-[#0b0b0b] uppercase">
              We work
              <br />
              closely with
              <br />
              our clients.
            </h2>
            <p className="text-[17px] md:text-[20px] font-light leading-[1.5] text-[#0b0b0b]/68 max-w-md">
              We understand what they&apos;re trying to achieve and build around
              that.
            </p>
            <div className="flex flex-col items-start gap-4 pt-3">
              <Link
                href="/contact"
                className="group inline-flex items-center gap-2.5 rounded-[14px] bg-[#0b0b0b] text-[#f4f4f2] px-6 py-3.5 text-[14px] font-medium hover:bg-black transition-transform hover:scale-[1.02]"
              >
                <span className="w-5 h-5 rounded-full bg-white text-black flex items-center justify-center">
                  <BrandMark className="w-3 h-3" />
                </span>
                <RollText>Start a Project</RollText>
              </Link>
              <Link
                href="/about"
                className="group inline-flex items-center gap-2 text-[12px] text-[#0b0b0b]/68 hover:text-[#0b0b0b] transition-colors"
              >
                <span>Who we are and why LEXUS Creative Studios exists</span>
                <ArrowRight
                  size={13}
                  className="transition-transform group-hover:translate-x-1"
                />
              </Link>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-6 relative">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[24px]">
              <Image
                src="/assets/agency/agency-meeting.webp"
                alt="Overhead editorial studio photograph of two collaborators shaking hands across a round white table"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                loading="eager"
                className="object-cover mix-blend-multiply"
              />
              {/* Seamless pure-white edge blend fading soft grey studio corners into #ffffff */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "radial-gradient(ellipse 68% 66% at 50% 50%, transparent 48%, rgba(255,255,255,0.82) 78%, #ffffff 100%)",
                }}
              />
            </div>
            <div className="mt-2 pr-4 text-right text-[11px] italic tracking-[0.18em] uppercase text-[#0b0b0b]/45 leading-relaxed -rotate-6 origin-bottom-right">
              Listen.
              <br />
              Understand.
              <br />
              Design.
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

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
      data-chapter="dark"
      data-tone="dark"
      className="relative bg-black text-[#f4f4f2] pt-24 md:pt-36 pb-28 md:pb-40 overflow-hidden"
    >
      <div className="max-w-[1344px] mx-auto px-6 md:px-12 flex flex-col gap-28 md:gap-40">
        {/* Part A — "A DIFFERENT KIND OF AGENCY." on pure obsidian #000 with Stitch dark astronaut + crimson brain splash */}
        <div className="space-y-12 md:space-y-16">
          <Reveal className="flex flex-col md:flex-row md:items-start justify-between gap-6">
            <h2 className="text-[46px] sm:text-[68px] md:text-[88px] lg:text-[102px] font-light leading-[0.9] tracking-[-0.05em] text-[#f4f4f2] uppercase max-w-[10ch]">
              A Different Kind of Agency.
            </h2>
            <p className="text-[15px] md:text-[17px] font-light leading-[1.55] text-[#f4f4f2]/72 md:max-w-[260px] md:text-right md:pt-4 border-b border-[#fb2629]/70 pb-4">
              <strong className="font-medium text-[#f4f4f2]">
                We don&apos;t want to look like every other agency.
              </strong>
              <br />
              Because we&apos;re not trying to be one.
            </p>
          </Reveal>

          {/* Visual Stage: Layered Stitch transparent crimson brain splash + white astronaut on PURE #000 */}
          <div className="relative min-h-[540px] md:min-h-[700px] flex items-center justify-center -mt-4 md:-mt-10">
            <svg
              viewBox="0 0 1344 700"
              fill="none"
              aria-hidden="true"
              className="hidden lg:block pointer-events-none absolute inset-0 w-full h-full"
            >
              <path d="M 278 134 L 380 134 L 468 220" stroke="rgba(244,244,242,0.22)" strokeWidth="1" />
              <path d="M 1066 164 L 964 164 L 866 240" stroke="rgba(244,244,242,0.22)" strokeWidth="1" />
              <path d="M 278 562 L 372 562 L 468 472" stroke="rgba(244,244,242,0.22)" strokeWidth="1" />
              <path d="M 1066 586 L 972 586 L 896 494" stroke="rgba(244,244,242,0.22)" strokeWidth="1" />
            </svg>

            <div className="relative w-full max-w-[680px] aspect-[3/3.4] mx-auto flex flex-col items-center justify-center">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-[6%] left-1/2 -translate-x-1/2 w-[360px] h-[280px] rounded-full bg-[radial-gradient(circle,rgba(251,38,41,0.22)_0%,transparent_70%)] blur-2xl"
              />
              <div className="relative w-[78%] aspect-[4/3] -mb-20 z-10">
                <Image
                  src="/stitch_dark/agency-brain-splash.png"
                  alt=""
                  fill
                  sizes="520px"
                  loading="eager"
                  className="object-contain select-none pointer-events-none"
                />
              </div>
              <div className="relative w-[88%] aspect-[4/4.2] z-20">
                <Image
                  src="/stitch_dark/agency-astronaut.png"
                  alt="Astronaut in white suit beneath sculptural crimson splash"
                  fill
                  sizes="600px"
                  loading="eager"
                  className="object-contain select-none pointer-events-none"
                />
              </div>
            </div>

            {/* Desktop corner-positioned pillars with subtle + crosshair marks */}
            <div className="hidden lg:block pointer-events-none absolute inset-0">
              <div className="absolute left-0 top-[14%] max-w-[260px] space-y-2">
                <span className="text-[11px] tabular-nums tracking-[0.14em] text-[#f4f4f2]/45 flex items-center gap-3">
                  01
                  <span className="text-[#f4f4f2]/75 text-[14px] leading-none">+</span>
                </span>
                <h3 className="text-[28px] font-light leading-[1.06] tracking-[-0.03em] text-[#f4f4f2] uppercase">
                  &lsquo;No unnecessary layers&rsquo;
                </h3>
                <p className="text-[11px] tracking-[0.1em] uppercase text-[#f4f4f2]/52">
                  We communicate. We share progress.
                </p>
              </div>

              <div className="absolute right-0 top-[18%] max-w-[260px] space-y-2 text-right">
                <span className="text-[11px] tabular-nums tracking-[0.14em] text-[#f4f4f2]/45 flex items-center justify-end gap-3">
                  <span className="text-[#f4f4f2]/75 text-[14px] leading-none">+</span>
                  02
                </span>
                <h3 className="text-[28px] font-light leading-[1.06] tracking-[-0.03em] text-[#f4f4f2] uppercase">
                  &lsquo;No confusing language&rsquo;
                </h3>
                <p className="text-[11px] tracking-[0.1em] uppercase text-[#f4f4f2]/52">
                  Communicate your business clearly.
                </p>
              </div>

              <div className="absolute left-0 bottom-[10%] max-w-[260px] space-y-2">
                <span className="text-[11px] tabular-nums tracking-[0.14em] text-[#f4f4f2]/45 flex items-center gap-3">
                  03
                  <span className="text-[#f4f4f2]/75 text-[14px] leading-none">+</span>
                </span>
                <h3 className="text-[28px] font-light leading-[1.06] tracking-[-0.03em] text-[#f4f4f2] uppercase">
                  &lsquo;No copy-paste solutions&rsquo;
                </h3>
                <p className="text-[11px] tracking-[0.1em] uppercase text-[#f4f4f2]/52">
                  Every project starts from zero.
                </p>
              </div>

              <div className="absolute right-0 bottom-[6%] max-w-[260px] space-y-2 text-right">
                <span className="text-[11px] tabular-nums tracking-[0.14em] text-[#f4f4f2]/45 flex items-center justify-end gap-3">
                  <span className="text-[#f4f4f2]/75 text-[14px] leading-none">+</span>
                  04
                </span>
                <h3 className="text-[28px] font-light leading-[1.06] tracking-[-0.03em] text-[#f4f4f2] uppercase">
                  &lsquo;Just good thinking&rsquo;
                </h3>
                <p className="text-[11px] tracking-[0.1em] uppercase text-[#f4f4f2]/52">
                  Good design and technology that serves a purpose.
                </p>
              </div>
            </div>
          </div>

          {/* Mobile / Tablet fallback grid for 01–04 */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 lg:hidden border-t border-white/[0.1] pt-8">
            {[
              { n: "01", t: "'No unnecessary layers'", s: "We communicate. We share progress." },
              { n: "02", t: "'No confusing language'", s: "Communicate your business clearly." },
              { n: "03", t: "'No copy-paste solutions'", s: "Every project starts from zero." },
              { n: "04", t: "'Just good thinking'", s: "Good design and technology that serves a purpose." },
            ].map((p) => (
              <div key={p.n} className="space-y-1.5 border-b border-white/[0.08] pb-5">
                <span className="text-[11px] tabular-nums text-[#fb2629]">{p.n}</span>
                <h3 className="text-[24px] font-light uppercase tracking-[-0.03em] text-[#f4f4f2]">{p.t}</h3>
                <p className="text-[12px] uppercase tracking-[0.08em] text-[#f4f4f2]/55">{p.s}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Part B — "WE WORK CLOSELY WITH OUR CLIENTS." + overhead collab on PURE #000 (Stitch home_3.png) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center pt-6 border-t border-white/[0.06]">
          <Reveal className="lg:col-span-6 space-y-6">
            <h2 className="text-[46px] sm:text-[64px] md:text-[82px] lg:text-[90px] font-light leading-[0.92] tracking-[-0.05em] text-[#f4f4f2] uppercase">
              We work
              <br />
              closely with
              <br />
              our clients
              <span className="text-[#fb2629]">.</span>
            </h2>
            <p className="text-[17px] md:text-[20px] font-light leading-[1.5] text-[#f4f4f2]/65 max-w-md border-b border-[#fb2629]/60 pb-5">
              We understand what they&apos;re trying to achieve and build around
              that.
            </p>
            <div className="flex flex-col items-start gap-4 pt-2">
              <Link
                href="/contact"
                className="group inline-flex items-center gap-2.5 rounded-[14px] bg-[#f4f4f2] text-[#0b0b0b] px-6 py-3.5 text-[14px] font-medium hover:bg-white transition-transform hover:scale-[1.02]"
              >
                <span className="w-5 h-5 rounded-full bg-black text-[#f4f4f2] flex items-center justify-center">
                  <BrandMark className="w-3 h-3" />
                </span>
                <RollText>Start a Project</RollText>
              </Link>
              <Link
                href="/about"
                className="group inline-flex items-center gap-2 text-[12px] text-[#f4f4f2]/65 hover:text-white transition-colors"
              >
                <span>Who we are and why NEXORA DIGITAL exists</span>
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
                src="/stitch_dark/agency-meeting.png"
                alt="Overhead editorial studio photograph of two collaborators shaking hands across a round white table"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                loading="eager"
                className="object-contain"
              />
            </div>
            <div className="mt-2 pr-4 text-right text-[11px] italic tracking-[0.18em] uppercase text-[#f4f4f2]/48 leading-relaxed -rotate-6 origin-bottom-right">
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

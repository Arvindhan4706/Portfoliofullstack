"use client";

import { motion } from "framer-motion";
import { STUDIO_EASE } from "@/components/motion/MotionPrimitives";

interface FlowStep {
  num: string;
  title: string;
  lead: string;
  body: string;
  side: "left" | "right";
  chips?: string[];
  result?: string;
  decision?: { q: string; yes: string; no: string };
  sunburst?: boolean;
}

const steps: FlowStep[] = [
  {
    num: "01",
    title: "Understand",
    lead: "FIRST, WE LISTEN.",
    body: "Before we design anything, we learn about your business. Your goals. Your audience. Your competitors. Your challenges. Your vision.",
    side: "right",
    result: "A clear understanding of what we're building and why.",
    decision: { q: "Clear direction?", yes: "02 Define", no: "Go deeper. Ask the right questions." },
  },
  {
    num: "02",
    title: "Define",
    lead: "THEN, WE FIND THE DIRECTION.",
    body: "We turn everything we've learned into a clear plan. We define: the structure, the user journey, the content, the functionality, and the visual direction.",
    side: "left",
    result: "A clear project blueprint.",
  },
  {
    num: "03",
    title: "Explore",
    lead: "NOW WE START THINKING DIFFERENTLY.",
    body: "We explore ideas, layouts, references and visual directions. This is where we ask: What could this become? Not: What template should we use?",
    side: "right",
    chips: ["IDEAS", "REFERENCES", "DIRECTIONS"],
  },
  {
    num: "04",
    title: "Design",
    lead: "THE IDEA STARTS TO TAKE SHAPE.",
    body: "Typography. Colours. Layouts. Components. Images. Interactions. Everything starts coming together.",
    side: "left",
    chips: ["WIREFRAMES", "UI DESIGN", "DESIGN SYSTEM", "INTERACTIONS"],
  },
  {
    num: "05",
    title: "Refine",
    lead: "DETAILS MAKE THE DIFFERENCE.",
    body: "We review every important detail. We refine until everything feels right.",
    side: "right",
    chips: ["SPACING", "RESPONSIVENESS", "INTERACTIONS", "HIERARCHY", "READABILITY", "MOTION"],
    decision: { q: "Everything ready?", yes: "06 Build", no: "Refine and improve." },
  },
  {
    num: "06",
    title: "Build",
    lead: "DESIGN MEETS TECHNOLOGY.",
    body: "Once the direction is approved, we bring the experience to life. We develop the website, integrate the required functionality and make it responsive across devices.",
    side: "left",
    chips: ["DEVELOPMENT", "CMS SETUP", "INTEGRATIONS", "RESPONSIVE"],
  },
  {
    num: "07",
    title: "Test",
    lead: "BEFORE PEOPLE USE IT, WE TEST IT.",
    body: "Desktop, tablet, mobile, navigation, forms, animations, performance, content and functionality.",
    side: "right",
    chips: ["DESKTOP", "TABLET", "MOBILE", "NAVIGATION", "FORMS", "ANIMATIONS", "PERFORMANCE", "CONTENT", "FUNCTIONALITY"],
    decision: { q: "All good?", yes: "08 Launch", no: "Fix, optimise and retest." },
  },
  {
    num: "08",
    title: "Launch",
    lead: "READY FOR THE WORLD.",
    body: "Once everything is tested and approved, we launch. Your idea becomes a real digital experience.",
    side: "left",
    sunburst: true,
  },
  {
    num: "09",
    title: "Evolve",
    lead: "LAUNCH IS NOT THE END.",
    body: "Businesses change. Your website should be able to change with them. We can continue supporting, improving and evolving your digital experience as your business grows.",
    side: "right",
    chips: ["ONGOING SUPPORT", "IMPROVEMENTS", "NEW FEATURES", "SCALING"],
  },
];

export const ApproachView = () => {
  return (
    <section
      id="approach"
      data-chapter="dark"
      data-tone="dark"
      className="relative bg-black text-[#f4f4f2] pt-28 pb-20 md:pt-36 md:pb-24 overflow-hidden"
    >
      {/* Top thin architectural strip matching Stitch our_approach screen.png */}
      <div className="max-w-[1344px] mx-auto px-6 md:px-12">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.08] pb-5 text-[10px] tracking-[0.2em] uppercase text-[#f4f4f2]/45">
          <span className="text-[#f4f4f2]/85 tracking-[0.16em]">NEXORA DIGITAL</span>
          <div className="hidden sm:flex items-center gap-6">
            <span>Strategy</span>
            <span>Design</span>
            <span>Technology</span>
            <span>Experience</span>
          </div>
          <span className="text-right text-[#3b82f6]">
            A better digital experience
          </span>
        </div>

        {/* Two-column architectural blueprint layout matching our_approach_nexora_digital/screen.png */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pt-14 md:pt-16">
          {/* Left Sticky Monumental Title */}
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28 space-y-6">
              <div className="text-[11px] uppercase tracking-[0.16em] text-[#f4f4f2]/50 space-y-1">
                <div className="tabular-nums text-[#f4f4f2]/75">02 — 09</div>
                <div>our approach</div>
              </div>
              <h1 className="text-[48px] sm:text-[64px] md:text-[74px] font-light leading-[0.95] tracking-[-0.05em] text-[#f4f4f2]">
                How
                <br />
                An Idea
                <br />
                Becomes
                <br />
                An
                <br />
                Experience
                <span className="inline-block w-3 h-3 rounded-full bg-[#3b82f6] ml-2 align-baseline" />
              </h1>
              <p className="text-[14px] font-light leading-[1.6] text-[#f4f4f2]/58 max-w-[260px]">
                Great work doesn&apos;t happen in one step. We take the time to
                understand, explore, design, build and refine.
              </p>
            </div>
          </div>

          {/* Right Vertical-Spine Architectural Blueprint Flowchart */}
          <div className="lg:col-span-8 relative">
            {/* Continuous center vertical spine on desktop */}
            <div
              aria-hidden="true"
              className="hidden md:block pointer-events-none absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-px border-l border-dashed border-white/25"
            />
            {/* Left vertical spine on mobile */}
            <div
              aria-hidden="true"
              className="md:hidden pointer-events-none absolute left-3 top-0 bottom-0 w-px border-l border-dashed border-white/25"
            />

            <div className="flex flex-col gap-16 md:gap-20 py-4">
              {steps.map((step) => {
                const isLeft = step.side === "left";
                return (
                  <motion.div
                    key={step.num}
                    initial={{ opacity: 0.45, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: "some" }}
                    transition={{ duration: 0.42, ease: STUDIO_EASE }}
                    className="relative pl-10 md:pl-0"
                  >
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10 items-start">
                      {/* Step Node Dot on spine */}
                      <span
                        aria-hidden="true"
                        className="absolute left-[7px] md:left-1/2 md:-translate-x-1/2 top-2 w-2.5 h-2.5 rounded-full bg-white ring-4 ring-black z-10"
                      />

                      {/* Title & Lead Column */}
                      <div
                        className={`space-y-1.5 ${
                          isLeft ? "md:order-2 md:pl-8" : "md:order-1 md:pr-8 md:text-right"
                        }`}
                      >
                        <div className="text-[11px] tabular-nums tracking-[0.14em] text-[#f4f4f2]/45">
                          {step.num}
                        </div>
                        <h2 className="text-[34px] md:text-[42px] font-light leading-[1.02] tracking-[-0.04em] text-[#f4f4f2]">
                          {step.title}
                        </h2>
                        <div className="text-[10px] tracking-[0.16em] uppercase text-[#f4f4f2]/55">
                          {step.lead}
                        </div>
                        <p className="text-[13.5px] font-light leading-[1.6] text-[#f4f4f2]/65 pt-2">
                          {step.body}
                        </p>
                      </div>

                      {/* Callout Bracket / Chips / Result / Sunburst Column */}
                      <div
                        className={`flex flex-col gap-3 pt-1 ${
                          isLeft ? "md:order-1 md:pr-8 md:items-end" : "md:order-2 md:pl-8 md:items-start"
                        }`}
                      >
                        {step.result && (
                          <div className="border-r-2 border-[#3b82f6] pr-3 text-right max-w-[240px] space-y-1">
                            <span className="text-[9.5px] uppercase tracking-[0.16em] text-[#3b82f6] font-medium block">
                              Result
                            </span>
                            <p className="text-[12px] text-[#f4f4f2]/78 leading-relaxed">
                              {step.result}
                            </p>
                          </div>
                        )}

                        {step.chips && (
                          <div className={`border-x border-white/20 px-4 py-2.5 flex flex-col gap-1 text-[10px] tracking-[0.14em] uppercase text-[#f4f4f2]/70 ${isLeft ? "items-end text-right" : "items-start"}`}>
                            {step.chips.map((c) => (
                              <span key={c}>{c}</span>
                            ))}
                          </div>
                        )}

                        {step.sunburst && (
                          <div className="flex items-center gap-3 pt-2">
                            <span className="w-3.5 h-3.5 rounded-full bg-[#3b82f6] shadow-[0_0_16px_rgba(59,130,246,0.75)]" />
                            <svg viewBox="0 0 120 80" fill="none" aria-hidden="true" className="w-28 h-20 text-white/35">
                              {Array.from({ length: 14 }).map((_, i) => {
                                const ang = (-70 + i * 10.8) * (Math.PI / 180);
                                const x2 = 4 + Math.cos(ang) * 108;
                                const y2 = 40 + Math.sin(ang) * 38;
                                return (
                                  <line
                                    key={i}
                                    x1="4"
                                    y1="40"
                                    x2={x2}
                                    y2={y2}
                                    stroke="currentColor"
                                    strokeWidth="0.9"
                                  />
                                );
                              })}
                            </svg>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Inline Diamond Decision Gate directly ON the center spine matching Stitch screen.png */}
                    {step.decision && (
                      <div className="relative mt-10 flex flex-col md:flex-row items-start md:items-center justify-center gap-4">
                        {/* NO branch pill */}
                        <div className="flex items-center gap-2 text-[11px] md:order-1">
                          <span className="rounded-full bg-[#f4f4f2] text-black px-2.5 py-0.5 text-[9.5px] font-medium uppercase tracking-[0.08em]">
                            No
                          </span>
                          <span className="text-[#f4f4f2]/55 max-w-[140px] leading-snug">
                            {step.decision.no}
                          </span>
                        </div>

                        {/* Diamond */}
                        <div className="relative w-16 h-16 shrink-0 flex items-center justify-center md:order-2">
                          <div className="w-12 h-12 rotate-45 rounded-[6px] border border-white/35 bg-black" />
                          <span className="absolute text-[8.5px] leading-tight text-center text-[#f4f4f2]/80 px-1 max-w-[54px]">
                            {step.decision.q}
                          </span>
                        </div>

                        {/* YES branch pill */}
                        <div className="flex items-center gap-2 text-[11px] md:order-3">
                          <span className="rounded-full bg-[#3b82f6] text-white px-2.5 py-0.5 text-[9.5px] font-medium uppercase tracking-[0.08em]">
                            Yes
                          </span>
                          <span className="text-[#f4f4f2]/75">→ {step.decision.yes}</span>
                        </div>
                      </div>
                    )}
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom Details matter row matching Stitch screen.png */}
        <div className="mt-20 border-t border-white/[0.1] pt-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <h2 className="text-[44px] sm:text-[56px] font-light tracking-[-0.045em] text-[#f4f4f2]">
            Details matter.
          </h2>
          <p className="text-[14px] font-light leading-[1.6] text-[#f4f4f2]/58 max-w-sm">
            A button. A transition. A headline. A colour. A loading screen.
            Small details can change how something feels. We care about those
            details.
          </p>
          <span className="text-[11px] tabular-nums tracking-[0.14em] text-[#f4f4f2]/45">
            02 — 09
          </span>
        </div>
      </div>
    </section>
  );
};

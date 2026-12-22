"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Reveal, RollText, STUDIO_EASE } from "@/components/motion/MotionPrimitives";

interface FlowStep {
  num: string;
  title: string;
  lead: string;
  body: string;
  chips: string[];
  result?: string;
  decision?: { q: string; yes: string; no: string };
}

const darkSteps: FlowStep[] = [
  {
    num: "01",
    title: "Understand",
    lead: "First, we listen.",
    body: "Before we design anything, we learn about your business. Your goals. Your audience. Your competitors. Your challenges. Your vision.",
    chips: ["Goals", "Audience", "Challenges", "Vision"],
    result: "A clear understanding of what we’re building and why.",
    decision: { q: "Clear direction?", yes: "02 Define", no: "Go deeper. Ask the right questions." },
  },
  {
    num: "02",
    title: "Define",
    lead: "Then, we find the direction.",
    body: "We turn everything we’ve learned into a clear blueprint covering structure, journeys, content, functionality and visual direction.",
    chips: ["Structure", "User Journey", "Content", "Functionality", "Visual Direction"],
    result: "A clear project blueprint.",
  },
  {
    num: "03",
    title: "Explore",
    lead: "Now we start thinking differently.",
    body: "We explore ideas, layouts, references and visual directions. This is where we ask: What could this become? Not: What template should we use?",
    chips: ["Ideas", "References", "Directions"],
  },
];

const lightSteps: FlowStep[] = [
  {
    num: "04",
    title: "Design",
    lead: "The idea starts to take shape.",
    body: "Typography. Colours. Layouts. Components. Images. Interactions. Everything starts coming together.",
    chips: ["Wireframes", "UI Design", "Design System", "Interactions"],
  },
  {
    num: "05",
    title: "Refine",
    lead: "Details make the difference.",
    body: "We review every important detail. We refine until everything feels right.",
    chips: ["Spacing", "Responsiveness", "Interactions", "Hierarchy", "Readability", "Motion"],
    decision: { q: "Everything ready?", yes: "06 Build", no: "Refine and improve." },
  },
  {
    num: "06",
    title: "Build",
    lead: "Design meets technology.",
    body: "Once the direction is approved, we bring the experience to life, integrate functionality and tune responsiveness across devices.",
    chips: ["Development", "CMS Setup", "Integrations", "Responsive"],
  },
  {
    num: "07",
    title: "Test",
    lead: "Before people use it, we test it.",
    body: "Desktop, tablet, mobile, navigation, forms, animations, performance, content and functionality.",
    chips: ["Desktop", "Tablet", "Mobile", "Forms", "Performance", "Animations"],
    decision: { q: "All good?", yes: "08 Launch", no: "Fix, optimise and retest." },
  },
  {
    num: "08",
    title: "Launch",
    lead: "Ready for the world.",
    body: "Once everything is tested and approved, we launch. Your idea becomes a real digital experience.",
    chips: ["Deployment", "SEO & Metadata", "Handoff"],
  },
  {
    num: "09",
    title: "Evolve",
    lead: "Launch is not the end.",
    body: "Businesses change. Your website should be able to change with them as your business grows.",
    chips: ["Ongoing Support", "Improvements", "New Features", "Scaling"],
  },
];

function FlowchartBlock({ step, dark }: { step: FlowStep; dark: boolean }) {
  return (
    <motion.article
      initial={{ opacity: 0.45, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.42, ease: STUDIO_EASE }}
      className={`relative grid grid-cols-1 lg:grid-cols-12 gap-6 items-start py-12 border-b pl-7 lg:pl-0 ${
        dark ? "border-white/[0.08]" : "border-black/[0.08]"
      }`}
    >
      {/* Continuous animated SVG marching-dash vertical pipe spine (Sheet 8) */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute left-[6px] top-0 bottom-0 w-2 h-full"
        preserveAspectRatio="none"
      >
        <line
          x1="4"
          y1="0"
          x2="4"
          y2="100%"
          stroke={dark ? "rgba(59,130,246,0.45)" : "rgba(59,130,246,0.5)"}
          strokeWidth="1.5"
          strokeDasharray="4 6"
          className="animate-ap-march"
        />
      </svg>

      {/* Left spine pulsing blue node dot matching reference.mp4 Sheet 8 */}
      <div className="lg:col-span-4 flex items-start gap-4 lg:pl-8">
        <span className="absolute left-[2px] mt-2.5 w-3.5 h-3.5 rounded-full bg-[#3b82f6] animate-ap-ripple shrink-0" />
        <div>
          <span className={`text-[12px] tabular-nums tracking-[0.12em] ${dark ? "text-[#f4f4f2]/50" : "text-[#0b0b0b]/50"}`}>
            {step.num}
          </span>
          <h2 className="text-[32px] md:text-[42px] font-light leading-[1.05] tracking-[-0.04em]">
            {step.title}
          </h2>
          <p className={`text-[13px] mt-1 ${dark ? "text-[#f4f4f2]/65" : "text-[#0b0b0b]/65"}`}>
            {step.lead}
          </p>
        </div>
      </div>

      <div className="lg:col-span-4 space-y-3">
        <p className={`text-[15px] font-light leading-[1.65] ${dark ? "text-[#f4f4f2]/70" : "text-[#0b0b0b]/70"}`}>
          {step.body}
        </p>
        {step.result && (
          <div className={`text-[12px] pt-2 ${dark ? "text-[#f4f4f2]/88" : "text-[#0b0b0b]/88"}`}>
            <span className="text-[#3b82f6] uppercase tracking-[0.14em] text-[10px] mr-2 font-medium">
              Result
            </span>
            {step.result}
          </div>
        )}
      </div>

      <div className="lg:col-span-4 flex flex-col gap-4">
        <div className="flex flex-wrap gap-1.5">
          {step.chips.map((c) => (
            <span
              key={c}
              className={`rounded-[10px] border px-3 py-1.5 text-[11px] ${
                dark
                  ? "border-white/[0.12] bg-white/[0.04] text-[#f4f4f2]/78"
                  : "border-black/[0.1] bg-[#f4f4f2] text-[#0b0b0b]/78"
              }`}
            >
              {c}
            </span>
          ))}
        </div>

        {/* Diamond decision node with YES blue pill & NO feedback branch matching Stitch Sheet 8 */}
        {step.decision && (
          <div
            className={`relative flex items-center gap-5 rounded-[18px] border p-4 text-[12px] ${
              dark
                ? "border-white/[0.12] bg-white/[0.03]"
                : "border-black/[0.1] bg-[#f7f7f5]"
            }`}
          >
            <div className="relative w-12 h-12 shrink-0 flex items-center justify-center">
              <div
                className={`w-10 h-10 rotate-45 rounded-[6px] border ${
                  dark
                    ? "border-[#3b82f6] bg-[#3b82f6]/12"
                    : "border-[#3b82f6] bg-white shadow-xs"
                }`}
              />
              <span className="absolute text-[9px] font-medium text-[#3b82f6] text-center leading-tight px-1">
                ?
              </span>
            </div>
            <div className="space-y-2 flex-1">
              <div className="font-medium tracking-[-0.01em]">{step.decision.q}</div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#3b82f6] text-white px-2.5 py-0.5 text-[10px] font-medium tracking-[0.06em] uppercase">
                  Yes
                </span>
                <span className={dark ? "text-[#f4f4f2]/75" : "text-[#0b0b0b]/75"}>
                  → {step.decision.yes}
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[10px] font-medium tracking-[0.06em] uppercase ${
                    dark
                      ? "bg-[#f75817]/20 text-[#f75817] border border-[#f75817]/40"
                      : "bg-[#0b0b0b] text-[#f4f4f2]"
                  }`}
                >
                  No
                </span>
                <span className={dark ? "text-[#f4f4f2]/55" : "text-[#0b0b0b]/55"}>
                  ↩ {step.decision.no}
                </span>
              </div>
            </div>
          </div>
        )}
      </div>
    </motion.article>
  );
}

export const ApproachView = () => {
  return (
    <div id="approach" className="flex-1">
      {/* Dark Phase: Hero + Steps 01–03 (reference.mp4 Sheet 7 & 8) */}
      <section
        data-chapter="dark"
        data-tone="dark"
        className="relative bg-transparent text-[var(--ink)] pt-36 pb-16 md:pt-44 md:pb-24 transition-colors duration-500"
      >
        <div className="max-w-[1344px] mx-auto px-6 md:px-12 space-y-12">
          <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 border-b border-white/[0.1] pb-12">
            <div className="space-y-4 max-w-2xl">
              <span className="text-[11px] tracking-[0.16em] uppercase text-[#f4f4f2]/50 block">
                01 — 09 · Our Approach
              </span>
              <h1 className="text-[52px] sm:text-[72px] md:text-[96px] font-light leading-[0.94] tracking-[-0.052em]">
                How An Idea Becomes An Experience
                <span className="inline-block w-3 h-3 md:w-4 md:h-4 rounded-full bg-[#3b82f6] ml-2 align-baseline" />
              </h1>
            </div>
            <p className="text-[16px] md:text-[18px] font-light leading-[1.6] text-[#f4f4f2]/65 max-w-sm">
              Great work doesn&apos;t happen in one step. We take the time to
              understand, explore, design, build and refine.
            </p>
          </Reveal>

          <div className="flex flex-col">
            {darkSteps.map((step) => (
              <FlowchartBlock key={step.num} step={step} dark />
            ))}
          </div>
        </div>
      </section>

      {/* Light Phase: Steps 04–09 + "Details matter." (reference.mp4 Sheet 8) */}
      <section
        data-chapter="light"
        data-tone="light"
        className="relative bg-transparent text-[var(--ink)] py-16 md:py-24 transition-colors duration-500"
      >
        <div className="max-w-[1344px] mx-auto px-6 md:px-12 space-y-12">
          <div className="flex flex-col">
            {lightSteps.map((step) => (
              <FlowchartBlock key={step.num} step={step} dark={false} />
            ))}
          </div>

          <Reveal className="pt-8 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div className="space-y-3 max-w-2xl">
              <h2 className="text-[44px] md:text-[62px] font-light tracking-[-0.045em]">
                Details matter.
              </h2>
              <p className="text-[16px] md:text-[18px] font-light leading-[1.6] text-[#0b0b0b]/68">
                A button. A transition. A headline. A colour. A loading screen.
                Small details can change how something feels. We care about
                those details.
              </p>
            </div>
            <Link
              href="/contact"
              className="group shrink-0 inline-flex items-center gap-2 rounded-full bg-[#0b0b0b] text-[#f4f4f2] px-7 py-4 text-[14px] font-medium hover:bg-black transition-transform hover:scale-[1.02]"
            >
              <RollText>Start a Project</RollText>
              <ArrowRight size={14} />
            </Link>
          </Reveal>
        </div>
      </section>
    </div>
  );
};

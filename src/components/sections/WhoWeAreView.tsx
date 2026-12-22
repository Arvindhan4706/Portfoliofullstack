"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, RotateCcw } from "lucide-react";
import { siteConfig } from "@/data/site";
import { Reveal, RollText } from "@/components/motion/MotionPrimitives";

const whyCards = [
  { id: "templates", label: "Templates replaced", word: "thinking." },
  { id: "trends", label: "Trends replaced", word: "identity." },
  { id: "complexity", label: "Complexity replaced", word: "clarity." },
];

const journeySteps = [
  { from: "AI & Data Science", to: "Full-Stack." },
  { from: "Full-Stack", to: "Product Building." },
  { from: "Product Building", to: "Digital Experiences." },
];

const philosophySteps = [
  { num: "01", text: "First, we understand the business." },
  { num: "02", text: "Then we understand the people." },
  { num: "03", text: "Then we find the right idea." },
  { num: "04", text: "Then we build it." },
];

const thinkChapters = [
  {
    range: "01 — 03",
    title: "People first.",
    tags: ["(people)", "(01)", "(experience)"],
    body: "Technology changes. Trends change. Design styles change. But people remain people. We create experiences that are easy to understand, enjoyable to use and meaningful to the people they’re built for.",
    cta: { label: "See what we create", href: "/services" },
    artImg: "/stitch_dark/think-red-paper.png",
    artLabel: "Inspiration 01 · Form",
    swatches: ["#D60111", "#8C0102", "#580100", "#150101"],
  },
  {
    range: "02 — 03",
    title: "Details matter.",
    tags: ["(details)", "(02)", "(feel)"],
    body: "A button. A transition. A headline. A colour. A loading screen. Small details can change how something feels. We care about those details.",
    cta: { label: "Explore our work", href: "/projects" },
    artImg: "/stitch_dark/think-colour-paper.png",
    artLabel: "Inspiration 02 · Colour",
    swatches: ["#F9D491", "#4EC1D0", "#027451", "#982D31"],
  },
  {
    range: "03 — 03",
    title: "Different doesn’t mean complicated.",
    tags: ["(ideas)", "(03)", "(clarity)"],
    body: "We love creative ideas. But creativity should never get in the way of clarity. If someone can’t understand what you’re offering, the design isn’t doing its job.",
    cta: { label: "Our approach", href: "/experience" },
    artImg: "/stitch_dark/think-glass-prism.png",
    artLabel: "Inspiration 03 · Clarity",
    swatches: ["#F7D558", "#65C5E7", "#8194D4", "#DF96B8"],
  },
];

export const WhoWeAreView = () => {
  const [dismissed, setDismissed] = useState<string[]>([]);
  const [activeJourney, setActiveJourney] = useState(0);
  const [localTime, setLocalTime] = useState("");

  useEffect(() => {
    const stepTimer = setInterval(() => {
      setActiveJourney((prev) => (prev + 1) % journeySteps.length);
    }, 3400);
    return () => clearInterval(stepTimer);
  }, []);

  useEffect(() => {
    const tick = () => {
      try {
        setLocalTime(
          new Intl.DateTimeFormat(undefined, {
            hour: "2-digit",
            minute: "2-digit",
            hour12: true,
          }).format(new Date())
        );
      } catch {
        setLocalTime("");
      }
    };
    tick();
    const id = setInterval(tick, 30000);
    return () => clearInterval(id);
  }, []);

  const toggleCard = (id: string) => {
    setDismissed((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  return (
    <div className="flex-1">
      {/* S1 — Dark glowing monitor hero (reference.mp4 Sheet 4) */}
      <section
        id="who-hero"
        data-chapter="dark"
        data-tone="dark"
        className="relative bg-black text-[#f4f4f2] min-h-[88vh] pt-28 pb-16 flex flex-col justify-end overflow-hidden"
      >
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <div className="relative w-full max-w-[1100px] aspect-[16/9]">
            <Image
              src="/teseract/who_hero_monitor.jpg"
              alt="Cinematic monitor with fiery amber light streaks"
              fill
              sizes="100vw"
              priority
              className="object-cover"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/60"
            />
          </div>
        </div>

        <div className="relative z-10 max-w-[1344px] w-full mx-auto px-6 md:px-12 text-center">
          <Reveal>
            <h1 className="text-[64px] sm:text-[108px] md:text-[152px] lg:text-[184px] font-light leading-[0.86] tracking-[-0.06em] text-[#f4f4f2]">
              who we are.
            </h1>
          </Reveal>
        </div>
      </section>

      {/* S2 — Dark Obsidian Sticky Founder Portrait + Highlight Transition Rows (Stitch who_1.png) */}
      <section
        id="founder"
        data-chapter="dark"
        data-tone="dark"
        className="relative bg-black text-[#f4f4f2] py-20 md:py-32"
      >
        <div className="max-w-[1344px] mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Sticky Portrait Frame */}
          <div className="lg:col-span-4 lg:sticky lg:top-28 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center rounded-full bg-[#f4f4f2] text-[#0b0b0b] px-3 py-1 text-[9.5px] tracking-[0.14em] uppercase font-medium">
                The person behind NEXORA
              </span>
              <div className="flex items-center gap-1.5">
                <a
                  href={siteConfig.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="w-7 h-7 rounded-md border border-white/[0.16] bg-white/[0.04] hover:bg-[#f4f4f2] hover:text-[#0b0b0b] flex items-center justify-center transition-colors"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="w-3.5 h-3.5">
                    <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9h4v12H3V9Zm7 0h3.8v1.7h.05c.53-.98 1.83-2.02 3.77-2.02 4.03 0 4.78 2.65 4.78 6.1V21h-4v-5.5c0-1.31-.02-3-1.83-3-1.83 0-2.11 1.43-2.11 2.9V21h-4V9Z" />
                  </svg>
                </a>
                <a
                  href={siteConfig.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="w-7 h-7 rounded-md border border-white/[0.16] bg-white/[0.04] hover:bg-[#f4f4f2] hover:text-[#0b0b0b] flex items-center justify-center transition-colors"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="w-3.5 h-3.5">
                    <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.46-1.15-1.11-1.46-1.11-1.46-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.08 2.91.83.09-.65.35-1.08.63-1.33-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02A9.56 9.56 0 0 1 12 6.84c.85 0 1.7.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0 0 12 2Z" />
                  </svg>
                </a>
              </div>
            </div>
            <div className="relative aspect-[4/5] w-full rounded-[20px] overflow-hidden border border-white/[0.12] bg-gradient-to-b from-[#23201c] via-[#171513] to-[#0b0b0b]">
              <Image
                src="/profile/arvindhan-profile.png"
                alt={siteConfig.name}
                fill
                sizes="400px"
                loading="eager"
                className="object-contain object-bottom scale-[1.04]"
              />
              <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/85 via-black/40 to-transparent flex items-end p-5">
                <div className="text-[36px] md:text-[42px] font-light leading-none tracking-[-0.04em] text-[#f4f4f2]">
                  {siteConfig.name.split(" ")[0]}
                </div>
              </div>
            </div>
            <p className="text-[10px] tracking-[0.14em] uppercase text-[#f4f4f2]/52">
              Founder · AI &amp; Full-Stack Engineer · Product Builder
            </p>
          </div>

          {/* Right Single-Stage Animated From → To Progression + Zig-Zag Timeline + Quote + 2-Col Bio */}
          <div className="lg:col-span-8 space-y-14">
            <div className="space-y-3 border-b border-white/[0.1] pb-10">
              <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.14em] text-[#f4f4f2]/50">
                <span>from</span>
                <div className="flex items-center gap-2">
                  {journeySteps.map((_, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setActiveJourney(idx)}
                      className={`tabular-nums text-[11px] px-2 py-0.5 rounded-full transition-colors ${
                        activeJourney === idx
                          ? "bg-[#f4f4f2] text-[#0b0b0b]"
                          : "text-[#f4f4f2]/45 hover:text-[#f4f4f2]"
                      }`}
                    >
                      0{idx + 1}
                    </button>
                  ))}
                  <span className="tabular-nums text-[#f75817] ml-1">
                    0{activeJourney + 1} — 03
                  </span>
                </div>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeJourney}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -14 }}
                  transition={{ duration: 0.36 }}
                  className="space-y-2"
                >
                  <div className="border border-white/[0.14] bg-[#0a0a0a] text-[#f4f4f2] px-6 py-4 text-[34px] sm:text-[50px] md:text-[62px] font-light leading-none tracking-[-0.04em]">
                    {journeySteps[activeJourney].from}
                  </div>
                  <div className="text-[11px] uppercase tracking-[0.14em] text-[#f4f4f2]/45 pt-1">
                    to
                  </div>
                  <div className="border border-white/[0.14] bg-[#0a0a0a] text-[#f4f4f2] px-6 py-4 text-[34px] sm:text-[50px] md:text-[62px] font-light leading-none tracking-[-0.04em]">
                    {journeySteps[activeJourney].to}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Zig-zag geometric timeline SVG + clickable numbered 01–03 summary */}
            <div className="space-y-4">
              <svg
                viewBox="0 0 640 52"
                fill="none"
                aria-hidden="true"
                className="w-full h-12 text-[#f4f4f2]/28"
              >
                <polyline
                  points="10,40 90,14 170,38 255,12 340,36 425,16 510,38 630,12"
                  stroke="currentColor"
                  strokeWidth="1.5"
                />
                <circle cx="90" cy="14" r="4" fill={activeJourney === 0 ? "#f75817" : "#f4f4f2"} />
                <circle cx="340" cy="36" r="4" fill={activeJourney === 1 ? "#f75817" : "#f4f4f2"} />
                <polygon points="622,20 638,20 630,6" fill={activeJourney === 2 ? "#f75817" : "#f4f4f2"} />
              </svg>
              <div className="divide-y divide-white/[0.08] border-t border-b border-white/[0.08] text-[15px] font-light">
                {journeySteps.map((s, i) => (
                  <button
                    key={s.from}
                    type="button"
                    onClick={() => setActiveJourney(i)}
                    className={`w-full text-left py-3.5 flex items-center justify-between gap-4 transition-colors ${
                      activeJourney === i ? "text-[#f4f4f2]" : "text-[#f4f4f2]/48 hover:text-[#f4f4f2]"
                    }`}
                  >
                    <span className="flex items-center gap-4">
                      <span className="text-[11px] tabular-nums text-[#f4f4f2]/45">0{i + 1}</span>
                      <span>
                        From <span className="text-[#f4f4f2]/62">{s.from}</span> to{" "}
                        <span className="text-[#f4f4f2] font-normal">{s.to}</span>
                      </span>
                    </span>
                    {activeJourney === i && (
                      <span className="w-1.5 h-1.5 rounded-full bg-[#f4f4f2] shrink-0" />
                    )}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <div className="text-[56px] leading-none font-serif text-[#f75817] -mb-4">
                &ldquo;
              </div>
              <blockquote className="text-[30px] sm:text-[40px] md:text-[46px] font-light leading-[1.15] tracking-[-0.032em] text-[#f4f4f2]">
                Great design doesn&apos;t just look different. It makes people
                experience something differently.&rdquo;
              </blockquote>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-[15px] font-light leading-[1.7] text-[#f4f4f2]/68 pt-6 border-t border-white/[0.1]">
              <p>{siteConfig.about.intro}</p>
              <div className="space-y-4">
                <p>{siteConfig.about.engineeringApproach}</p>
                <p className="text-[13px] text-[#f4f4f2]/52">
                  Write directly to{" "}
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="text-[#f4f4f2] underline underline-offset-4"
                  >
                    {siteConfig.email}
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* S3 — Dark "WE'RE A SMALL TEAM WITH BIG IDEAS." + Floating Moss Rock + Outline Pill Statement (Sheet 5) */}
      <section
        id="intro"
        data-chapter="dark"
        data-tone="dark"
        className="relative bg-transparent text-[var(--ink)] py-24 md:py-36 overflow-hidden transition-colors duration-500"
      >
        <div className="max-w-[1344px] mx-auto px-6 md:px-12 space-y-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <Reveal className="lg:col-span-5 space-y-6">
              <div className="flex items-center gap-4">
                <div className="text-[10px] tracking-[0.16em] uppercase text-[#f4f4f2]/45">
                  Your local time · <span className="tabular-nums text-[#f4f4f2]/80">{localTime || "--:--"}</span>
                </div>
                {/* 4x2 monochrome checkerboard pixel accent bar (Sheet 5) */}
                <span aria-hidden="true" className="grid grid-cols-4 gap-0.5 w-8 h-4 shrink-0">
                  <i className="bg-white/75" /><i className="bg-transparent" /><i className="bg-white/75" /><i className="bg-transparent" />
                  <i className="bg-transparent" /><i className="bg-white/75" /><i className="bg-transparent" /><i className="bg-white/75" />
                </span>
              </div>
              <h2 className="text-[44px] sm:text-[60px] md:text-[72px] font-light leading-[0.96] tracking-[-0.048em] uppercase">
                We&apos;re a small studio with big ideas.
              </h2>
              <p className="text-[14px] font-light leading-[1.6] text-[#f4f4f2]/62 max-w-sm">
                NEXORA DIGITAL is a digital creative &amp; engineering studio
                focused on design, technology and experiences.
              </p>
            </Reveal>

            <div className="lg:col-span-4 relative aspect-[4/3] w-full">
              <Image
                src="/teseract/who_moss_rock.jpg"
                alt="Sculptural mossy boulder on pitch-black studio canvas"
                fill
                sizes="420px"
                loading="eager"
                className="object-contain"
              />
            </div>

            <Reveal className="lg:col-span-3">
              <div className="rounded-[20px] border border-white/[0.12] bg-[#0a0a0a] p-6 space-y-4">
                <div className="flex items-center justify-between text-[11px] tracking-[0.14em] uppercase text-[#f4f4f2]/55 border-b border-white/[0.08] pb-3">
                  <span>NEXORA</span>
                  <span className="tabular-nums">/01</span>
                </div>
                <ul className="space-y-2 text-[12px] tracking-[0.14em] uppercase text-[#f4f4f2]/85">
                  <li>+ Strategy</li>
                  <li>+ Design</li>
                  <li>+ Technology</li>
                  <li>+ Experiences</li>
                </ul>
              </div>
            </Reveal>
          </div>

          {/* Inline rounded-outline keyword statement + subtle wireframe globe SVG (Sheet 5) */}
          <Reveal className="relative max-w-4xl mx-auto">
            <svg
              viewBox="0 0 120 120"
              fill="none"
              aria-hidden="true"
              className="hidden lg:block pointer-events-none absolute -left-32 top-1/2 -translate-y-1/2 w-24 h-24 text-white/25 animate-ft-spin"
            >
              <circle cx="60" cy="60" r="52" stroke="currentColor" strokeWidth="1" />
              <ellipse cx="60" cy="60" rx="24" ry="52" stroke="currentColor" strokeWidth="1" />
              <ellipse cx="60" cy="60" rx="52" ry="20" stroke="currentColor" strokeWidth="1" />
              <line x1="8" y1="60" x2="112" y2="60" stroke="currentColor" strokeWidth="1" />
            </svg>
            <p className="text-[30px] sm:text-[44px] md:text-[56px] font-light leading-[1.18] tracking-[-0.04em] text-[#f4f4f2]/88">
              We combine{" "}
              <span className="inline-block rounded-full border border-white/25 px-4 py-0.5 text-[#f4f4f2]">
                strategy,
              </span>{" "}
              <span className="inline-block rounded-full border border-white/25 px-4 py-0.5 text-[#f4f4f2]">
                design,
              </span>{" "}
              technology, interaction and{" "}
              <span className="inline-block rounded-full border border-white/25 px-4 py-0.5 text-[#f4f4f2]">
                storytelling
              </span>{" "}
              ↗ to create websites and digital experiences made specifically for
              your brand.
            </p>
          </Reveal>
        </div>
      </section>

      {/* S4 — Dark interactive 3-card deck (#why) matching Sheet 5 */}
      <section
        id="why"
        data-chapter="dark"
        data-tone="dark"
        className="relative bg-transparent text-[var(--ink)] py-24 md:py-36 border-t border-white/[0.06] transition-colors duration-500"
      >
        <div className="max-w-[1344px] mx-auto px-6 md:px-12 space-y-20">
          <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-3">
              <span className="pill-label">Why NEXORA exists /02</span>
            </div>
            <h2 className="lg:col-span-9 text-[30px] sm:text-[42px] md:text-[52px] font-light leading-[1.14] tracking-[-0.038em] text-[#f4f4f2]/88">
              The idea behind NEXORA came from a simple observation: businesses
              with great ideas were often represented by digital experiences
              that felt{" "}
              <span className="inline-block border border-[#fb2629]/55 bg-[#fb2629]/10 px-2.5 py-0.5 rounded-md text-[#f4f4f2]">
                exactly the same.
              </span>
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5 space-y-3">
              <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.12em] text-[#f4f4f2]/50 pb-2">
                <span>(tap to strike)</span>
                <button
                  type="button"
                  onClick={() => setDismissed([])}
                  className="inline-flex items-center gap-1.5 hover:text-white transition-colors tabular-nums"
                >
                  <RotateCcw size={11} />
                  <span>{dismissed.length} / 3</span>
                </button>
              </div>
              {whyCards.map((card) => {
                const struck = dismissed.includes(card.id);
                return (
                  <button
                    key={card.id}
                    type="button"
                    onClick={() => toggleCard(card.id)}
                    className={`w-full text-left rounded-[16px] border px-6 py-5 transition-all ${
                      struck
                        ? "border-[#fb2629]/45 bg-[#fb2629]/[0.05] opacity-65"
                        : "border-white/[0.12] bg-black hover:border-white/30"
                    }`}
                  >
                    <div className="text-[12px] text-[#f4f4f2]/50 mb-1">
                      {card.label}
                    </div>
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={`${card.id}-${struck}`}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className={`text-[32px] font-light tracking-[-0.03em] leading-none ${
                          struck
                            ? "line-through decoration-[#fb2629] text-[#f4f4f2]/45"
                            : "text-[#f4f4f2]"
                        }`}
                      >
                        {card.word}
                      </motion.div>
                    </AnimatePresence>
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-7 space-y-8 lg:pt-8">
              <h3 className="text-[28px] md:text-[34px] font-light tracking-[-0.03em]">
                {siteConfig.name} wanted to build something different.
              </h3>
              <p className="text-[16px] md:text-[17px] font-light leading-[1.68] text-[#f4f4f2]/65 max-w-xl">
                NEXORA DIGITAL brings together strategy, design and engineering
                to create digital experiences that are not only visually
                distinctive, but also intuitive, purposeful and built around the
                people using them.
              </p>
              <blockquote className="text-[30px] sm:text-[42px] md:text-[50px] font-light leading-[1.12] tracking-[-0.038em] pt-8 border-t border-white/[0.08]">
                &ldquo;Technology creates possibilities. Design gives those
                possibilities meaning.&rdquo;
              </blockquote>

              {/* Goal card with checkerboard header strip (Sheet 5 frame 12) */}
              <div className="rounded-[20px] border border-white/[0.12] bg-black/70 overflow-hidden max-w-md">
                <div className="flex items-center justify-between px-5 py-3 border-b border-white/[0.08]">
                  <span aria-hidden="true" className="grid grid-cols-6 gap-0.5 w-12 h-3">
                    <i className="bg-white/75" /><i className="bg-transparent" /><i className="bg-white/75" /><i className="bg-transparent" /><i className="bg-white/75" /><i className="bg-transparent" />
                    <i className="bg-transparent" /><i className="bg-white/75" /><i className="bg-transparent" /><i className="bg-white/75" /><i className="bg-transparent" /><i className="bg-white/75" />
                  </span>
                  <span className="text-[10px] tracking-[0.14em] uppercase text-[#f4f4f2]/50">
                    For {siteConfig.name.split(" ")[0]}
                  </span>
                </div>
                <div className="p-5 space-y-2.5">
                  <div className="text-[11px] uppercase tracking-[0.14em] text-[#f4f4f2]/55">
                    The goal is simple:
                  </div>
                  <ul className="space-y-1.5 text-[14px] font-light text-[#f4f4f2]/85">
                    <li>+ build products people understand,</li>
                    <li>+ create experiences people remember,</li>
                    <li>+ and help businesses move beyond ordinary.</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* S5 — Dark Obsidian Philosophy (#philosophy) matching Stitch who_2.png */}
      <section
        id="philosophy"
        data-chapter="dark"
        data-tone="dark"
        className="relative bg-black text-[#f4f4f2] py-24 md:py-36 border-t border-white/[0.06]"
      >
        <div className="max-w-[1344px] mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <Reveal className="lg:col-span-5 space-y-6">
            <div className="flex items-center justify-between border-b border-white/[0.1] pb-4 text-[11px] uppercase tracking-[0.14em] text-[#f4f4f2]/50">
              <span>Our Philosophy</span>
              <span className="tabular-nums">/03</span>
            </div>
            <div className="rounded-[24px] border border-white/[0.12] bg-[#0a0a0a] p-6 flex items-center gap-5">
              <div className="relative w-20 h-24 rounded-[14px] overflow-hidden border border-white/[0.1] shrink-0">
                <Image
                  src="/stitch_dark/phil-prism.png"
                  alt=""
                  fill
                  sizes="96px"
                  loading="eager"
                  className="object-cover"
                />
              </div>
              <div className="space-y-1">
                <div className="text-[18px] font-light leading-[1.18] tracking-[-0.02em] uppercase text-[#f4f4f2]">
                  Understand first. Design second. Build better.
                </div>
                <div className="text-[11px] text-[#f4f4f2]/52 uppercase tracking-[0.08em]">
                  We don&apos;t jump straight into design.
                </div>
              </div>
            </div>
          </Reveal>

          <div className="lg:col-span-7 divide-y divide-white/[0.1] border-t border-white/[0.1]">
            {philosophySteps.map((step) => (
              <div
                key={step.num}
                className="py-6 flex items-center gap-5 text-[22px] sm:text-[26px] font-light tracking-[-0.025em] text-[#f4f4f2]"
              >
                <span className="w-9 h-9 rounded-[8px] bg-[#f4f4f2] text-[#0b0b0b] text-[11px] font-medium tabular-nums flex items-center justify-center shrink-0">
                  {step.num}
                </span>
                <span>{step.text}</span>
              </div>
            ))}
            <div className="pt-6">
              <Link
                href="/experience"
                className="group inline-flex items-center gap-2 text-[13px] font-medium text-[#f4f4f2] hover:opacity-75 transition-opacity"
              >
                <span>Our approach: how an idea becomes an experience</span>
                <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* S6 — Dark Obsidian How We Think (#how-we-think) with Stitch real artworks (who_3.png & who_4.png) */}
      <section
        id="how-we-think"
        data-chapter="dark"
        data-tone="dark"
        className="relative bg-black text-[#f4f4f2] py-20 md:py-32 border-t border-white/[0.08]"
      >
        <div className="max-w-[1344px] mx-auto px-6 md:px-12 space-y-20">
          <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.14em] text-[#f4f4f2]/50 border-b border-white/[0.1] pb-5">
            <span>How We Think</span>
            <span>Our Philosophy</span>
            <span>NEXORA DIGITAL</span>
          </div>

          <div className="space-y-24">
            {thinkChapters.map((ch) => (
              <Reveal key={ch.range} className="space-y-10">
                <div className="flex items-center gap-4 text-[12px] tabular-nums text-[#f4f4f2]/45">
                  <span className="text-[#f4f4f2]/75">{ch.range}</span>
                </div>
                <h3 className="text-[48px] sm:text-[72px] md:text-[96px] font-light leading-[0.94] tracking-[-0.052em] text-[#f4f4f2]">
                  {ch.title}
                </h3>
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
                  <div className="lg:col-span-5 space-y-4">
                    <div className="flex gap-3 text-[11px] uppercase tracking-[0.1em] text-[#f4f4f2]/45">
                      {ch.tags.map((t) => (
                        <span key={t}>{t}</span>
                      ))}
                    </div>
                    <p className="text-[20px] md:text-[24px] font-light leading-[1.35] tracking-[-0.02em] text-[#f4f4f2]/82">
                      {ch.body}
                    </p>
                    <Link
                      href={ch.cta.href}
                      className="group inline-flex items-center gap-2 text-[13px] font-medium text-[#f4f4f2] pt-2 underline underline-offset-4 decoration-white/30 hover:decoration-white"
                    >
                      <RollText>{ch.cta.label}</RollText>
                      <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
                    </Link>
                  </div>

                  <div className="lg:col-span-7">
                    <div className="rounded-[20px] overflow-hidden border border-white/[0.12] bg-[#0a0a0a]">
                      <div className="relative h-[260px] sm:h-[320px] w-full overflow-hidden">
                        <Image
                          src={ch.artImg}
                          alt={ch.artLabel}
                          fill
                          sizes="(max-width: 1024px) 100vw, 55vw"
                          loading="eager"
                          className="object-cover"
                        />
                        <span className="absolute top-4 left-4 z-10 rounded-full bg-black/65 backdrop-blur-md border border-white/[0.14] text-white px-3 py-1 text-[10px] uppercase tracking-[0.14em]">
                          {ch.artLabel}
                        </span>
                      </div>
                      <div className="grid grid-cols-4">
                        {ch.swatches.map((hex) => (
                          <div
                            key={hex}
                            className="h-10 flex items-center justify-center font-mono text-[10px] text-white/95"
                            style={{ backgroundColor: hex }}
                          >
                            {hex.replace("#", "")}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* S7 — Dark Promise (#promise) with giant braces + crimson underline (Stitch who_4.png) */}
      <section
        id="promise"
        data-chapter="dark"
        data-tone="dark"
        className="relative bg-black text-[#f4f4f2] py-28 md:py-40 text-center border-t border-white/[0.06]"
      >
        <div className="max-w-4xl mx-auto px-6 space-y-8 flex flex-col items-center">
          <span className="pill-label">Our Promise</span>
          <h2 className="text-[36px] sm:text-[52px] md:text-[64px] font-light leading-[1.08] tracking-[-0.045em] text-[#f4f4f2]">
            <span className="text-[#f4f4f2]/35 font-extralight mr-1">{`{`}</span>
            We will never build something just because everyone else is doing
            it.
            <span className="text-[#f4f4f2]/35 font-extralight ml-1">{`}`}</span>
          </h2>
          <p className="text-[16px] md:text-[18px] font-light text-[#f4f4f2]/62 max-w-lg">
            We&apos;ll question the obvious. We&apos;ll explore different
            directions. And we&apos;ll always ask:
          </p>
          <div className="text-[32px] sm:text-[46px] md:text-[56px] italic font-extralight tracking-[-0.03em] text-[#f4f4f2] border-b-[3px] border-[#fb2629] pb-2">
            Is this right for the brand?
          </div>
          <Link
            href="/contact"
            className="group mt-2 inline-flex items-center gap-2 rounded-full bg-[#f4f4f2] text-black px-8 py-4 text-[14px] font-medium hover:bg-white transition-transform hover:scale-[1.02]"
          >
            <RollText>Start a Project</RollText>
            <ArrowRight size={14} />
          </Link>
        </div>
      </section>
    </div>
  );
};

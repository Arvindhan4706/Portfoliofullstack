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
    artGrad: "from-[#d60111] via-[#8c0102] to-[#150101]",
    artLabel: "Inspiration 01 · Form",
    swatches: ["#D60111", "#8C0102", "#580100", "#150101"],
  },
  {
    range: "02 — 03",
    title: "Details matter.",
    tags: ["(details)", "(02)", "(feel)"],
    body: "A button. A transition. A headline. A colour. A loading screen. Small details can change how something feels. We care about those details.",
    cta: { label: "Explore our work", href: "/projects" },
    artGrad: "from-[#f9d491] via-[#4ec1d0] to-[#027451]",
    artLabel: "Inspiration 02 · Colour",
    swatches: ["#F9D491", "#4EC1D0", "#027451", "#982D31"],
  },
  {
    range: "03 — 03",
    title: "Different doesn’t mean complicated.",
    tags: ["(ideas)", "(03)", "(clarity)"],
    body: "We love creative ideas. But creativity should never get in the way of clarity. If someone can’t understand what you’re offering, the design isn’t doing its job.",
    cta: { label: "Our approach", href: "/experience" },
    artGrad: "from-[#ff9a8b] via-[#a18cd1] to-[#65c5e7]",
    artLabel: "Inspiration 03 · Clarity",
    swatches: ["#F7D558", "#65C5E7", "#8194D4", "#DF96B8"],
  },
];

export const WhoWeAreView = () => {
  const [dismissed, setDismissed] = useState<string[]>([]);
  const [localTime, setLocalTime] = useState("");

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

      {/* S2 — Light Sticky Founder Portrait + Black Highlight Transition Rows (Sheet 4) */}
      <section
        id="founder"
        data-chapter="light"
        data-tone="light"
        className="relative bg-white text-[#0b0b0b] py-20 md:py-32"
      >
        <div className="max-w-[1344px] mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Sticky Portrait Frame */}
          <div className="lg:col-span-4 lg:sticky lg:top-28 space-y-3">
            <span className="inline-flex items-center rounded-full bg-[#0b0b0b] text-[#f4f4f2] px-3 py-1 text-[9.5px] tracking-[0.14em] uppercase font-medium">
              The person behind NEXORA
            </span>
            <div className="relative aspect-[4/5] w-full rounded-[20px] overflow-hidden border border-black/[0.1] bg-gradient-to-b from-[#eae6dd] via-[#dcd5c9] to-[#2a2723]">
              <Image
                src="/profile/arvindhan-profile.png"
                alt={siteConfig.name}
                fill
                sizes="400px"
                loading="eager"
                className="object-contain object-bottom scale-[1.04]"
              />
              <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/80 via-black/35 to-transparent flex items-end p-5">
                <div className="text-[36px] md:text-[42px] font-light leading-none tracking-[-0.04em] text-[#f4f4f2]">
                  {siteConfig.name.split(" ")[0]}
                </div>
              </div>
            </div>
            <p className="text-[10px] tracking-[0.14em] uppercase text-[#0b0b0b]/55">
              Founder · AI &amp; Full-Stack Engineer · Product Builder
            </p>
          </div>

          {/* Right Black-Highlight Step Progression + Quote + 2-Col Bio */}
          <div className="lg:col-span-8 space-y-16">
            <div className="space-y-10">
              {journeySteps.map((step, idx) => (
                <div key={step.from} className="space-y-2 border-b border-black/[0.08] pb-8">
                  <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.14em] text-[#0b0b0b]/50">
                    <span>from</span>
                    <span className="tabular-nums text-[#f75817]">
                      0{idx + 1} — 03
                    </span>
                  </div>
                  <div className="bg-[#0b0b0b] text-[#f4f4f2] px-5 py-3 text-[34px] sm:text-[48px] md:text-[58px] font-light leading-none tracking-[-0.04em]">
                    {step.from}
                  </div>
                  <div className="text-[11px] uppercase tracking-[0.14em] text-[#0b0b0b]/50 pt-1">
                    to
                  </div>
                  <div className="bg-[#0b0b0b] text-[#f4f4f2] px-5 py-3 text-[34px] sm:text-[48px] md:text-[58px] font-light leading-none tracking-[-0.04em]">
                    {step.to}
                  </div>
                </div>
              ))}
            </div>

            <div className="space-y-4">
              <div className="text-[56px] leading-none font-serif text-[#f75817] -mb-4">
                &ldquo;
              </div>
              <blockquote className="text-[30px] sm:text-[40px] md:text-[46px] font-light leading-[1.15] tracking-[-0.032em] text-[#0b0b0b]">
                Great design doesn&apos;t just look different. It makes people
                experience something differently.&rdquo;
              </blockquote>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-[15px] font-light leading-[1.7] text-[#0b0b0b]/72 pt-4 border-t border-black/[0.08]">
              <p>{siteConfig.about.intro}</p>
              <div className="space-y-4">
                <p>{siteConfig.about.engineeringApproach}</p>
                <p className="text-[13px] text-[#0b0b0b]/55">
                  Write directly to{" "}
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="text-[#0b0b0b] underline underline-offset-4"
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
        className="relative bg-black text-[#f4f4f2] py-24 md:py-36 overflow-hidden"
      >
        <div className="max-w-[1344px] mx-auto px-6 md:px-12 space-y-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <Reveal className="lg:col-span-5 space-y-6">
              <div className="text-[10px] tracking-[0.16em] uppercase text-[#f4f4f2]/45">
                Your local time · <span className="tabular-nums text-[#f4f4f2]/80">{localTime || "--:--"}</span>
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

          {/* Inline rounded-outline keyword statement matching Sheet 5 */}
          <Reveal className="max-w-4xl mx-auto">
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
        className="relative bg-[#070707] text-[#f4f4f2] py-24 md:py-36 border-t border-white/[0.06]"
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
            </div>
          </div>
        </div>
      </section>

      {/* S5 — Light Philosophy (#philosophy) */}
      <section
        id="philosophy"
        data-chapter="light"
        data-tone="light"
        className="relative bg-white text-[#0b0b0b] py-24 md:py-36"
      >
        <div className="max-w-[1344px] mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <Reveal className="lg:col-span-5 space-y-6">
            <div className="flex items-center justify-between border-b border-black/[0.1] pb-4 text-[11px] uppercase tracking-[0.14em] text-[#0b0b0b]/50">
              <span>Our Philosophy</span>
              <span className="tabular-nums">/03</span>
            </div>
            <div className="rounded-[24px] border border-black/[0.09] bg-[#f4f4f2] p-6 flex items-center gap-5">
              <div className="w-20 h-24 rounded-[14px] bg-gradient-to-br from-[#65c5e7] via-[#8194d4] to-[#fb2629] shrink-0" />
              <div className="space-y-1">
                <div className="text-[18px] font-light leading-[1.18] tracking-[-0.02em] uppercase">
                  Understand first. Design second. Build better.
                </div>
                <div className="text-[11px] text-[#0b0b0b]/55 uppercase tracking-[0.08em]">
                  We don&apos;t jump straight into design.
                </div>
              </div>
            </div>
          </Reveal>

          <div className="lg:col-span-7 divide-y divide-black/[0.1] border-t border-black/[0.1]">
            {philosophySteps.map((step) => (
              <div
                key={step.num}
                className="py-6 flex items-center gap-5 text-[22px] sm:text-[26px] font-light tracking-[-0.025em]"
              >
                <span className="w-9 h-9 rounded-[8px] bg-[#0b0b0b] text-[#f4f4f2] text-[11px] tabular-nums flex items-center justify-center shrink-0">
                  {step.num}
                </span>
                <span>{step.text}</span>
              </div>
            ))}
            <div className="pt-6">
              <Link
                href="/experience"
                className="group inline-flex items-center gap-2 text-[13px] font-medium text-[#0b0b0b] hover:opacity-70 transition-opacity"
              >
                <span>Our approach: how an idea becomes an experience</span>
                <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* S6 — Light How We Think (#how-we-think) with colour artwork cards (reference.mp4 Sheet 6) */}
      <section
        id="how-we-think"
        data-chapter="light"
        data-tone="light"
        className="relative bg-white text-[#0b0b0b] py-20 md:py-32 border-t border-black/[0.08]"
      >
        <div className="max-w-[1344px] mx-auto px-6 md:px-12 space-y-20">
          <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.14em] text-[#0b0b0b]/50 border-b border-black/[0.1] pb-5">
            <span>How We Think</span>
            <span>Our Philosophy</span>
            <span>NEXORA</span>
          </div>

          <div className="space-y-24">
            {thinkChapters.map((ch) => (
              <Reveal key={ch.range} className="space-y-10">
                <div className="flex items-center gap-4 text-[12px] tabular-nums text-[#0b0b0b]/45">
                  <span className="text-[#fb2629]">{ch.range}</span>
                </div>
                <h3 className="text-[48px] sm:text-[72px] md:text-[96px] font-light leading-[0.94] tracking-[-0.052em] text-[#0b0b0b]">
                  {ch.title}
                </h3>
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
                  <div className="lg:col-span-5 space-y-4">
                    <div className="flex gap-3 text-[11px] uppercase tracking-[0.1em] text-[#0b0b0b]/45">
                      {ch.tags.map((t) => (
                        <span key={t}>{t}</span>
                      ))}
                    </div>
                    <p className="text-[20px] md:text-[24px] font-light leading-[1.35] tracking-[-0.02em] text-[#0b0b0b]/82">
                      {ch.body}
                    </p>
                    <Link
                      href={ch.cta.href}
                      className="group inline-flex items-center gap-2 text-[13px] font-medium text-[#0b0b0b] pt-2"
                    >
                      <RollText>{ch.cta.label}</RollText>
                      <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
                    </Link>
                  </div>

                  <div className="lg:col-span-7">
                    <div className="rounded-[20px] overflow-hidden border border-black/[0.08]">
                      <div className={`relative h-[220px] sm:h-[260px] bg-gradient-to-br ${ch.artGrad} p-6 flex items-start justify-between`}>
                        <span className="rounded-full bg-black/50 backdrop-blur-md text-white px-3 py-1 text-[10px] uppercase tracking-[0.14em]">
                          {ch.artLabel}
                        </span>
                      </div>
                      <div className="grid grid-cols-4">
                        {ch.swatches.map((hex) => (
                          <div
                            key={hex}
                            className="h-10 flex items-center justify-center font-mono text-[10px] text-white/90"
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

      {/* S7 — Dark Promise (#promise) */}
      <section
        id="promise"
        data-chapter="dark"
        data-tone="dark"
        className="relative bg-black text-[#f4f4f2] py-28 md:py-40 text-center"
      >
        <div className="max-w-4xl mx-auto px-6 space-y-8 flex flex-col items-center">
          <span className="pill-label">Our Promise</span>
          <h2 className="text-[36px] sm:text-[52px] md:text-[66px] font-light leading-[1.06] tracking-[-0.045em]">
            We will never build something just because everyone else is doing
            it. We&apos;ll question the obvious. We&apos;ll explore different
            directions. And we&apos;ll always ask:{" "}
            <em className="italic font-extralight text-[#f4f4f2]/90">
              Is this right for the brand?
            </em>
          </h2>
          <Link
            href="/contact"
            className="group inline-flex items-center gap-2 rounded-full bg-[#f4f4f2] text-black px-8 py-4 text-[14px] font-medium hover:bg-white transition-transform hover:scale-[1.02]"
          >
            <RollText>Start a Project</RollText>
            <ArrowRight size={14} />
          </Link>
        </div>
      </section>
    </div>
  );
};

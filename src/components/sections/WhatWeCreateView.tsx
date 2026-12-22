"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Sparkles } from "lucide-react";
import { BrandMark } from "@/components/layout/Navbar";
import { CornerDots, Reveal, RollText, STUDIO_EASE } from "@/components/motion/MotionPrimitives";

interface DetailedService {
  id: string;
  num: string;
  title: string;
  desc: string;
  chips: string[];
  dark: boolean;
  flip?: boolean;
  previewImg: string;
  previewLabel: string;
  previewHref: string;
  prismCenterpiece?: boolean;
}

const detailedServices: DetailedService[] = [
  {
    id: "website-design",
    num: "01",
    title: "Website Design",
    desc: "Make a great first impression. We design websites that look beautiful, feel intuitive and communicate your business clearly.",
    chips: [
      "UX Strategy",
      "User Journeys",
      "Wireframes",
      "UI Design",
      "Responsive Design",
      "Prototyping",
      "Design Systems",
      "Interaction Design",
    ],
    dark: true,
    previewImg: "/projects/ledgeros.png",
    previewLabel: "LedgerOS",
    previewHref: "/projects/ledgeros",
  },
  {
    id: "website-development",
    num: "02",
    title: "Website Development",
    desc: "From design to reality. We turn the design into a real, responsive and functional website.",
    chips: [
      "Business Websites",
      "Corporate Websites",
      "Landing Pages",
      "CMS Websites",
      "Interactive Websites",
      "Web Applications",
    ],
    dark: true,
    flip: true,
    previewImg: "/projects/sterling-industrial.png",
    previewLabel: "MECELFAB",
    previewHref: "/projects/mecelfab",
  },
  {
    id: "e-commerce",
    num: "03",
    title: "E-commerce",
    desc: "Make buying feel simple. From discovering a product to completing a purchase, we design every step of the experience.",
    chips: ["Product Pages", "Shopping Experiences", "Cart & Checkout", "Payment Integration", "Order Management", "Admin Dashboards"],
    dark: true,
    previewImg: "/projects/yazh.png",
    previewLabel: "Yazh Creations",
    previewHref: "/projects/yazh-creations",
  },
  {
    id: "interactive-3d",
    num: "04",
    title: "Interactive & 3D",
    desc: "Don’t just show people. Let them experience it. We create digital experiences using motion, interaction and 3D.",
    chips: ["Scroll animations", "Interactive storytelling", "Product interactions", "Micro-interactions", "Cinematic experiences"],
    dark: true,
    flip: true,
    previewImg: "/projects/youthfest.png",
    previewLabel: "YouthFest 2026",
    previewHref: "/projects/youthfest-2026",
  },
  {
    id: "brand-kits-identity",
    num: "05",
    title: "Brand Kits & Identity",
    desc: "Your brand should feel consistent everywhere. We design your logo and build the brand kit around it: every logo file, your colours, your typefaces and the guidelines.",
    chips: ["Logo Design", "Brand Kits", "Brand Guidelines", "Colour Systems", "Typography", "Digital Assets"],
    dark: true,
    previewImg: "/projects/nritya-laya.png",
    previewLabel: "Nritya Laya · Identity",
    previewHref: "/projects/nritya-laya",
  },
  {
    id: "apps-saas",
    num: "06",
    title: "Apps & SaaS",
    desc: "Apps people actually want to use. We design and build web and mobile apps, from the first user flow to the working product: SaaS platforms, dashboards and APIs.",
    chips: ["Mobile Apps", "Web Apps", "SaaS Platforms", "Dashboards", "User Flows", "Prototypes"],
    dark: true,
    flip: true,
    previewImg: "/projects/andzee.png",
    previewLabel: "ANDZEE · QuizArena",
    previewHref: "/projects/andzee-quiz-arena",
  },
  {
    id: "ai-automation",
    num: "07",
    title: "AI & Automation",
    desc: "Make your business work smarter. Practical LLM experiences, RAG pipelines, intelligent dashboards and automated workflows.",
    chips: ["AI Experiences", "Workflow Automation", "AI Interfaces", "Internal Tools", "Intelligent Dashboards", "API Integrations"],
    dark: true,
    prismCenterpiece: true,
    previewImg: "/teseract/services_3d_prism.jpg",
    previewLabel: "AI & Automation",
    previewHref: "/projects/cybershield-ai",
  },
  {
    id: "digital-strategy",
    num: "08",
    title: "Digital Strategy",
    desc: "Before we build, we think. We align positioning, architecture, content hierarchy and user research before shipping.",
    chips: ["Digital Positioning", "Website Strategy", "User Research", "Competitor Analysis", "Content Structure"],
    dark: true,
    flip: true,
    previewImg: "/projects/atmosyn.png",
    previewLabel: "Atmosyn",
    previewHref: "/projects/atmosyn",
  },
];

const brandPalette = [
  { name: "Void Black", hex: "#000000" },
  { name: "Studio Paper", hex: "#F4F4F2" },
  { name: "Canvas White", hex: "#FFFFFF" },
  { name: "Signal Red", hex: "#FB2629" },
  { name: "Founder Warm", hex: "#F75817" },
];

export const WhatWeCreateView = () => {
  return (
    <div className="flex-1">
      {/* S1 — Dark Centered Hero with pill jump links (reference.mp4 Sheet 6) */}
      <section
        id="create-hero"
        data-chapter="dark"
        data-tone="dark"
        className="relative bg-transparent text-[var(--ink)] pt-36 pb-20 md:pt-44 md:pb-24 text-center transition-colors duration-500"
      >
        <div className="max-w-4xl mx-auto px-6 space-y-6 flex flex-col items-center">
          <Reveal>
            <span className="pill-label">What We Create</span>
          </Reveal>
          <Reveal delay={0.04}>
            <h1 className="text-[48px] sm:text-[68px] md:text-[84px] font-light leading-[0.98] tracking-[-0.05em]">
              Digital experiences built around your business.
            </h1>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="text-[16px] md:text-[18px] font-light leading-[1.6] text-[#f4f4f2]/62 max-w-xl">
              We don&apos;t believe in fixed packages. Every business has
              different goals, audiences and challenges. So we build what makes
              sense for you.
            </p>
          </Reveal>
          <Reveal delay={0.12} className="flex flex-wrap justify-center gap-2 pt-4 max-w-2xl">
            {detailedServices.map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                className="rounded-full border border-white/[0.12] bg-white/[0.03] hover:bg-white/[0.1] px-3.5 py-1.5 text-[11px] text-[#f4f4f2]/75 hover:text-white transition-colors"
              >
                <span className="tabular-nums text-[#f4f4f2]/45 mr-1.5">{s.num}</span>
                {s.title}
              </a>
            ))}
          </Reveal>
        </div>
      </section>

      {/* S2 — Alternating Dark/Light Rounded Bento Showcase Cards (reference.mp4 Sheet 6 & 7) */}
      <section className="py-6 bg-transparent transition-colors duration-500">
        <div className="max-w-[1344px] mx-auto px-4 md:px-8 flex flex-col gap-5">
          {detailedServices.map((svc, idx) => (
            <motion.article
              key={svc.id}
              id={svc.id}
              data-chapter={svc.dark ? "dark" : "light"}
              initial={{ opacity: 0.45, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.42, delay: Math.min(idx * 0.02, 0.08), ease: STUDIO_EASE }}
              className={`relative scroll-mt-24 rounded-[32px] border p-4 md:p-6 grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch ${
                svc.dark
                  ? "bg-[#0e0e0e] border-white/[0.1] text-[#f4f4f2]"
                  : "bg-[#f5f5f3] border-black/[0.08] text-[#0b0b0b]"
              }`}
            >
              <CornerDots />
              {/* Text Column */}
              <div
                className={`relative z-[2] lg:col-span-5 rounded-[24px] p-7 md:p-10 flex flex-col justify-between gap-6 ${
                  svc.flip ? "lg:order-2" : ""
                } ${
                  svc.dark
                    ? "bg-[#141414] border border-white/[0.07]"
                    : "bg-white border border-black/[0.06]"
                }`}
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between text-[11px] tabular-nums tracking-[0.12em]">
                    <span className="text-[#fb2629]">{svc.num} /08</span>
                  </div>
                  <h2 className="text-[32px] md:text-[40px] font-light leading-[1.08] tracking-[-0.04em]">
                    {svc.title}
                  </h2>
                  <p
                    className={`text-[15px] font-light leading-[1.6] ${
                      svc.dark ? "text-[#f4f4f2]/68" : "text-[#0b0b0b]/68"
                    }`}
                  >
                    {svc.desc}
                  </p>
                </div>

                <div className="space-y-6">
                  <div className="flex flex-wrap gap-2">
                    {svc.chips.map((chip) => (
                      <span
                        key={chip}
                        className={`inline-flex items-center gap-1.5 rounded-[10px] px-2.5 py-1.5 text-[11px] font-medium border ${
                          svc.dark
                            ? "border-white/[0.12] bg-black/40 text-[#f4f4f2]/78"
                            : "border-black/[0.09] bg-[#f4f4f2] text-[#0b0b0b]/78"
                        }`}
                      >
                        <Sparkles size={11} className={svc.dark ? "text-[#f4f4f2]/45" : "text-[#0b0b0b]/45"} />
                        {chip}
                      </span>
                    ))}
                  </div>
                  <Link
                    href="/contact"
                    className={`group inline-flex items-center gap-2 rounded-full px-6 py-3 text-[13px] font-medium transition-transform hover:scale-[1.02] ${
                      svc.dark
                        ? "bg-[#f4f4f2] text-black hover:bg-white"
                        : "bg-[#0b0b0b] text-[#f4f4f2] hover:bg-black"
                    }`}
                  >
                    <RollText>Start a Project</RollText>
                    <ArrowRight size={14} />
                  </Link>
                </div>
              </div>

              {/* Media Column — 3D Prism special showcase on 07 AI & Automation */}
              <div className={`lg:col-span-7 ${svc.flip ? "lg:order-1" : ""}`}>
                {svc.prismCenterpiece ? (
                  <div className="relative h-full min-h-[340px] rounded-[24px] overflow-hidden bg-[#0a0a0a] border border-white/[0.1] flex items-center justify-center">
                    <svg viewBox="0 0 120 120" fill="currentColor" aria-hidden="true" className="w-36 h-36 text-[#f4f4f2] drop-shadow-[0_0_40px_rgba(255,255,255,0.2)]">
                      <path d="M50 0.73 L92.11 73.66 L7.89 73.66Z M6.14 24.03 L47.76 0 L6.14 55.27Z M66.81 8.41 L93.86 24.03 L93.86 72.09Z M8.38 75.97 L77.05 84.38 L50 100Z" transform="translate(10,10)" />
                    </svg>
                    <span className="hidden sm:inline-flex absolute top-6 left-6 rounded-full bg-black/80 border border-white/[0.15] text-[#f4f4f2]/85 px-3.5 py-1.5 text-[11px] backdrop-blur-md">
                      AI Experiences
                    </span>
                    <span className="hidden sm:inline-flex absolute top-8 right-6 rounded-full bg-black/80 border border-white/[0.15] text-[#f4f4f2]/85 px-3.5 py-1.5 text-[11px] backdrop-blur-md">
                      Workflow Automation
                    </span>
                    <span className="hidden sm:inline-flex absolute bottom-8 left-8 rounded-full bg-black/80 border border-white/[0.15] text-[#f4f4f2]/85 px-3.5 py-1.5 text-[11px] backdrop-blur-md">
                      Intelligent Dashboards
                    </span>
                    <span className="hidden sm:inline-flex absolute bottom-6 right-8 rounded-full bg-black/80 border border-white/[0.15] text-[#f4f4f2]/85 px-3.5 py-1.5 text-[11px] backdrop-blur-md">
                      API Integrations
                    </span>
                  </div>
                ) : (
                  <Link
                    href={svc.previewHref}
                    data-cursor="View Project"
                    className="group relative block h-full min-h-[320px] aspect-[16/10] w-full rounded-[24px] overflow-hidden bg-black border border-black/[0.08]"
                  >
                    <Image
                      src={svc.previewImg}
                      alt={`${svc.title} — ${svc.previewLabel}`}
                      fill
                      sizes="(max-width: 1024px) 100vw, 56vw"
                      loading="eager"
                      className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent flex items-end justify-between p-6">
                      <span className="text-[11px] font-medium tracking-[0.14em] uppercase text-[#f4f4f2]">
                        {svc.previewLabel}
                      </span>
                      <span className="w-9 h-9 rounded-full bg-white text-black flex items-center justify-center">
                        <ArrowUpRight size={15} />
                      </span>
                    </div>
                  </Link>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      {/* S3 — Dark Brand Kits Specimen (reference.mp4 Sheet 7) */}
      <section
        id="brand-kits"
        data-chapter="dark"
        data-tone="dark"
        className="relative bg-transparent text-[var(--ink)] py-24 md:py-36 transition-colors duration-500"
      >
        <div className="max-w-[1344px] mx-auto px-6 md:px-12 space-y-14">
          <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end border-b border-white/[0.1] pb-10">
            <div className="lg:col-span-6 space-y-4">
              <span className="pill-label">Brand Kits</span>
              <h2 className="text-[42px] sm:text-[60px] md:text-[72px] font-light leading-[1.0] tracking-[-0.048em]">
                What is a brand kit?
              </h2>
            </div>
            <p className="lg:col-span-6 text-[16px] font-light leading-[1.65] text-[#f4f4f2]/65">
              Everything your brand needs to look like itself, everywhere. A
              brand kit holds your logo in every format and colour, your colours
              with their exact codes, your typefaces, and a guide that shows how
              to use them.
            </p>
          </Reveal>

          {/* WHAT'S INSIDE 3x2 grid (6 cards) matching Stitch what_we_create screen.png */}
          <div className="space-y-4">
            <span className="text-[10px] tracking-[0.18em] uppercase text-[#f4f4f2]/45 block">
              What&apos;s Inside
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 border-b border-white/[0.08] pb-10">
              {[
                {
                  icon: "◈",
                  title: "Logo suite",
                  body: "Every version of your logo, in colour, black and white, as SVG, PDF and PNG files.",
                },
                {
                  icon: "◐",
                  title: "Colour palette",
                  body: "Your colours with exact HEX, RGB, CMYK and Pantone values, for screen and print.",
                },
                {
                  icon: "T",
                  title: "Typography",
                  body: "The typefaces that sound like your brand, and how to size and pair them.",
                },
                {
                  icon: "▤",
                  title: "Brand guidelines",
                  body: "A brand book that shows how to use it all, and what to avoid.",
                },
                {
                  icon: "⬡",
                  title: "Applications",
                  body: "Your brand on social posts, stationery, signs and merchandise.",
                },
                {
                  icon: "▶",
                  title: "Motion",
                  body: "A logo animation for videos, reels and your website.",
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="rounded-[20px] border border-white/[0.08] bg-[#0b0b0b] p-6 space-y-3"
                >
                  <span className="inline-flex w-8 h-8 rounded-lg border border-white/[0.12] bg-white/[0.04] items-center justify-center text-[13px] text-[#f4f4f2]/80">
                    {item.icon}
                  </span>
                  <h3 className="text-[18px] font-light tracking-[-0.02em] text-[#f4f4f2]">
                    {item.title}
                  </h3>
                  <p className="text-[13px] font-light leading-[1.6] text-[#f4f4f2]/55">
                    {item.body}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Brand kits we've made heading matching Stitch #3 */}
          <div className="space-y-5">
            <h3 className="text-[28px] md:text-[36px] font-light tracking-[-0.035em] text-[#f4f4f2]">
              Brand kits we&apos;ve made
            </h3>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            <div className="relative rounded-[28px] border border-white/[0.1] bg-[#0b0b0b] p-7 md:p-8 space-y-6">
              <CornerDots />
              <div className="flex items-center justify-between border-b border-white/[0.08] pb-4">
                <div>
                  <span className="text-[10px] uppercase tracking-[0.16em] text-[#fb2629]">
                    Kit 01
                  </span>
                  <h3 className="text-[24px] font-light tracking-[-0.03em]">
                    NEXORA DIGITAL
                  </h3>
                </div>
                <span className="text-[11px] text-[#f4f4f2]/45 uppercase tracking-[0.1em]">
                  Studio Identity
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 items-center">
                <div className="sm:col-span-2 relative h-28 rounded-[18px] overflow-hidden border border-white/15 bg-[#060606]">
                  <Image
                    src="/brand/nexora-logo.svg"
                    alt="NEXORA DIGITAL full logo lockup"
                    fill
                    sizes="360px"
                    loading="eager"
                    unoptimized
                    className="object-contain p-3"
                  />
                </div>
                <div className="relative h-28 rounded-[18px] overflow-hidden border border-white/15 bg-[#060606]">
                  <Image
                    src="/brand/nexora-mark.svg"
                    alt="NEXORA DIGITAL geometric logo mark"
                    fill
                    sizes="140px"
                    loading="eager"
                    unoptimized
                    className="object-contain p-3"
                  />
                </div>
              </div>

              <div className="grid grid-cols-5 gap-1.5">
                {brandPalette.map((c) => (
                  <div key={c.hex} className="space-y-1">
                    <div
                      className="h-11 rounded-lg border border-white/20"
                      style={{ backgroundColor: c.hex }}
                    />
                    <span className="block font-mono text-[8.5px] text-[#f4f4f2]/50">
                      {c.hex.replace("#", "")}
                    </span>
                  </div>
                ))}
              </div>

              <div className="flex items-end justify-between pt-2 border-t border-white/[0.08]">
                <span className="text-[36px] font-light leading-none tracking-[-0.05em]">
                  Aa Bb
                </span>
                <span className="text-[11px] text-[#f4f4f2]/55">
                  Inter Tight · JetBrains Mono
                </span>
              </div>
            </div>

            <div className="relative rounded-[28px] border border-white/[0.1] bg-[#0b0b0b] p-7 md:p-8 space-y-6">
              <CornerDots />
              <div className="flex items-center justify-between border-b border-white/[0.08] pb-4">
                <div>
                  <span className="text-[10px] uppercase tracking-[0.16em] text-[#f75817]">
                    Kit 02
                  </span>
                  <h3 className="text-[24px] font-light tracking-[-0.03em]">
                    MECELFAB · Client Kit
                  </h3>
                </div>
                <span className="text-[11px] text-[#f4f4f2]/45 uppercase tracking-[0.1em]">
                  Industrial System
                </span>
              </div>

              <div className="relative h-28 rounded-[18px] overflow-hidden border border-white/15 bg-black">
                <Image
                  src="/projects/sterling-industrial.png"
                  alt="MECELFAB corporate brand showcase"
                  fill
                  sizes="480px"
                  loading="eager"
                  className="object-cover object-top"
                />
              </div>

              <div className="grid grid-cols-5 gap-1.5">
                {["#0E0F12", "#1B222C", "#E8EDF3", "#F75817", "#6B7280"].map((hex) => (
                  <div key={hex} className="space-y-1">
                    <div
                      className="h-11 rounded-lg border border-white/20"
                      style={{ backgroundColor: hex }}
                    />
                    <span className="block font-mono text-[8.5px] text-[#f4f4f2]/50">
                      {hex.replace("#", "")}
                    </span>
                  </div>
                ))}
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-white/[0.08] text-[12px] text-[#f4f4f2]/65">
                <span>Logo suite · Guidelines · Web tokens</span>
                <Link
                  href="/projects/mecelfab"
                  className="inline-flex items-center gap-1 text-[#f4f4f2] hover:opacity-75"
                >
                  Case Study <ArrowUpRight size={12} />
                </Link>
              </div>
            </div>
            </div>
          </div>
        </div>
      </section>

      {/* S4 — Dark Horizontal Closing CTA Card matching Stitch what_we_create screen.png */}
      <section
        id="create-cta"
        data-chapter="dark"
        data-tone="dark"
        className="relative bg-black text-[#f4f4f2] py-16 md:py-24 px-6"
      >
        <div className="max-w-4xl mx-auto ts-dark-card p-8 md:p-12 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-6 space-y-4">
            <div className="w-11 h-11 rounded-2xl bg-white/[0.06] border border-white/[0.14] flex items-center justify-center text-[#f4f4f2]">
              <BrandMark className="w-5 h-5" />
            </div>
            <h2 className="text-[34px] sm:text-[42px] font-light leading-[1.04] tracking-[-0.045em] text-[#f4f4f2]">
              Not sure what you need?
            </h2>
          </div>
          <div className="md:col-span-6 space-y-5">
            <p className="text-[15px] font-light leading-[1.6] text-[#f4f4f2]/65">
              That&apos;s completely fine. Tell us what you&apos;re trying to
              achieve. We&apos;ll help you figure out what needs to be built.
            </p>
            <Link
              href="/contact"
              className="group inline-flex items-center gap-2 rounded-full bg-[#f4f4f2] text-[#0b0b0b] px-7 py-3.5 text-[13.5px] font-medium hover:bg-white transition-transform hover:scale-[1.02]"
            >
              <RollText>Let&apos;s Talk</RollText>
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Reveal, RollText, STUDIO_EASE } from "@/components/motion/MotionPrimitives";

interface ServiceItem {
  id: string;
  title: string;
  desc: string;
  chips: string[];
  moreCount?: number;
  previewImg: string;
  secondImg?: string;
  previewLabel: string;
  previewHref: string;
  accentBg: string;
}

const primaryRows: ServiceItem[] = [
  {
    id: "website-design",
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
    previewImg: "/projects/ledgeros.png",
    previewLabel: "LedgerOS",
    previewHref: "/projects/ledgeros",
    accentBg: "bg-[#e7d6cc]",
  },
  {
    id: "website-development",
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
    previewImg: "/projects/sterling-industrial.png",
    previewLabel: "MECELFAB",
    previewHref: "/projects/mecelfab",
    accentBg: "bg-[#e3e3e3]",
  },
];

const trioRowOne: ServiceItem[] = [
  {
    id: "e-commerce",
    title: "E-commerce",
    desc: "Make buying feel simple. From discovering a product to completing a purchase, we design every step of the experience.",
    chips: ["Product Pages", "Shopping Experiences", "Cart & Checkout"],
    moreCount: 4,
    previewImg: "/projects/yazh.png",
    secondImg: "/projects/voyage.png",
    previewLabel: "Yazh Creations",
    previewHref: "/projects/yazh-creations",
    accentBg: "bg-[#f3f3f1]",
  },
  {
    id: "interactive-3d",
    title: "Interactive & 3D",
    desc: "Don’t just show people. Let them experience it. We create digital experiences using motion, interaction and 3D.",
    chips: ["Scroll animations", "Interactive storytelling", "Product interactions"],
    moreCount: 3,
    previewImg: "/projects/youthfest.png",
    secondImg: "/projects/snap-booth.png",
    previewLabel: "YouthFest 2026",
    previewHref: "/projects/youthfest-2026",
    accentBg: "bg-[#f3f3f1]",
  },
  {
    id: "brand-kits-identity",
    title: "Brand Kits & Identity",
    desc: "Your brand should feel consistent everywhere. We design your logo and build the brand kit around it: every logo file, your colours, your typefaces and the guidelines.",
    chips: ["Logo Design", "Brand Kits", "Brand Guidelines"],
    moreCount: 4,
    previewImg: "/projects/nritya-laya.png",
    secondImg: "/projects/cit-portal.png",
    previewLabel: "Nritya Laya · Identity",
    previewHref: "/projects/nritya-laya",
    accentBg: "bg-[#f3f3f1]",
  },
];

const trioRowTwo: ServiceItem[] = [
  {
    id: "apps-saas",
    title: "Apps & SaaS",
    desc: "Apps people actually want to use. We design and build web and mobile apps, from the first user flow to the working product: SaaS platforms and dashboards.",
    chips: ["Mobile Apps", "Web Apps", "SaaS Platforms"],
    moreCount: 4,
    previewImg: "/projects/andzee.png",
    secondImg: "/projects/aegisos.png",
    previewLabel: "ANDZEE · QuizArena",
    previewHref: "/projects/andzee-quiz-arena",
    accentBg: "bg-[#f3f3f1]",
  },
  {
    id: "ai-automation",
    title: "AI & Automation",
    desc: "Make your business work smarter.",
    chips: ["AI Experiences", "Workflow Automation", "AI Interfaces"],
    moreCount: 3,
    previewImg: "/projects/cybershield.png",
    secondImg: "/projects/resqverse.png",
    previewLabel: "CyberShield AI",
    previewHref: "/projects/cybershield-ai",
    accentBg: "bg-[#f3f3f1]",
  },
  {
    id: "digital-strategy",
    title: "Digital Strategy",
    desc: "Before we build, we think.",
    chips: ["Digital Positioning", "Website Strategy", "User Research"],
    moreCount: 3,
    previewImg: "/projects/atmosyn.png",
    secondImg: "/projects/tamilnadu-smartcare.png",
    previewLabel: "Atmosyn",
    previewHref: "/projects/atmosyn",
    accentBg: "bg-[#f3f3f1]",
  },
];

export const Services = () => {
  return (
    <section
      id="services"
      data-chapter="light"
      data-tone="light"
      className="relative bg-white text-[#0b0b0b] py-24 md:py-36 transition-colors"
    >
      <div className="max-w-[1344px] mx-auto px-6 md:px-12 space-y-6">
        {/* Centered Header block matching reference.mp4 Sheet 2 */}
        <Reveal className="max-w-2xl mx-auto text-center mb-16 md:mb-20 space-y-5 flex flex-col items-center">
          <span className="pill-label">What We Create</span>
          <h2 className="text-[40px] sm:text-[52px] md:text-[62px] font-light leading-[1.04] tracking-[-0.045em] text-[#0b0b0b]">
            Digital experiences built around your business.
          </h2>
          <p className="text-[15px] md:text-[17px] font-light leading-[1.55] text-[#0b0b0b]/62 max-w-md">
            We don&apos;t believe in fixed packages.
            <br />
            Every business has different goals, audiences and challenges.
            <br />
            So we build what makes sense for you.
          </p>
        </Reveal>

        {/* Rows 1 & 2 — Wide Horizontal Bento Cards (Text left / Framed Preview right) */}
        <div className="flex flex-col gap-5">
          {primaryRows.map((svc, idx) => (
            <motion.article
              key={svc.id}
              id={svc.id}
              initial={{ opacity: 0.4, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.45, delay: idx * 0.04, ease: STUDIO_EASE }}
              className="group rounded-[32px] border border-black/[0.08] bg-[#f7f7f5] p-3 md:p-4 grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch"
            >
              <div className="lg:col-span-5 rounded-[24px] bg-white border border-black/[0.06] p-7 md:p-10 flex flex-col justify-between gap-6">
                <div className="space-y-3">
                  <h3 className="text-[28px] md:text-[34px] font-light leading-[1.12] tracking-[-0.04em] text-[#0b0b0b]">
                    {svc.title}
                  </h3>
                  <p className="text-[14px] md:text-[15px] font-light leading-[1.6] text-[#0b0b0b]/65">
                    {svc.desc}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  {svc.chips.map((chip) => (
                    <span
                      key={chip}
                      className="rounded-full border border-black/[0.08] bg-[#f4f4f2] px-3 py-1.5 text-[11px] text-[#0b0b0b]/78"
                    >
                      {chip}
                    </span>
                  ))}
                </div>
              </div>

              <div className={`lg:col-span-7 rounded-[24px] ${svc.accentBg} p-4 sm:p-6 md:p-8 flex items-center justify-center`}>
                <Link
                  href={svc.previewHref}
                  data-cursor="View Project"
                  className="svc-card-shadow group/card relative block w-full aspect-[16/10] rounded-[20px] overflow-hidden bg-black"
                >
                  <Image
                    src={svc.previewImg}
                    alt={`${svc.title} — ${svc.previewLabel}`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 52vw"
                    loading="eager"
                    className="object-cover object-top transition-transform duration-700 ease-out group-hover/card:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/68 via-transparent to-transparent flex items-end justify-between p-5">
                    <span className="text-[11px] font-medium tracking-[0.12em] uppercase text-[#f4f4f2]">
                      {svc.previewLabel}
                    </span>
                    <span className="w-8 h-8 rounded-full bg-white text-black flex items-center justify-center transition-transform group-hover/card:translate-x-0.5 group-hover/card:-translate-y-0.5">
                      <ArrowUpRight size={14} />
                    </span>
                  </div>
                </Link>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Rows 3 & 4 — Exact 3-Column Bento Grids matching reference.mp4 Sheet 2 */}
        {[trioRowOne, trioRowTwo].map((row, rIdx) => (
          <div key={rIdx} className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {row.map((svc, cIdx) => (
              <motion.article
                key={svc.id}
                id={svc.id}
                initial={{ opacity: 0.4, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{
                  duration: 0.42,
                  delay: Math.min(cIdx * 0.05, 0.14),
                  ease: STUDIO_EASE,
                }}
                className="group rounded-[32px] border border-black/[0.08] bg-[#f7f7f5] p-6 md:p-7 flex flex-col justify-between gap-7 overflow-hidden hover:border-black/[0.16] transition-colors"
              >
                <div className="space-y-4">
                  <h3 className="text-[26px] md:text-[30px] font-light leading-[1.12] tracking-[-0.04em] text-[#0b0b0b]">
                    {svc.title}
                  </h3>
                  <p className="text-[13.5px] font-light leading-[1.6] text-[#0b0b0b]/65">
                    {svc.desc}
                  </p>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {svc.chips.map((chip) => (
                      <span
                        key={chip}
                        className="rounded-full border border-black/[0.08] bg-white px-2.5 py-1 text-[11px] text-[#0b0b0b]/78"
                      >
                        {chip}
                      </span>
                    ))}
                    {svc.moreCount && (
                      <Link
                        href={`/services#${svc.id}`}
                        className="rounded-full bg-[#1c1c1c] hover:bg-black px-2.5 py-1 text-[11px] font-medium text-[#f4f4f2] transition-colors"
                      >
                        +{svc.moreCount}
                      </Link>
                    )}
                  </div>
                </div>

                {/* Tilted fanned dual mini-card previews matching reference.mp4 */}
                <Link
                  href={svc.previewHref}
                  data-cursor="The Work"
                  className="relative block h-[175px] w-full mt-2"
                >
                  {svc.secondImg && (
                    <div className="absolute right-0 top-2 w-[58%] h-[132px] rounded-[16px] overflow-hidden border border-black/[0.08] bg-white shadow-md rotate-[7deg] transition-transform duration-500 ease-out group-hover:rotate-[11deg] group-hover:translate-x-1">
                      <Image
                        src={svc.secondImg}
                        alt=""
                        fill
                        sizes="220px"
                        loading="eager"
                        className="object-cover object-top"
                      />
                    </div>
                  )}
                  <div className="absolute left-0 bottom-0 w-[68%] h-[146px] rounded-[18px] overflow-hidden border border-black/[0.1] bg-black shadow-[0_18px_36px_-14px_rgba(0,0,0,0.38)] -rotate-[4deg] transition-transform duration-500 ease-out group-hover:-rotate-[7deg] group-hover:-translate-y-1">
                    <Image
                      src={svc.previewImg}
                      alt={`${svc.title} — ${svc.previewLabel}`}
                      fill
                      sizes="260px"
                      loading="eager"
                      className="object-cover object-top"
                    />
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent px-3 py-2 flex items-center justify-between">
                      <span className="text-[9px] uppercase tracking-[0.12em] text-[#f4f4f2] truncate">
                        {svc.previewLabel}
                      </span>
                      <ArrowUpRight size={11} className="text-[#f4f4f2] shrink-0" />
                    </div>
                  </div>
                </Link>
              </motion.article>
            ))}
          </div>
        ))}

        {/* Centered black CTA button */}
        <div className="pt-12 flex justify-center">
          <Link
            href="/services"
            className="group inline-flex items-center gap-2 rounded-full bg-[#0b0b0b] text-[#f4f4f2] px-8 py-4 text-[14px] font-medium tracking-[-0.01em] hover:bg-black transition-transform duration-200 hover:scale-[1.02] active:scale-[0.98]"
          >
            <RollText>See all services</RollText>
            <ArrowRight
              size={14}
              className="transition-transform group-hover:translate-x-1"
            />
          </Link>
        </div>
      </div>
    </section>
  );
};

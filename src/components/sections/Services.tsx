"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Reveal, RollText, STUDIO_EASE } from "@/components/motion/MotionPrimitives";

interface ServiceItem {
  id: string;
  num: string;
  title: string;
  desc: string;
  chips: string[];
  moreCount?: number;
  previewImg: string;
  backImg?: string;
  previewLabel: string;
  previewHref: string;
  cursorLabel: string;
}

const serviceList: ServiceItem[] = [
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
    previewImg: "/projects/ledgeros.png",
    previewLabel: "LedgerOS",
    previewHref: "/projects/ledgeros",
    cursorLabel: "The Work",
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
    previewImg: "/projects/sterling-industrial.png",
    previewLabel: "MECELFAB",
    previewHref: "/projects/mecelfab",
    cursorLabel: "The Work",
  },
  {
    id: "e-commerce",
    num: "03",
    title: "E-commerce",
    desc: "Make buying feel simple. From discovering a product to completing a purchase, we design every step of the experience.",
    chips: ["Product Pages", "Shopping Experiences", "Cart & Checkout"],
    moreCount: 4,
    previewImg: "/projects/yazh.png",
    backImg: "/projects/voyage.png",
    previewLabel: "Yazh Creations",
    previewHref: "/projects/yazh-creations",
    cursorLabel: "View Project",
  },
  {
    id: "interactive-3d",
    num: "04",
    title: "Interactive & 3D",
    desc: "Don’t just show people. Let them experience it. We create digital experiences using motion, interaction and 3D.",
    chips: ["Scroll animations", "Interactive storytelling", "Product interactions"],
    moreCount: 3,
    previewImg: "/projects/youthfest.png",
    previewLabel: "YouthFest 2026",
    previewHref: "/projects/youthfest-2026",
    cursorLabel: "The Work",
  },
  {
    id: "brand-kits-identity",
    num: "05",
    title: "Brand Kits & Identity",
    desc: "Your brand should feel consistent everywhere. We design your logo and build the brand kit around it: every logo file, your colours, your typefaces and the guidelines that keep them consistent.",
    chips: ["Logo Design", "Brand Kits", "Brand Guidelines"],
    moreCount: 4,
    previewImg: "/projects/nritya-laya.png",
    previewLabel: "Nritya Laya · Identity",
    previewHref: "/projects/nritya-laya",
    cursorLabel: "View",
  },
  {
    id: "apps-saas",
    num: "06",
    title: "Apps & SaaS",
    desc: "Apps people actually want to use. We design and build web and mobile apps, from the first user flow to the working product: SaaS platforms, dashboards and the tools behind them.",
    chips: ["Mobile Apps", "Web Apps", "SaaS Platforms"],
    moreCount: 4,
    previewImg: "/projects/andzee.png",
    backImg: "/projects/aegisos.png",
    previewLabel: "ANDZEE · QuizArena",
    previewHref: "/projects/andzee-quiz-arena",
    cursorLabel: "View Project",
  },
  {
    id: "ai-automation",
    num: "07",
    title: "AI & Automation",
    desc: "Make your business work smarter.",
    chips: ["AI Experiences", "Workflow Automation", "AI Interfaces"],
    moreCount: 3,
    previewImg: "/projects/cybershield.png",
    previewLabel: "CyberShield AI",
    previewHref: "/projects/cybershield-ai",
    cursorLabel: "View Project",
  },
  {
    id: "digital-strategy",
    num: "08",
    title: "Digital Strategy",
    desc: "Before we build, we think.",
    chips: ["Digital Positioning", "Website Strategy", "User Research"],
    moreCount: 3,
    previewImg: "/projects/atmosyn.png",
    previewLabel: "Atmosyn",
    previewHref: "/projects/atmosyn",
    cursorLabel: "The Work",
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
      <div className="max-w-[1344px] mx-auto px-6 md:px-12">
        {/* Header block on crisp white canvas */}
        <Reveal className="max-w-3xl mb-16 md:mb-24 space-y-6">
          <span className="pill-label">What We Create</span>
          <h2 className="text-[40px] sm:text-[52px] md:text-[62px] font-light leading-[1.06] tracking-[-0.04em] text-[#0b0b0b]">
            Digital experiences built around your business.
          </h2>
          <p className="text-[17px] md:text-[19px] font-light leading-[1.55] text-[#0b0b0b]/68 max-w-xl">
            We don&apos;t believe in fixed packages.
            <br />
            Every business has different goals, audiences and challenges.
            <br />
            So we build what makes sense for you.
          </p>
        </Reveal>

        {/* Service Rows with Layered Folder Icon & Double-Stacked Media Cards */}
        <div className="flex flex-col border-t border-black/[0.1]">
          {serviceList.map((svc, idx) => (
            <motion.article
              key={svc.id}
              id={svc.id}
              initial={{ opacity: 0.35, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{
                duration: 0.45,
                delay: Math.min(idx * 0.03, 0.12),
                ease: STUDIO_EASE,
              }}
              className="group border-b border-black/[0.1] py-10 md:py-14 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
            >
              {/* Left Info + Animated Layered Folder Icon + Chips */}
              <div className="lg:col-span-7 flex flex-col gap-5">
                <div className="flex items-start gap-5">
                  {/* Layered folder card matching teseract.in .svc-folder */}
                  <div className="svc-folder">
                    <div className="absolute inset-0 rounded-[10px] bg-[#e6e6e6] border border-black/[0.08]" />
                    <span className="absolute -top-1.5 left-1.5 w-5 h-2.5 rounded-t-[5px] bg-[#e6e6e6] border-t border-x border-black/[0.08]" />
                    <span className="svc-folder-paper-a absolute inset-x-2 top-1.5 bottom-3 rounded-[4px] bg-white border border-black/[0.1] shadow-xs" />
                    <span className="svc-folder-paper-b absolute inset-x-2.5 top-2 bottom-2.5 rounded-[4px] bg-[#fafafa] border border-black/[0.08]" />
                    <div className="absolute inset-x-0 bottom-0 h-[31px] rounded-[9px] bg-[#f2f2f2] border border-black/[0.12] flex items-center justify-center shadow-[0_2px_8px_rgba(0,0,0,0.06)]">
                      <span className="text-[11px] font-medium tabular-nums tracking-[0.06em] text-[#0b0b0b]/75">
                        {svc.num}
                      </span>
                    </div>
                  </div>

                  <div className="space-y-2.5">
                    <h3 className="text-[28px] md:text-[34px] font-light leading-[1.15] tracking-[-0.04em] text-[#0b0b0b]">
                      {svc.title}
                    </h3>
                    <p className="text-[15px] md:text-[16px] font-light leading-[1.6] text-[#0b0b0b]/68 max-w-xl">
                      {svc.desc}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 pl-0 sm:pl-[68px]">
                  {svc.chips.map((chip) => (
                    <span
                      key={chip}
                      className="rounded-[10px] border border-black/[0.09] bg-[#f2f2f2] px-3 py-1.5 text-[12px] font-normal text-[#0b0b0b]/80"
                    >
                      {chip}
                    </span>
                  ))}
                  {svc.moreCount && (
                    <Link
                      href={`/services#${svc.id}`}
                      className="rounded-[10px] bg-[#1c1c1c] hover:bg-black px-3 py-1.5 text-[12px] font-medium text-[#f4f4f2] transition-colors"
                    >
                      +{svc.moreCount}
                    </Link>
                  )}
                </div>
              </div>

              {/* Right Fanned Double-Card Media Stack (40px radius + exact light shadow) */}
              <div className="lg:col-span-5 relative pt-2">
                {svc.backImg && (
                  <div
                    aria-hidden="true"
                    className="hidden sm:block absolute -top-2 right-3 left-5 bottom-4 rounded-[36px] overflow-hidden opacity-85 border border-black/[0.08] rotate-[-3.5deg] transition-transform duration-500 ease-out group-hover:rotate-[-6deg] group-hover:-translate-y-2 bg-[#ebebeb]"
                  >
                    <Image
                      src={svc.backImg}
                      alt=""
                      fill
                      sizes="360px"
                      loading="eager"
                      className="object-cover object-top"
                    />
                  </div>
                )}

                <Link
                  href={svc.previewHref}
                  data-cursor={svc.cursorLabel}
                  className="svc-card-shadow group/card relative block w-full aspect-[16/10] rounded-[32px] md:rounded-[40px] overflow-hidden bg-[#f2f2f2]"
                >
                  <Image
                    src={svc.previewImg}
                    alt={`${svc.title} — ${svc.previewLabel}`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    loading="eager"
                    className="object-cover object-top transition-transform duration-700 ease-out group-hover/card:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/72 via-transparent to-transparent flex items-end justify-between p-6">
                    <span className="text-[12px] font-medium tracking-[0.12em] uppercase text-[#f4f4f2]">
                      {svc.previewLabel}
                    </span>
                    <span className="w-9 h-9 rounded-full bg-white/90 text-black flex items-center justify-center transition-transform duration-300 group-hover/card:translate-x-0.5 group-hover/card:-translate-y-0.5">
                      <ArrowUpRight size={15} />
                    </span>
                  </div>
                </Link>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Bottom CTA — Black pill on light canvas */}
        <div className="mt-16 flex justify-center">
          <Link
            href="/services"
            className="group inline-flex items-center gap-2 rounded-[16px] bg-[#0b0b0b] text-[#f4f4f2] px-8 py-4 text-[15px] font-medium tracking-[-0.01em] hover:bg-black transition-transform duration-200 hover:scale-[1.02] active:scale-[0.98]"
          >
            <RollText>See all services</RollText>
          </Link>
        </div>
      </div>
    </section>
  );
};

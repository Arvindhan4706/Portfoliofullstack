"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Bot,
  Compass,
  Cpu,
  CreditCard,
  Globe,
  Layers,
  Layout,
  Palette,
  PenTool,
  ShoppingBag,
  Smartphone,
  Sparkles,
  Workflow,
  Code2,
  GitBranch,
  type LucideIcon,
} from "lucide-react";
import {
  CornerDots,
  Reveal,
  RollText,
  STUDIO_EASE,
} from "@/components/motion/MotionPrimitives";

interface ChipDef {
  label: string;
  Icon: LucideIcon;
}

interface ServiceItem {
  id: string;
  num: string;
  title: string;
  desc: string;
  chips: ChipDef[];
  moreCount?: number;
  previewImg: string;
  secondImg?: string;
  previewLabel: string;
  previewHref: string;
  accentBg: string;
  prismCard?: boolean;
}

const primaryRows: ServiceItem[] = [
  {
    id: "website-design",
    num: "01",
    title: "Website Design",
    desc: "Make a great first impression. We design websites that look beautiful, feel intuitive and communicate your business clearly.",
    chips: [
      { label: "UX Strategy", Icon: Compass },
      { label: "User Journeys", Icon: GitBranch },
      { label: "Wireframes", Icon: Layout },
      { label: "UI Design", Icon: PenTool },
      { label: "Responsive Design", Icon: Smartphone },
      { label: "Prototyping", Icon: Sparkles },
      { label: "Design Systems", Icon: Layers },
      { label: "Interaction Design", Icon: Workflow },
    ],
    previewImg: "/projects/ledgeros.png",
    previewLabel: "LedgerOS",
    previewHref: "/projects/ledgeros",
    accentBg: "bg-[#e7d6cc]",
  },
  {
    id: "website-development",
    num: "02",
    title: "Website Development",
    desc: "From design to reality. We turn the design into a real, responsive and functional website.",
    chips: [
      { label: "Business Websites", Icon: Globe },
      { label: "Corporate Websites", Icon: Layers },
      { label: "Landing Pages", Icon: Layout },
      { label: "CMS Websites", Icon: Code2 },
      { label: "Interactive Websites", Icon: Sparkles },
      { label: "Web Applications", Icon: Cpu },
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
    num: "03",
    title: "E-commerce",
    desc: "Make buying feel simple. From discovering a product to completing a purchase, we design every step of the experience.",
    chips: [
      { label: "Product Pages", Icon: ShoppingBag },
      { label: "Shopping Experiences", Icon: Sparkles },
      { label: "Cart & Checkout", Icon: CreditCard },
    ],
    moreCount: 4,
    previewImg: "/projects/yazh.png",
    secondImg: "/projects/voyage.png",
    previewLabel: "Yazh Creations",
    previewHref: "/projects/yazh-creations",
    accentBg: "bg-[#f3f3f1]",
  },
  {
    id: "interactive-3d",
    num: "04",
    title: "Interactive & 3D",
    desc: "Don’t just show people. Let them experience it. We create digital experiences using motion, interaction and 3D.",
    chips: [
      { label: "Scroll animations", Icon: Workflow },
      { label: "Interactive storytelling", Icon: Sparkles },
      { label: "Product interactions", Icon: Layers },
    ],
    moreCount: 3,
    previewImg: "/projects/youthfest.png",
    secondImg: "/projects/snap-booth.png",
    previewLabel: "YouthFest 2026",
    previewHref: "/projects/youthfest-2026",
    accentBg: "bg-[#f3f3f1]",
  },
  {
    id: "brand-kits-identity",
    num: "05",
    title: "Brand Kits & Identity",
    desc: "Your brand should feel consistent everywhere. We design your logo and build the brand kit around it: every logo file, your colours, your typefaces and the guidelines.",
    chips: [
      { label: "Logo Design", Icon: PenTool },
      { label: "Brand Kits", Icon: Palette },
      { label: "Brand Guidelines", Icon: Layers },
    ],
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
    num: "06",
    title: "Apps & SaaS",
    desc: "Apps people actually want to use. We design and build web and mobile apps, from the first user flow to the working product: SaaS platforms and dashboards.",
    chips: [
      { label: "Mobile Apps", Icon: Smartphone },
      { label: "Web Apps", Icon: Globe },
      { label: "SaaS Platforms", Icon: Cpu },
    ],
    moreCount: 4,
    previewImg: "/projects/andzee.png",
    secondImg: "/projects/aegisos.png",
    previewLabel: "ANDZEE · QuizArena",
    previewHref: "/projects/andzee-quiz-arena",
    accentBg: "bg-[#f3f3f1]",
  },
  {
    id: "ai-automation",
    num: "07",
    title: "AI & Automation",
    desc: "Make your business work smarter.",
    chips: [
      { label: "AI Experiences", Icon: Bot },
      { label: "Workflow Automation", Icon: Workflow },
      { label: "AI Interfaces", Icon: Sparkles },
    ],
    moreCount: 3,
    previewImg: "/teseract/services_3d_prism.jpg",
    previewLabel: "CyberShield AI",
    previewHref: "/projects/cybershield-ai",
    accentBg: "bg-[#eaeae8]",
    prismCard: true,
  },
  {
    id: "digital-strategy",
    num: "08",
    title: "Digital Strategy",
    desc: "Before we build, we think.",
    chips: [
      { label: "Digital Positioning", Icon: Compass },
      { label: "Website Strategy", Icon: BarChart3 },
      { label: "User Research", Icon: Layers },
    ],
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
      data-chapter="dark"
      data-tone="dark"
      className="relative bg-black text-[#f4f4f2] py-24 md:py-36"
    >
      <div className="max-w-[1344px] mx-auto px-6 md:px-12 space-y-6">
        {/* Centered Header block matching Stitch home_2.png */}
        <Reveal className="max-w-2xl mx-auto text-center mb-16 md:mb-20 space-y-5 flex flex-col items-center">
          <span className="pill-label">What We Create</span>
          <h2 className="text-[40px] sm:text-[52px] md:text-[62px] font-light leading-[1.04] tracking-[-0.045em] text-[#f4f4f2]">
            Digital experiences built{" "}
            <em className="italic font-light text-[#f4f4f2]">
              around your business.
            </em>
          </h2>
          <p className="text-[15px] md:text-[17px] font-light leading-[1.55] text-[#f4f4f2]/62 max-w-md">
            We don&apos;t believe in fixed packages.
            <br />
            Every business has different goals, audiences and challenges.
            <br />
            So we build what makes sense for you.
          </p>
        </Reveal>

        {/* Rows 1 & 2 — Wide Dark Horizontal Bento Cards matching Stitch home_2.png */}
        <div className="flex flex-col gap-5">
          {primaryRows.map((svc, idx) => (
            <motion.article
              key={svc.id}
              id={svc.id}
              initial={{ opacity: 0.45, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.45, delay: idx * 0.04, ease: STUDIO_EASE }}
              className="group relative ts-dark-frame p-3 md:p-4 grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch text-[#f4f4f2]"
            >
              <CornerDots />
              <div className="relative z-[2] lg:col-span-5 ts-dark-card p-7 md:p-10 flex flex-col justify-between gap-6">
                <div className="space-y-4">
                  {/* Layered silver folder paper-fan icon matching Stitch home_2.png */}
                  <div className="svc-folder">
                    <div className="absolute inset-0 rounded-[10px] bg-white/[0.12] border border-white/[0.14]" />
                    <span className="absolute -top-1.5 left-1.5 w-5 h-2.5 rounded-t-[5px] bg-white/[0.14] border-t border-x border-white/[0.14]" />
                    <span className="svc-folder-paper-a absolute inset-x-2 top-1.5 bottom-3 rounded-[4px] bg-[#f4f4f2]/90 border border-black/20 shadow-xs" />
                    <span className="svc-folder-paper-b absolute inset-x-2.5 top-2 bottom-2.5 rounded-[4px] bg-white border border-black/10" />
                    <div className="absolute inset-x-0 bottom-0 h-[31px] rounded-[9px] bg-[#2a2a2c] border border-white/[0.18] flex items-center justify-center shadow-[0_2px_10px_rgba(0,0,0,0.5)]">
                      <span className="text-[11px] font-medium tabular-nums tracking-[0.06em] text-[#f4f4f2]/85">
                        {svc.num}
                      </span>
                    </div>
                  </div>
                  <h3 className="text-[28px] md:text-[34px] font-light leading-[1.12] tracking-[-0.04em] text-[#f4f4f2]">
                    {svc.title}
                  </h3>
                  <p className="text-[14px] md:text-[15px] font-light leading-[1.6] text-[#f4f4f2]/62">
                    {svc.desc}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  {svc.chips.map(({ label, Icon }) => (
                    <span
                      key={label}
                      className="inline-flex items-center gap-1.5 rounded-[10px] border border-white/[0.12] bg-white/[0.04] px-2.5 py-1.5 text-[11.5px] font-normal tracking-[-0.01em] text-[#f4f4f2]/78"
                    >
                      <Icon size={13} strokeWidth={1.6} className="text-[#f4f4f2]/55 shrink-0" />
                      {label}
                    </span>
                  ))}
                </div>
              </div>

              <div className={`relative z-[2] lg:col-span-7 rounded-[24px] ${svc.accentBg} p-4 sm:p-6 md:p-8 flex items-center justify-center`}>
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
                className="group relative ts-dark-card text-[#f4f4f2] p-6 md:p-7 flex flex-col justify-between gap-7 overflow-hidden transition-transform duration-300"
              >
                <CornerDots />
                <div className="relative z-[2] space-y-4">
                  <h3 className="text-[26px] md:text-[30px] font-light leading-[1.12] tracking-[-0.04em] text-[#f4f4f2]">
                    {svc.title}
                  </h3>
                  <p className="text-[13.5px] font-light leading-[1.6] text-[#f4f4f2]/62">
                    {svc.desc}
                  </p>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {svc.chips.map(({ label, Icon }) => (
                      <span
                        key={label}
                        className="inline-flex items-center gap-1 rounded-[9px] border border-white/[0.12] bg-white/[0.04] px-2.5 py-1 text-[11px] font-normal tracking-[-0.01em] text-[#f4f4f2]/80"
                      >
                        <Icon size={12} strokeWidth={1.6} className="text-[#f4f4f2]/55 shrink-0" />
                        {label}
                      </span>
                    ))}
                    {svc.moreCount && (
                      <Link
                        href={`/services#${svc.id}`}
                        className="inline-flex items-center rounded-[9px] bg-[#f4f4f2] hover:bg-white px-2.5 py-1 text-[11px] font-medium text-black transition-colors"
                      >
                        +{svc.moreCount} ↗
                      </Link>
                    )}
                  </div>
                </div>

                {svc.prismCard ? (
                  /* Special dark 3D prism centerpiece matching Stitch home_2.png */
                  <Link
                    href={`/services#${svc.id}`}
                    data-cursor="Explore AI"
                    className="relative z-[2] block h-[196px] w-full rounded-[20px] overflow-hidden bg-[#0a0a0a] border border-white/[0.12] flex items-center justify-center"
                  >
                    <svg viewBox="0 0 120 120" fill="currentColor" aria-hidden="true" className="w-24 h-24 text-[#f4f4f2] drop-shadow-[0_0_28px_rgba(255,255,255,0.22)] transition-transform duration-700 group-hover:scale-110 group-hover:rotate-12">
                      <path d="M50 0.73 L92.11 73.66 L7.89 73.66Z M6.14 24.03 L47.76 0 L6.14 55.27Z M66.81 8.41 L93.86 24.03 L93.86 72.09Z M8.38 75.97 L77.05 84.38 L50 100Z" transform="translate(10,10)" />
                    </svg>
                    <span className="absolute top-3 left-3 rounded-full bg-black/80 border border-white/[0.15] text-[#f4f4f2]/85 px-2.5 py-1 text-[10px] font-normal backdrop-blur-md">
                      AI Experiences
                    </span>
                    <span className="absolute top-3 right-3 rounded-full bg-black/80 border border-white/[0.15] text-[#f4f4f2]/85 px-2.5 py-1 text-[10px] font-normal backdrop-blur-md">
                      AI Interfaces
                    </span>
                    <span className="absolute bottom-3 left-3 rounded-full bg-black/80 border border-white/[0.15] text-[#f4f4f2]/85 px-2.5 py-1 text-[10px] font-normal backdrop-blur-md">
                      API Integrations
                    </span>
                    <span className="absolute bottom-3 right-3 rounded-full bg-black/80 border border-white/[0.15] text-[#f4f4f2]/85 px-2.5 py-1 text-[10px] font-normal backdrop-blur-md">
                      Workflow Automation
                    </span>
                  </Link>
                ) : (
                  /* Tilted fanned dual mini-card previews matching reference.mp4 */
                  <Link
                    href={svc.previewHref}
                    data-cursor="The Work"
                    className="relative z-[2] block h-[175px] w-full mt-2"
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
                )}
              </motion.article>
            ))}
          </div>
        ))}

        {/* Centered white CTA button matching Stitch home_2.png */}
        <div className="pt-12 flex justify-center">
          <Link
            href="/services"
            className="group inline-flex items-center gap-2 rounded-full bg-[#f4f4f2] text-black px-8 py-4 text-[14px] font-medium tracking-[-0.01em] hover:bg-white transition-transform duration-200 hover:scale-[1.02] active:scale-[0.98]"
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

import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { siteConfig } from "@/data/site";
import { Reveal, RollText } from "@/components/motion/MotionPrimitives";

export const metadata: Metadata = {
  title: "Teseract Creative Studios",
  description: `Teseract Creative Studios is the independent digital development practice of ${siteConfig.name}, building AI-powered applications, full-stack web platforms, and automation systems.`,
};

const pillars = [
  {
    num: "01",
    label: "Product Engineering",
    title: "Custom Web Platforms",
    body: "High-contrast, performance-tuned websites and full-stack applications built for founders, industrial teams, and growing organizations.",
  },
  {
    num: "02",
    label: "Applied AI & Automation",
    title: "Intelligent Workflows",
    body: "Python and machine learning solutions, RAG assistants, chatbots, automation systems, and operational dashboards tailored to real workflows.",
  },
  {
    num: "03",
    label: "Execution",
    title: "Understand → Launch",
    body: "Structured end-to-end delivery from technical architecture and UI/UX design to testing, deployment, and ongoing iteration.",
  },
];

export default function NexoraPage() {
  return (
    <div className="flex-1">
      <section
        data-chapter="dark"
        data-tone="dark"
        className="relative bg-black text-[#f4f4f2] pt-36 pb-24 md:pt-44 md:pb-32 overflow-hidden"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[520px] rounded-full bg-[radial-gradient(closest-side,rgba(251,38,41,0.16)_0%,transparent_72%)]"
        />
        <div className="relative max-w-[1344px] mx-auto px-6 md:px-12 space-y-8">
          <Reveal>
            <span className="pill-label">Independent Practice · {siteConfig.name}</span>
          </Reveal>
          <Reveal delay={0.04}>
            <h1 className="text-[52px] sm:text-[84px] md:text-[116px] font-light leading-[0.94] tracking-[-0.052em]">
              Teseract Creative Studios
            </h1>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="text-[22px] md:text-[28px] font-light text-[#f4f4f2]/85 max-w-2xl">
              Digital Experiences. Intelligent Engineering.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="text-[16px] md:text-[18px] font-light leading-[1.65] text-[#f4f4f2]/65 max-w-2xl">
              Teseract Creative Studios is the independent digital development practice of{" "}
              {siteConfig.name}, focused on building AI-powered applications,
              full-stack web platforms, automation systems, chatbots, and
              tailor-made UI/UX solutions.
            </p>
          </Reveal>
          <Reveal delay={0.14} className="flex flex-wrap gap-3 pt-2">
            <Link
              href="/contact"
              className="group inline-flex items-center gap-2 rounded-full bg-[#f4f4f2] text-black px-7 py-4 text-[14px] font-medium hover:bg-white transition-transform hover:scale-[1.02]"
            >
              <RollText>Collaborate with Studio</RollText>
              <ArrowRight size={14} />
            </Link>
            <Link
              href="/projects"
              className="group inline-flex items-center gap-2 rounded-full border border-white/[0.16] bg-white/[0.04] px-7 py-4 text-[14px] text-[#f4f4f2] hover:border-white/35 transition-colors"
            >
              <RollText>View Studio Builds</RollText>
            </Link>
          </Reveal>
        </div>
      </section>

      <section
        data-chapter="light"
        data-tone="light"
        className="bg-white text-[#0b0b0b] py-24 md:py-32"
      >
        <div className="max-w-[1344px] mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          {pillars.map((p) => (
            <article
              key={p.num}
              className="rounded-[28px] border border-black/[0.1] bg-[#f4f4f2] p-8 flex flex-col gap-4"
            >
              <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.14em]">
                <span className="text-[#fb2629] tabular-nums">{p.num}</span>
                <span className="text-[#0b0b0b]/50">{p.label}</span>
              </div>
              <h2 className="text-[28px] font-light tracking-[-0.03em] text-[#0b0b0b]">
                {p.title}
              </h2>
              <p className="text-[15px] font-light leading-[1.65] text-[#0b0b0b]/70">
                {p.body}
              </p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

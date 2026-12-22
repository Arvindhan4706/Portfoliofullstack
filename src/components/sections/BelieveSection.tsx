"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { projects } from "@/data/projects";
import { siteConfig } from "@/data/site";
import {
  Reveal,
  StaggerGrid,
  StaggerItem,
  AnimatedCounter,
} from "@/components/motion/MotionPrimitives";

const beliefCards = [
  { label: "Intuitive Experiences", slug: "voyage-ai" },
  { label: "Thoughtful Design", slug: "ledgeros" },
  { label: "People First", slug: "nritya-laya" },
  { label: "Complex Made Simple", slug: "cybershield-ai" },
  { label: "Purposeful Technology", slug: "andzee-quiz-arena" },
  { label: "The Right Idea", slug: "yazh-creations" },
];

export const BelieveSection = () => {
  const totalBuilds = projects.length;
  const liveCount = projects.filter((p) => p.status === "Live").length;
  const skillDomainCount = siteConfig.skillCategories.length;

  const stats = [
    {
      value: <AnimatedCounter target={totalBuilds} suffix="+" />,
      label: "Verified Builds",
    },
    {
      value: <AnimatedCounter target={liveCount} />,
      label: "Live Deployments",
    },
    {
      value: <AnimatedCounter target={skillDomainCount} />,
      label: "Engineering Domains",
    },
    {
      value: "Global",
      label: "Clients & Projects",
    },
  ];

  return (
    <section
      id="believe"
      data-chapter="dark"
      data-tone="dark"
      className="relative bg-transparent text-[var(--ink)] py-24 md:py-36 overflow-hidden transition-colors duration-500"
    >
      <div className="max-w-[1344px] mx-auto px-6 md:px-12 flex flex-col gap-16 md:gap-24">
        <Reveal className="flex flex-col items-start gap-6">
          <span className="inline-flex items-center gap-2.5 text-[12px] md:text-[13px] tracking-[0.06em] uppercase text-[var(--ink)]">
            <span className="relative flex w-2.5 h-2.5 shrink-0">
              <span className="animate-ts-pulse absolute inset-0 rounded-full bg-[#ff3b3b]" />
              <span className="relative inline-flex w-2.5 h-2.5 rounded-full bg-[#ff3b3b] shadow-[0_0_12px_rgba(255,59,59,0.4)]" />
            </span>
            <span>What We Believe</span>
          </span>
          <h2 className="text-[44px] sm:text-[68px] md:text-[88px] lg:text-[108px] font-light leading-[0.95] tracking-[-0.055em] text-[var(--ink)] uppercase">
            Simple for people.
            <br />
            Powerful for business.
          </h2>
        </Reveal>

        {/* 6-Card Visual Strip matching reference.mp4 Sheet 2 */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5 items-end">
          {beliefCards.map((item, idx) => {
            const p = projects.find((pr) => pr.slug === item.slug);
            const isTall = idx === 2;
            return (
              <Link
                key={item.label}
                href={p ? `/projects/${p.slug}` : "/projects"}
                data-cursor="View Project"
                className="group flex flex-col gap-3"
              >
                <span className="text-[9.5px] tracking-[0.14em] uppercase text-[#f4f4f2]/50">
                  {item.label}
                </span>
                <div
                  className={`relative w-full overflow-hidden rounded-[12px] border border-white/[0.1] bg-[#141414] ${
                    isTall ? "aspect-[3/4.3]" : "aspect-[3/3.6]"
                  }`}
                >
                  {p?.image && (
                    <Image
                      src={p.image}
                      alt={item.label}
                      fill
                      sizes="220px"
                      loading="eager"
                      className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                    />
                  )}
                </div>
              </Link>
            );
          })}
        </div>

        <Reveal className="flex items-center justify-between gap-4 text-[10px] sm:text-[11px] tracking-[0.16em] uppercase text-[#f4f4f2]/50 border-t border-white/[0.08] pt-6">
          <div>
            Digital experiences
            <br />
            <span className="text-[#f4f4f2]">built around your business</span>
          </div>
          <div className="text-right">
            Build beyond
            <br />
            <span className="text-[#f4f4f2]">the ordinary</span>
          </div>
        </Reveal>

        {/* 01 Statement Row with italic accents (reference.mp4 Sheet 2) */}
        <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start pt-4">
          <div className="lg:col-span-2 text-[13px] tabular-nums tracking-[0.1em] text-[#f4f4f2]/45 pt-2">
            01
          </div>
          <div className="lg:col-span-10 space-y-12">
            <h3 className="text-[30px] sm:text-[42px] md:text-[54px] lg:text-[62px] font-light leading-[1.06] tracking-[-0.04em] text-[#f4f4f2] uppercase">
              A website should not make people think too hard. It{" "}
              <em className="italic font-extralight text-[#f4f4f2]/88">should</em>{" "}
              be easy to understand,{" "}
              <em className="italic font-extralight text-[#f4f4f2]/88">easy to</em>{" "}
              explore and easy to{" "}
              <em className="italic font-extralight text-[#f4f4f2]/88">remember.</em>
            </h3>

            {/* Philosophy + Our Numbers split */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-start pt-8 border-t border-white/[0.08]">
              <div className="md:col-span-3 text-[10px] tracking-[0.16em] uppercase text-[#f4f4f2]/45 leading-relaxed">
                {siteConfig.name}
                <br />
                NEXORA DIGITAL
                <br />
                Philosophy
              </div>

              <div className="md:col-span-4 space-y-5">
                <p className="text-[15px] font-light leading-[1.6] text-[#f4f4f2]/82">
                  Behind every beautiful experience, there should be a clear
                  purpose.{" "}
                  <strong className="font-medium text-[#f4f4f2]">
                    We make complex things feel simple.
                  </strong>
                </p>
                <Link
                  href="/about#how-we-think"
                  className="group inline-flex items-center gap-2 text-[11px] tracking-[0.14em] uppercase text-[#f4f4f2]/75 hover:text-[#f4f4f2] transition-colors"
                >
                  <span>Read how we think</span>
                  <ArrowRight
                    size={13}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </Link>
              </div>

              <div className="md:col-span-5 space-y-3">
                <span className="text-[10px] tracking-[0.16em] uppercase text-[#f4f4f2]/45 block">
                  Our Numbers
                </span>
                <p className="text-[14px] font-light leading-[1.6] text-[#f4f4f2]/62">
                  What started with an idea has grown into a portfolio of real
                  systems, client deployments, and ongoing engineering work for
                  teams who believe digital experiences can be better.
                </p>
              </div>
            </div>

            <StaggerGrid className="grid grid-cols-2 lg:grid-cols-4 gap-8 pt-6 border-t border-white/[0.08]">
              {stats.map((stat) => (
                <StaggerItem key={stat.label}>
                  <div className="flex flex-col gap-1.5">
                    <span className="text-[40px] sm:text-[52px] md:text-[60px] font-light leading-none tracking-[-0.045em] text-[#f4f4f2] tabular-nums">
                      {stat.value}
                    </span>
                    <span className="text-[10px] tracking-[0.16em] uppercase text-[#f4f4f2]/48">
                      {stat.label}
                    </span>
                  </div>
                </StaggerItem>
              ))}
            </StaggerGrid>
          </div>
        </Reveal>

        {/* Signature crimson progress accent rule matching Stitch home_3.png */}
        <div aria-hidden="true" className="w-full h-[2px] bg-white/[0.08] overflow-hidden -mb-12">
          <div className="h-full w-2/3 bg-gradient-to-r from-[#fb2629] via-[#ff3b3b] to-transparent" />
        </div>
      </div>
    </section>
  );
};

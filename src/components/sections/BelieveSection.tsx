"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { projects } from "@/data/projects";
import { siteConfig } from "@/data/site";
import {
  Reveal,
  StaggerGrid,
  StaggerItem,
  AnimatedCounter,
  ScrollBeamDivider,
} from "@/components/motion/MotionPrimitives";

const beliefTags = [
  "Intuitive Experiences",
  "Thoughtful Design",
  "People First",
  "Complex Made Simple",
  "Purposeful Technology",
  "The Right Idea",
];

export const BelieveSection = () => {
  const totalBuilds = projects.length;
  const liveCount = projects.filter((p) => p.status === "Live").length;
  const skillDomainCount = siteConfig.skillCategories.length;

  const stats = [
    {
      label: "Verified Builds",
      value: <AnimatedCounter target={totalBuilds} suffix="+" />,
    },
    {
      label: "Live Deployments",
      value: <AnimatedCounter target={liveCount} />,
    },
    {
      label: "Engineering Domains",
      value: <AnimatedCounter target={skillDomainCount} />,
    },
    {
      label: "Clients & Projects",
      value: "Global",
    },
  ];

  return (
    <section
      id="believe"
      data-chapter="dark"
      data-tone="dark"
      className="relative bg-black text-[#f4f4f2] py-24 md:py-36 overflow-hidden"
    >
      <div className="max-w-[1344px] mx-auto px-6 md:px-12 flex flex-col gap-20 md:gap-28">
        <Reveal className="flex flex-col items-start gap-8">
          <span className="pill-label">What We Believe</span>
          <h2 className="text-[48px] sm:text-[74px] md:text-[100px] lg:text-[116px] font-light leading-[0.94] tracking-[-0.055em] text-[#f4f4f2] uppercase">
            Simple for people.
            <br />
            Powerful for business.
          </h2>
        </Reveal>

        <div className="border-t border-b border-white/[0.08] py-5 -mx-6 md:-mx-12 overflow-hidden">
          <div
            className="flex w-max animate-marquee-left items-center"
            style={{ animationDuration: "32s" }}
          >
            {[...beliefTags, ...beliefTags, ...beliefTags].map((tag, idx) => (
              <span
                key={`${tag}-${idx}`}
                className="text-[12px] tracking-[0.18em] uppercase text-[#f4f4f2]/50 px-8 whitespace-nowrap"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        <Reveal className="grid grid-cols-1 md:grid-cols-2 gap-8 text-[12px] tracking-[0.16em] uppercase text-[#f4f4f2]/55">
          <div>
            <div>Digital Experiences</div>
            <div className="text-[#f4f4f2]">Built around your business</div>
          </div>
          <div className="md:text-right">
            <div>Build beyond</div>
            <div className="text-[#f4f4f2]">The ordinary</div>
          </div>
        </Reveal>

        <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-2 text-[14px] tabular-nums tracking-[0.08em] text-[#f4f4f2]/45 pt-2">
            01
          </div>
          <div className="lg:col-span-10 space-y-10">
            <h3 className="text-[32px] sm:text-[46px] md:text-[58px] lg:text-[64px] font-light leading-[1.08] tracking-[-0.04em] text-[#f4f4f2] uppercase">
              A website should not make people think too hard. It should be easy
              to understand, easy to explore and easy to remember.
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-end pt-6 border-t border-white/[0.08]">
              <div className="md:col-span-4 text-[11px] tracking-[0.16em] uppercase text-[#f4f4f2]/45">
                {siteConfig.name} · NEXORA DIGITAL · Philosophy
              </div>
              <p className="md:col-span-5 text-[15px] md:text-[16px] font-light leading-[1.6] text-[#f4f4f2]/70">
                Behind every beautiful experience, there should be a clear
                purpose. We make complex things feel simple.
              </p>
              <div className="md:col-span-3 md:text-right">
                <Link
                  href="/about#how-we-think"
                  className="group inline-flex items-center gap-2 text-[12px] tracking-[0.14em] uppercase text-[#f4f4f2] hover:text-white transition-colors"
                >
                  <span>Read how we think</span>
                  <ArrowRight
                    size={14}
                    className="transition-transform duration-200 group-hover:translate-x-1"
                  />
                </Link>
              </div>
            </div>
          </div>
        </Reveal>

        <ScrollBeamDivider />

        <div className="space-y-12">
          <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
            <div className="lg:col-span-5">
              <h3 className="text-[36px] md:text-[48px] font-light tracking-[-0.04em] text-[#f4f4f2] uppercase">
                Our Numbers
              </h3>
            </div>
            <p className="lg:col-span-7 text-[16px] md:text-[18px] font-light leading-[1.6] text-[#f4f4f2]/65 max-w-2xl">
              What started with an idea has grown into a portfolio of real
              systems, client deployments, and ongoing engineering work built
              for businesses and teams who believe digital experiences can be
              better.
            </p>
          </Reveal>

          <StaggerGrid className="grid grid-cols-2 lg:grid-cols-4 gap-6 border-t border-white/[0.08] pt-10">
            {stats.map((stat) => (
              <StaggerItem key={stat.label}>
                <div className="flex flex-col gap-2">
                  <span className="text-[11px] tracking-[0.16em] uppercase text-[#f4f4f2]/45">
                    {stat.label}
                  </span>
                  <span className="text-[48px] sm:text-[60px] md:text-[72px] font-light leading-none tracking-[-0.05em] text-[#f4f4f2] tabular-nums">
                    {stat.value}
                  </span>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </div>
    </section>
  );
};

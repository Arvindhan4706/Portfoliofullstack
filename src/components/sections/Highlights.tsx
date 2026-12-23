"use client";

import { motion } from "framer-motion";
import { Layers, Globe, Cpu, GraduationCap } from "lucide-react";
import { projects } from "@/data/projects";
import { siteConfig } from "@/data/site";
import {
  StaggerGrid,
  StaggerItem,
  ScrollBeamDivider,
  AnimatedCounter,
} from "@/components/motion/MotionPrimitives";

export const Highlights = () => {
  const totalBuilds = projects.length;
  const liveCount = projects.filter((p) => p.status === "Live").length;
  const totalSkills = siteConfig.skillCategories.reduce(
    (sum, cat) => sum + cat.skills.length,
    0
  );

  const metrics = [
    {
      num: "01",
      value: <AnimatedCounter target={totalBuilds} suffix="+" />,
      title: "Verified Engineering Builds",
      desc: "AI systems, full-stack web platforms, and real client deliverables audited from source.",
      accent: "text-primary",
      numColor: "text-on-primary-container",
      icon: <Layers size={20} aria-hidden="true" />,
    },
    {
      num: "02",
      value: <AnimatedCounter target={liveCount} />,
      title: "Live Deployments",
      desc: "Hosted web apps and production sites running right now with verifiable URLs.",
      accent: "text-tertiary",
      numColor: "text-tertiary",
      icon: <Globe size={20} aria-hidden="true" />,
    },
    {
      num: "03",
      value: <AnimatedCounter target={totalSkills} suffix="+" />,
      title: "Verified Stack Items",
      desc: "Languages, frameworks, databases, and MLOps tools used inside real repositories.",
      accent: "text-primary",
      numColor: "text-on-primary-container",
      icon: <Cpu size={20} aria-hidden="true" />,
    },
    {
      num: "04",
      value: siteConfig.education.graduation,
      title: "B.Tech AI & Data Science",
      desc: "Chennai Institute of Technology · Building independently via Teseract Creative Studios.",
      accent: "text-tertiary",
      numColor: "text-tertiary",
      icon: <GraduationCap size={20} aria-hidden="true" />,
    },
  ];

  return (
    <section className="bg-surface-container-low border-b border-outline-variant py-12">
      <StaggerGrid className="max-w-7xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
        {metrics.map((item) => (
          <StaggerItem key={item.num} className="h-full">
            <motion.article
              whileHover={{ y: -4 }}
              transition={{ type: "spring", stiffness: 360, damping: 24 }}
              className="group bg-surface-container border border-outline-variant hover:border-primary/60 rounded-lg p-6 flex flex-col justify-between gap-4 h-full transition-colors duration-300"
            >
              <header className="flex items-center justify-between gap-2">
                <span
                  className={`${item.accent} transition-transform duration-300 group-hover:scale-110`}
                >
                  {item.icon}
                </span>
                <span
                  className={`font-label text-[11px] tracking-[0.08em] tabular-nums ${item.numColor}`}
                >
                  {item.num}
                </span>
              </header>
              <div className="flex flex-col gap-1.5">
                <div className="font-display text-4xl leading-none tracking-[0.02em] text-on-surface uppercase">
                  {item.value}
                </div>
                <h2 className="font-headline text-base font-semibold text-on-surface">
                  {item.title}
                </h2>
                <p className="font-body text-[13px] leading-5 text-on-surface-variant">
                  {item.desc}
                </p>
              </div>
            </motion.article>
          </StaggerItem>
        ))}
      </StaggerGrid>
      <div className="max-w-7xl mx-auto px-6 mt-10">
        <ScrollBeamDivider />
      </div>
    </section>
  );
};

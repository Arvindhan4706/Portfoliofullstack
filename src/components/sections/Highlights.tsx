"use client";

import { motion } from "framer-motion";
import { Brain, Layers, Bot, Factory } from "lucide-react";
import {
  StaggerGrid,
  StaggerItem,
  ScrollBeamDivider,
} from "@/components/motion/MotionPrimitives";

const highlights = [
  {
    num: "01",
    title: "AI & Data Science Engineering",
    desc: "Applied machine learning, LLM workflows, and data-driven intelligence.",
    accent: "text-primary",
    numColor: "text-on-primary-container",
    icon: <Brain size={22} aria-hidden="true" />,
  },
  {
    num: "02",
    title: "Full-Stack Product Development",
    desc: "End-to-end web architectures from database modeling to responsive UI.",
    accent: "text-primary",
    numColor: "text-on-primary-container",
    icon: <Layers size={22} aria-hidden="true" />,
  },
  {
    num: "03",
    title: "AI-Powered Applications",
    desc: "Codebase intelligence, autonomous agents, and contextual assistants.",
    accent: "text-tertiary",
    numColor: "text-tertiary",
    icon: <Bot size={22} aria-hidden="true" />,
  },
  {
    num: "04",
    title: "Real-World Client Projects",
    desc: "Production systems for industrial, event, and technology teams.",
    accent: "text-tertiary",
    numColor: "text-tertiary",
    icon: <Factory size={22} aria-hidden="true" />,
  },
];

export const Highlights = () => {
  return (
    <section className="bg-surface-container-low border-b border-outline-variant py-12">
      <StaggerGrid className="max-w-7xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
        {highlights.map((item) => (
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
                <h2 className="font-headline text-lg font-semibold text-on-surface">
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

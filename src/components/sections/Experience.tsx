"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ArrowUpRight, MapPin } from "lucide-react";
import { siteConfig, type ExperienceEntry } from "@/data/site";
import {
  Reveal,
  ScrollBeamDivider,
  STUDIO_EASE,
} from "@/components/motion/MotionPrimitives";

const categories: readonly ("All" | ExperienceEntry["category"])[] = [
  "All",
  "Incoming",
  "Independent Practice",
  "Leadership",
  "Client & Freelance",
  "Academic & Hackathon",
  "Personal & Research",
] as const;

const badgeStyles: Record<ExperienceEntry["category"], string> = {
  Incoming: "border-tertiary/50 bg-tertiary/10 text-tertiary",
  "Independent Practice": "border-primary bg-primary-container text-on-primary-container",
  Leadership: "border-primary bg-primary-container text-on-primary-container",
  "Client & Freelance": "border-tertiary/50 bg-tertiary/10 text-tertiary",
  "Academic & Hackathon": "border-outline bg-surface-container-high text-on-surface",
  "Personal & Research": "border-outline bg-surface-container-high text-on-surface-variant",
};

export const Experience = () => {
  const [filter, setFilter] = useState<"All" | ExperienceEntry["category"]>("All");

  const items =
    filter === "All"
      ? siteConfig.experiences
      : siteConfig.experiences.filter((e) => e.category === filter);

  return (
    <section
      id="experience"
      className="py-20 lg:py-24 border-b border-outline-variant bg-surface"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left Column */}
          <Reveal
            direction="right"
            className="lg:col-span-4 space-y-6 lg:sticky lg:top-24 lg:self-start"
          >
            <div>
              <span className="font-label text-[11px] uppercase tracking-[0.08em] text-tertiary block mb-2">
                07 {"//"} EXPERIENCE &amp; JOURNEY
              </span>
              <h1 className="font-display text-5xl md:text-[64px] md:leading-[64px] tracking-[0.02em] text-on-surface uppercase mb-4">
                EXPERIENCE &amp; LEADERSHIP
              </h1>
              <p className="font-body text-[15px] leading-[24px] text-on-surface-variant">
                Verified organizational leadership, independent practice under
                NEXORA DIGITAL, client software delivery, and incoming
                internship status.
              </p>
            </div>

            <div className="rounded-lg border border-outline-variant bg-surface-container p-5 text-xs text-on-surface-variant leading-relaxed">
              <strong className="font-label text-[10px] tracking-[0.1em] text-on-primary-container uppercase block mb-1.5">
                TRANSPARENCY NOTE
              </strong>
              Undergraduate B.Tech AI &amp; Data Science student (6th Semester)
              at {siteConfig.education.institution}. Incoming ORGI internship
              begins 21 December 2026 and is explicitly labeled Incoming.
            </div>

            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => {
                const active = filter === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setFilter(cat)}
                    className={`relative px-3.5 py-1.5 rounded-full font-label text-[11px] tracking-[0.06em] uppercase border transition-colors ${
                      active
                        ? "text-on-primary border-primary"
                        : "bg-surface-container text-on-surface-variant border-outline-variant hover:border-primary hover:text-on-surface"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="experience-filter-pill"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                        className="absolute inset-0 rounded-full bg-primary -z-0"
                      />
                    )}
                    <span className="relative z-10">{cat}</span>
                  </button>
                );
              })}
            </div>
              <ScrollBeamDivider />
          </Reveal>

          {/* Right Timeline Feed */}
          <motion.div layout className="lg:col-span-8 space-y-6">
            <AnimatePresence mode="popLayout">
              {items.map((item, idx) => (
                <motion.article
                  key={item.id}
                  layout
                  initial={{ opacity: 0.4, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{
                    duration: 0.28,
                    delay: Math.min(idx * 0.03, 0.09),
                    ease: STUDIO_EASE,
                  }}
                  whileHover={{ y: -3 }}
                  className="rounded-lg border border-outline-variant bg-surface-container p-6 sm:p-7 space-y-4 hover:border-primary transition-colors"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className={`font-label text-[10px] uppercase tracking-[0.08em] px-2.5 py-1 rounded border ${
                        badgeStyles[item.category]
                      }`}
                    >
                      {item.category}
                    </span>
                    <div className="flex items-center gap-3 font-label text-[11px] text-on-surface-variant">
                      <span>{item.period}</span>
                      <span>·</span>
                      <span className="inline-flex items-center gap-1">
                        <MapPin size={11} />
                        {item.location}
                      </span>
                    </div>
                  </div>

                  <div>
                    <h2 className="font-headline text-xl sm:text-2xl font-bold text-on-surface">
                      {item.title}
                    </h2>
                    <div className="font-label text-[11px] tracking-[0.08em] text-tertiary uppercase mt-1">
                      {item.organization}
                    </div>
                  </div>

                  <p className="font-body text-sm text-on-surface-variant leading-relaxed">
                    {item.summary}
                  </p>

                  <ul className="space-y-2 text-sm text-on-surface/90">
                    {item.contributions.map((point) => (
                      <li key={point} className="flex items-start gap-2.5">
                        <span className="h-1.5 w-1.5 rounded-full bg-primary shrink-0 mt-2" />
                        <span className="leading-relaxed">{point}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-3 border-t border-outline-variant">
                    <div className="flex flex-wrap gap-1.5">
                      {item.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="font-label text-[10px] px-2.5 py-1 rounded bg-surface-container-low border border-outline-variant text-on-surface-variant"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center gap-4 font-label text-xs uppercase">
                      {item.projectSlug && (
                        <Link
                          href={`/projects/${item.projectSlug}`}
                          className="inline-flex items-center gap-1 text-on-surface hover:text-tertiary transition-colors"
                        >
                          Case Study
                          <ArrowRight size={13} />
                        </Link>
                      )}
                      {item.externalUrl && (
                        <a
                          href={item.externalUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-on-primary-container hover:text-primary transition-colors"
                        >
                          Live
                          <ArrowUpRight size={13} />
                        </a>
                      )}
                    </div>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

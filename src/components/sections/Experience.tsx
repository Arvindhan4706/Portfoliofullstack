"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ArrowUpRight, MapPin } from "lucide-react";
import { siteConfig, type ExperienceEntry } from "@/data/site";
import { Reveal, STUDIO_EASE } from "@/components/motion/MotionPrimitives";

const categories: readonly ("All" | ExperienceEntry["category"])[] = [
  "All",
  "Incoming",
  "Independent Practice",
  "Leadership",
  "Client & Freelance",
  "Academic & Hackathon",
  "Personal & Research",
] as const;

export const Experience = () => {
  const [filter, setFilter] = useState<"All" | ExperienceEntry["category"]>("All");

  const items =
    filter === "All"
      ? siteConfig.experiences
      : siteConfig.experiences.filter((e) => e.category === filter);

  return (
    <section
      id="experience"
      data-chapter="light"
      data-tone="light"
      className="py-24 md:py-32 bg-white text-[#0b0b0b]"
    >
      <div className="max-w-[1344px] mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        <Reveal className="lg:col-span-4 space-y-6 lg:sticky lg:top-28">
          <div className="space-y-4">
            <span className="pill-label">Experience &amp; Journey</span>
            <h2 className="text-[40px] sm:text-[52px] font-light leading-[1.02] tracking-[-0.045em] text-[#0b0b0b]">
              Verified roles &amp; delivery.
            </h2>
            <p className="text-[15px] font-light leading-[1.65] text-[#0b0b0b]/68">
              Organizational leadership, independent practice under NEXORA
              DIGITAL, client software delivery, and incoming internship status.
            </p>
          </div>

          <div className="rounded-[20px] border border-black/[0.1] bg-[#f4f4f2] p-5 text-[13px] font-light leading-[1.6] text-[#0b0b0b]/75">
            <strong className="text-[10px] tracking-[0.14em] uppercase text-[#fb2629] block mb-1.5 font-medium">
              Transparency note
            </strong>
            Undergraduate {siteConfig.education.degree} student at{" "}
            {siteConfig.education.institution} (Expected graduation:{" "}
            {siteConfig.education.graduation}). Incoming roles are explicitly
            labeled Incoming.
          </div>

          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => {
              const active = filter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFilter(cat)}
                  className={`relative px-3.5 py-1.5 rounded-full text-[11px] tracking-[0.04em] border transition-colors ${
                    active
                      ? "text-[#f4f4f2] border-[#0b0b0b]"
                      : "bg-[#f4f4f2] text-[#0b0b0b]/72 border-black/[0.1] hover:border-black/30 hover:text-[#0b0b0b]"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="experience-filter-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-[#0b0b0b] -z-0"
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                </button>
              );
            })}
          </div>
        </Reveal>

        <motion.div layout className="lg:col-span-8 divide-y divide-black/[0.1] border-t border-black/[0.1]">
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
                  delay: Math.min(idx * 0.025, 0.08),
                  ease: STUDIO_EASE,
                }}
                className="py-10 space-y-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] uppercase tracking-[0.12em]">
                  <span
                    className={`px-3 py-1 rounded-full border ${
                      item.category === "Incoming"
                        ? "border-[#f75817]/40 bg-[#f75817]/10 text-[#f75817]"
                        : "border-black/[0.12] bg-[#f4f4f2] text-[#0b0b0b]/75"
                    }`}
                  >
                    {item.category}
                  </span>
                  <div className="flex items-center gap-3 text-[#0b0b0b]/50 tabular-nums">
                    <span>{item.period}</span>
                    <span>·</span>
                    <span className="inline-flex items-center gap-1">
                      <MapPin size={11} />
                      {item.location}
                    </span>
                  </div>
                </div>

                <div>
                  <h3 className="text-[26px] sm:text-[32px] font-light tracking-[-0.03em] text-[#0b0b0b]">
                    {item.title}
                  </h3>
                  <div className="text-[12px] tracking-[0.12em] text-[#fb2629] uppercase mt-1">
                    {item.organization}
                  </div>
                </div>

                <p className="text-[15px] font-light leading-[1.65] text-[#0b0b0b]/72">
                  {item.summary}
                </p>

                <ul className="space-y-2 text-[14px] font-light text-[#0b0b0b]/82">
                  {item.contributions.map((point) => (
                    <li key={point} className="flex items-start gap-2.5">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#fb2629] shrink-0 mt-2" />
                      <span className="leading-relaxed">{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-3">
                  <div className="flex flex-wrap gap-1.5">
                    {item.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="text-[11px] px-2.5 py-1 rounded-[8px] bg-[#f4f4f2] border border-black/[0.08] text-[#0b0b0b]/78"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-4 text-[12px] uppercase tracking-[0.08em]">
                    {item.projectSlug && (
                      <Link
                        href={`/projects/${item.projectSlug}`}
                        className="inline-flex items-center gap-1 text-[#0b0b0b] hover:opacity-70 transition-opacity"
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
                        className="inline-flex items-center gap-1 text-[#fb2629] hover:opacity-80 transition-opacity"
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
    </section>
  );
};

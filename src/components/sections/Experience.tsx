"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, MapPin } from "lucide-react";
import { siteConfig, type ExperienceEntry } from "@/data/site";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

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
  Incoming: "border-purple-400/35 bg-purple-500/12 text-purple-300",
  "Independent Practice": "border-emerald-400/35 bg-emerald-500/12 text-emerald-300",
  Leadership: "border-emerald-500/35 bg-emerald-500/12 text-emerald-300",
  "Client & Freelance": "border-amber-500/35 bg-amber-500/10 text-amber-300",
  "Academic & Hackathon": "border-sky-500/35 bg-sky-500/10 text-sky-300",
  "Personal & Research": "border-white/20 bg-white/5 text-foreground/85",
};

export const Experience = () => {
  const [filter, setFilter] = useState<"All" | ExperienceEntry["category"]>("All");
  const prefersReduced = usePrefersReducedMotion();

  const items =
    filter === "All"
      ? siteConfig.experiences
      : siteConfig.experiences.filter((e) => e.category === filter);

  return (
    <section
      id="experience"
      className="py-24 lg:py-32 border-b border-white/10 bg-[#0d0f14]/50"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left Sticky Header */}
          <div className="lg:col-span-4 space-y-6">
            <div>
              <div className="font-mono text-xs uppercase tracking-widest text-emerald-400 mb-3">
                05 / Experience &amp; Contributions
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight mb-4">
                Leadership, Client Delivery &amp; Applied R&amp;D
              </h2>
              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                Clearly categorized contributions across student organizations,
                production client builds, hackathon architectures, and
                open-source engineering.
              </p>
            </div>

            <div className="rounded-xl border border-white/10 bg-surface p-4 text-xs text-muted-foreground leading-relaxed">
              <strong className="text-foreground block mb-1">
                Transparency Note
              </strong>
              Currently an undergraduate B.Tech AI &amp; Data Science student at{" "}
              {siteConfig.education.institution}. Roles below reflect verified
              organizational leadership, freelance client delivery, and
              documented project engineering — with no fabricated employment or
              internship claims.
            </div>

            {/* Category Filter */}
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFilter(cat)}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-colors ${
                    filter === cat
                      ? "bg-emerald-500 text-[#06130e] border-emerald-500 font-semibold"
                      : "bg-surface text-muted-foreground border-white/10 hover:text-foreground"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Right Timeline Feed */}
          <div className="lg:col-span-8 space-y-6">
            {items.map((item, idx) => (
              <motion.article
                key={item.id}
                initial={prefersReduced ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.4, delay: Math.min(idx * 0.05, 0.2) }}
                className="rounded-2xl border border-white/12 bg-surface p-6 sm:p-7 space-y-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span
                    className={`font-mono text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full border ${
                      badgeStyles[item.category]
                    }`}
                  >
                    {item.category}
                  </span>
                  <div className="flex items-center gap-3 font-mono text-[11px] text-muted-foreground">
                    <span>{item.period}</span>
                    <span>·</span>
                    <span className="inline-flex items-center gap-1">
                      <MapPin size={11} />
                      {item.location}
                    </span>
                  </div>
                </div>

                <div>
                  <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight">
                    {item.title}
                  </h3>
                  <div className="font-mono text-xs text-emerald-400 mt-1">
                    {item.organization}
                  </div>
                </div>

                <p className="text-sm text-muted-foreground leading-relaxed">
                  {item.summary}
                </p>

                <ul className="space-y-2 text-xs sm:text-sm text-foreground/85">
                  {item.contributions.map((point) => (
                    <li key={point} className="flex items-start gap-2.5">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shrink-0 mt-2" />
                      <span className="leading-relaxed">{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-3 border-t border-white/10">
                  <div className="flex flex-wrap gap-1.5">
                    {item.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="font-mono text-[10px] px-2 py-0.5 rounded bg-[#0b0c10] border border-white/10 text-muted-foreground"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-3 text-xs font-medium">
                    {item.projectSlug && (
                      <Link
                        href={`/projects/${item.projectSlug}`}
                        className="inline-flex items-center gap-1 text-foreground hover:text-emerald-400 transition-colors"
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
                        className="inline-flex items-center gap-1 text-emerald-400 hover:text-emerald-300 transition-colors"
                      >
                        Live
                        <ArrowUpRight size={13} />
                      </a>
                    )}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

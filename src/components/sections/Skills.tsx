"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { siteConfig } from "@/data/site";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

export const Skills = () => {
  const [activeCategoryId, setActiveCategoryId] = useState<string>("all");
  const prefersReduced = usePrefersReducedMotion();

  const visibleCategories =
    activeCategoryId === "all"
      ? siteConfig.skillCategories
      : siteConfig.skillCategories.filter((c) => c.id === activeCategoryId);

  return (
    <section id="skills" className="py-24 lg:py-32 border-b border-white/10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <div className="font-mono text-xs uppercase tracking-widest text-emerald-400 mb-3">
              04 / Technical Stack
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-4">
              Verified Technical Skills
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground">
              Every language, framework, ML library, and infrastructure tool
              listed below is verified directly against implemented repositories
              — mapped to the actual projects where it ships.
            </p>
          </div>
          <div className="font-mono text-xs text-muted-foreground border border-white/10 rounded-full px-4 py-2 bg-surface w-fit">
            8 Categories · No Artificial Percentages
          </div>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap gap-2 mb-10">
          <button
            type="button"
            onClick={() => setActiveCategoryId("all")}
            className={`px-3.5 py-1.5 rounded-full text-xs font-medium border transition-colors ${
              activeCategoryId === "all"
                ? "bg-foreground text-background border-foreground"
                : "bg-surface text-muted-foreground border-white/10 hover:text-foreground"
            }`}
          >
            All Categories (8)
          </button>
          {siteConfig.skillCategories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActiveCategoryId(cat.id)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-medium border transition-colors ${
                activeCategoryId === cat.id
                  ? "bg-emerald-500 text-[#06130e] border-emerald-500 font-semibold"
                  : "bg-surface text-muted-foreground border-white/10 hover:text-foreground"
              }`}
            >
              {cat.title}
            </button>
          ))}
        </div>

        {/* Architectural Category Matrix */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {visibleCategories.map((category, idx) => (
            <motion.div
              key={category.id}
              initial={prefersReduced ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.35, delay: Math.min(idx * 0.04, 0.2) }}
              className="rounded-2xl border border-white/12 bg-surface p-6 space-y-5"
            >
              <div className="border-b border-white/10 pb-4">
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <h3 className="font-display text-lg font-bold tracking-tight">
                    {category.title}
                  </h3>
                  <span className="font-mono text-[11px] text-emerald-400">
                    {category.skills.length} items
                  </span>
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {category.summary}
                </p>
              </div>

              <div className="space-y-3">
                {category.skills.map((skill) => (
                  <div
                    key={skill.name}
                    className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1.5 py-1.5 border-b border-white/[0.06] last:border-b-0"
                  >
                    <div className="font-medium text-sm text-foreground">
                      {skill.name}
                      {skill.note && (
                        <span className="block text-[11px] font-normal text-muted-foreground mt-0.5">
                          {skill.note}
                        </span>
                      )}
                    </div>
                    <div className="flex flex-wrap sm:justify-end gap-1">
                      {skill.usedIn.map((repo) => (
                        <span
                          key={repo}
                          className="font-mono text-[10px] px-2 py-0.5 rounded bg-[#0b0c10] border border-white/10 text-muted-foreground"
                        >
                          {repo}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

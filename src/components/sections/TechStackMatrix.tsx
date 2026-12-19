"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { siteConfig } from "@/data/site";
import {
  Reveal,
  ScrollBeamDivider,
  STUDIO_EASE,
} from "@/components/motion/MotionPrimitives";

export const TechStackMatrix = () => {
  const [activeCategoryId, setActiveCategoryId] = useState<string>("all");

  const visibleCategories =
    activeCategoryId === "all"
      ? siteConfig.skillCategories
      : siteConfig.skillCategories.filter((c) => c.id === activeCategoryId);

  return (
    <section className="py-20 lg:py-24 bg-surface">
      <div className="max-w-7xl mx-auto px-6">
        <Reveal className="flex flex-wrap gap-2 mb-10">
          <button
            type="button"
            onClick={() => setActiveCategoryId("all")}
            className={`relative px-4 py-2 rounded-full font-label text-[11px] uppercase tracking-[0.08em] border transition-colors ${
              activeCategoryId === "all"
                ? "text-on-primary border-primary"
                : "bg-surface-container text-on-surface-variant border-outline-variant hover:border-primary hover:text-on-surface"
            }`}
          >
            {activeCategoryId === "all" && (
              <motion.span
                layoutId="techstack-filter-pill"
                transition={{ type: "spring", stiffness: 380, damping: 30 }}
                className="absolute inset-0 rounded-full bg-primary -z-0"
              />
            )}
            <span className="relative z-10">All Categories (8)</span>
          </button>
          {siteConfig.skillCategories.map((cat) => {
            const active = activeCategoryId === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategoryId(cat.id)}
                className={`relative px-4 py-2 rounded-full font-label text-[11px] uppercase tracking-[0.08em] border transition-colors ${
                  active
                    ? "text-on-primary border-primary"
                    : "bg-surface-container text-on-surface-variant border-outline-variant hover:border-primary hover:text-on-surface"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="techstack-filter-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-primary -z-0"
                  />
                )}
                <span className="relative z-10">{cat.title}</span>
              </button>
            );
          })}
        </Reveal>

        <ScrollBeamDivider className="mb-10" />

        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <AnimatePresence mode="popLayout">
            {visibleCategories.map((category, idx) => (
              <motion.div
                key={category.id}
                layout
                initial={{ opacity: 0.4, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{
                  duration: 0.28,
                  delay: Math.min((idx % 2) * 0.04, 0.08),
                  ease: STUDIO_EASE,
                }}
                whileHover={{ y: -3 }}
                className="rounded-lg border border-outline-variant hover:border-primary/50 bg-surface-container p-6 space-y-5 transition-colors"
              >
                <div className="border-b border-outline-variant pb-4">
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <h2 className="font-headline text-lg font-bold text-on-surface">
                      {category.title}
                    </h2>
                    <span className="font-label text-[11px] text-tertiary uppercase">
                      {category.skills.length} items
                    </span>
                  </div>
                  <p className="font-body text-xs text-on-surface-variant leading-relaxed">
                    {category.summary}
                  </p>
                </div>

                <div className="space-y-3">
                  {category.skills.map((skill) => (
                    <div
                      key={skill.name}
                      className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1.5 py-1.5 border-b border-outline-variant/60 last:border-b-0"
                    >
                      <div className="font-medium text-sm text-on-surface">
                        {skill.name}
                        {skill.note && (
                          <span className="block text-[11px] font-normal text-on-surface-variant mt-0.5">
                            {skill.note}
                          </span>
                        )}
                      </div>
                      <div className="flex flex-wrap sm:justify-end gap-1">
                        {skill.usedIn.map((repo) => (
                          <span
                            key={repo}
                            className="font-label text-[10px] px-2 py-0.5 rounded bg-surface-container-low border border-outline-variant text-on-surface-variant"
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
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { siteConfig } from "@/data/site";
import { Reveal, STUDIO_EASE } from "@/components/motion/MotionPrimitives";

export const TechStackMatrix = () => {
  const [activeCategoryId, setActiveCategoryId] = useState<string>("all");

  const visibleCategories =
    activeCategoryId === "all"
      ? siteConfig.skillCategories
      : siteConfig.skillCategories.filter((c) => c.id === activeCategoryId);

  return (
    <section
      data-chapter="dark"
      data-tone="dark"
      className="py-20 lg:py-28 bg-black text-[#f4f4f2]"
    >
      <div className="max-w-[1344px] mx-auto px-6 md:px-12">
        <Reveal className="flex flex-wrap gap-2 mb-12 pb-6 border-b border-white/[0.1]">
          <button
            type="button"
            onClick={() => setActiveCategoryId("all")}
            className={`relative px-4 py-2 rounded-full text-[12px] border transition-colors ${
              activeCategoryId === "all"
                ? "text-black border-[#f4f4f2] font-medium"
                : "bg-[#0e0e0e] text-[#f4f4f2]/70 border-white/[0.12] hover:border-white/30 hover:text-white"
            }`}
          >
            {activeCategoryId === "all" && (
              <motion.span
                layoutId="techstack-filter-pill"
                transition={{ type: "spring", stiffness: 380, damping: 30 }}
                className="absolute inset-0 rounded-full bg-[#f4f4f2] -z-0"
              />
            )}
            <span className="relative z-10">
              All Categories ({siteConfig.skillCategories.length})
            </span>
          </button>
          {siteConfig.skillCategories.map((cat) => {
            const active = activeCategoryId === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategoryId(cat.id)}
                className={`relative px-4 py-2 rounded-full text-[12px] border transition-colors ${
                  active
                    ? "text-black border-[#f4f4f2] font-medium"
                    : "bg-[#0e0e0e] text-[#f4f4f2]/70 border-white/[0.12] hover:border-white/30 hover:text-white"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="techstack-filter-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-[#f4f4f2] -z-0"
                  />
                )}
                <span className="relative z-10">{cat.title}</span>
              </button>
            );
          })}
        </Reveal>

        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-5">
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
                className="rounded-[24px] border border-white/[0.1] hover:border-white/25 bg-[#0b0b0b] p-7 space-y-5 transition-colors"
              >
                <div className="border-b border-white/[0.08] pb-4">
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <h2 className="text-[24px] font-light tracking-[-0.03em] text-[#f4f4f2]">
                      {category.title}
                    </h2>
                    <span className="text-[11px] tabular-nums text-[#fb2629] uppercase tracking-[0.1em]">
                      {category.skills.length} items
                    </span>
                  </div>
                  <p className="text-[13px] font-light text-[#f4f4f2]/62 leading-relaxed">
                    {category.summary}
                  </p>
                </div>

                <div className="divide-y divide-white/[0.06]">
                  {category.skills.map((skill) => (
                    <div
                      key={skill.name}
                      className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1.5 py-2.5"
                    >
                      <div className="text-[14px] font-normal text-[#f4f4f2]">
                        {skill.name}
                        {skill.note && (
                          <span className="block text-[11px] font-light text-[#f4f4f2]/52 mt-0.5">
                            {skill.note}
                          </span>
                        )}
                      </div>
                      <div className="flex flex-wrap sm:justify-end gap-1">
                        {skill.usedIn.map((repo) => (
                          <span
                            key={repo}
                            className="text-[10px] px-2.5 py-0.5 rounded-full bg-white/[0.04] border border-white/[0.1] text-[#f4f4f2]/65"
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

"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Code2, Search } from "lucide-react";
import {
  projects,
  projectCategories,
  type ProjectCategory,
} from "@/data/projects";
import { ProjectStatusBadge } from "@/components/ui/ProjectStatusBadge";
import { ProjectSchematic } from "@/components/visuals/ProjectSchematic";
import { Reveal, STUDIO_EASE } from "@/components/motion/MotionPrimitives";

interface ProjectsExplorerProps {
  title?: string;
  subtitle?: string;
}

export const ProjectsExplorer = ({
  title = "The Work.",
  subtitle = "Interactive websites, AI systems, full-stack platforms, research prototypes, and real client builds — every entry backed by verified repository code.",
}: ProjectsExplorerProps) => {
  const [selectedCategory, setSelectedCategory] = useState<
    "All Projects" | ProjectCategory
  >("All Projects");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return projects.filter((project) => {
      const matchesCategory =
        selectedCategory === "All Projects" ||
        project.categories.includes(selectedCategory);
      if (!matchesCategory) return false;
      if (!q) return true;
      return (
        project.title.toLowerCase().includes(q) ||
        project.shortDescription.toLowerCase().includes(q) ||
        project.primaryCategoryLabel.toLowerCase().includes(q) ||
        project.technologies.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [selectedCategory, searchQuery]);

  return (
    <div className="space-y-12">
      {/* Header matching teseract.in */}
      <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 border-b border-white/[0.08] pb-10">
        <div className="max-w-2xl space-y-4">
          <span className="pill-label">
            Selected Work · {projects.length} Builds
          </span>
          <h1 className="text-[48px] sm:text-[64px] md:text-[80px] font-light leading-[0.95] tracking-[-0.048em] text-[#f4f4f2]">
            {title}
          </h1>
          <p className="text-[16px] md:text-[18px] font-light leading-[1.6] text-[#f4f4f2]/65">
            {subtitle}
          </p>
        </div>

        <div className="relative w-full lg:w-80 shrink-0">
          <Search
            size={15}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-[#f4f4f2]/45 pointer-events-none"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search projects or stack..."
            aria-label="Filter projects by name or technology"
            className="w-full rounded-full border border-white/[0.14] bg-[#0e0e0e] pl-11 pr-5 py-3 text-[14px] text-[#f4f4f2] placeholder:text-[#f4f4f2]/40 focus:border-white/40 focus:outline-none transition-colors"
          />
        </div>
      </Reveal>

      {/* Filter Pills */}
      <div
        role="tablist"
        aria-label="Project Categories"
        className="flex flex-wrap gap-2"
      >
        {projectCategories.map((category) => {
          const active = selectedCategory === category;
          const count =
            category === "All Projects"
              ? projects.length
              : projects.filter((p) => p.categories.includes(category)).length;

          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelectedCategory(category)}
              className={`relative inline-flex items-center gap-2 px-4 py-2 rounded-full text-[12px] tracking-[0.02em] border transition-colors ${
                active
                  ? "text-black border-[#f4f4f2] font-medium"
                  : "bg-[#0e0e0e] text-[#f4f4f2]/70 border-white/[0.12] hover:border-white/30 hover:text-[#f4f4f2]"
              }`}
            >
              {active && (
                <motion.span
                  layoutId="ts-explorer-pill"
                  transition={{ type: "spring", stiffness: 400, damping: 32 }}
                  className="absolute inset-0 rounded-full bg-[#f4f4f2] -z-0"
                />
              )}
              <span className="relative z-10">{category}</span>
              <span
                className={`relative z-10 text-[10px] tabular-nums px-1.5 py-0.5 rounded-full ${
                  active
                    ? "bg-black/15 text-black"
                    : "bg-white/[0.08] text-[#f4f4f2]/60"
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Results Grid */}
      {filteredProjects.length === 0 ? (
        <div className="rounded-[24px] border border-white/[0.1] bg-[#0b0b0b] p-12 text-center space-y-4">
          <p className="text-[20px] font-light text-[#f4f4f2]">
            No matching projects found.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory("All Projects");
              setSearchQuery("");
            }}
            className="inline-flex items-center rounded-full bg-[#f4f4f2] text-black px-6 py-2.5 text-[13px] font-medium hover:bg-white transition-colors"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => (
              <motion.article
                key={project.slug}
                layout
                initial={{ opacity: 0.4, y: 14, scale: 0.99 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{
                  duration: 0.3,
                  delay: Math.min((idx % 3) * 0.03, 0.09),
                  ease: STUDIO_EASE,
                }}
                className={`${
                  idx === 0 && selectedCategory === "All Projects" && !searchQuery
                    ? "lg:col-span-2"
                    : ""
                } group bg-[#0b0b0b] border border-white/[0.09] hover:border-white/25 rounded-[24px] overflow-hidden flex flex-col justify-between transition-colors`}
              >
                <div>
                  <ProjectSchematic project={project} compact />
                  <div className="p-6 flex flex-col gap-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] tracking-[0.12em] uppercase text-[#f4f4f2]/50">
                        {project.primaryCategoryLabel}
                      </span>
                      <ProjectStatusBadge status={project.status} />
                    </div>
                    <h2 className="text-[24px] font-light tracking-[-0.03em] text-[#f4f4f2]">
                      {project.title}
                    </h2>
                    <p className="text-[14px] font-light leading-[1.6] text-[#f4f4f2]/65 line-clamp-3">
                      {project.shortDescription}
                    </p>
                  </div>
                </div>

                <footer className="px-6 py-4 border-t border-white/[0.07] flex items-center justify-between gap-3">
                  <span className="text-[11px] text-[#f4f4f2]/45 truncate">
                    {project.technologies.slice(0, 3).join(" · ")}
                  </span>
                  <div className="flex items-center gap-3 shrink-0">
                    {project.githubUrl ? (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[11px] tracking-[0.06em] uppercase text-[#f4f4f2]/55 hover:text-[#f4f4f2] transition-colors"
                      >
                        <Code2 size={13} />
                        Code
                      </a>
                    ) : (
                      <span className="text-[10px] tracking-[0.08em] uppercase text-[#f4f4f2]/40">
                        Private
                      </span>
                    )}
                    <Link
                      href={`/projects/${project.slug}`}
                      className="group/link inline-flex items-center gap-1 text-[12px] font-medium text-[#f4f4f2] hover:text-white transition-colors"
                    >
                      Case Study
                      <ArrowUpRight
                        size={14}
                        className="transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                      />
                    </Link>
                  </div>
                </footer>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      )}
    </div>
  );
};

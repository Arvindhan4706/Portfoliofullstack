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
import {
  Reveal,
  ScrollBeamDivider,
  STUDIO_EASE,
} from "@/components/motion/MotionPrimitives";

interface ProjectsExplorerProps {
  title?: string;
  subtitle?: string;
}

export const ProjectsExplorer = ({
  title = "PROJECTS PORTFOLIO",
  subtitle = "Filter across AI systems, full-stack platforms, research prototypes, and client builds — every entry backed by verified repository code.",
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
    <div className="space-y-10">
      {/* Stitch Projects Header */}
      <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-outline-variant pb-8">
        <div className="max-w-2xl space-y-2">
          <span className="font-label text-[11px] tracking-[0.08em] text-tertiary uppercase">
            PORTFOLIO INDEX {"//"} {projects.length} VERIFIED BUILDS
          </span>
          <h1 className="font-display text-5xl sm:text-6xl md:text-[72px] md:leading-[70px] tracking-[0.02em] text-on-surface uppercase">
            {title}
          </h1>
          <p className="font-body text-base text-on-surface-variant">
            {subtitle}
          </p>
        </div>

        <div className="relative w-full lg:w-72 shrink-0">
          <Search
            size={15}
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-on-surface-variant pointer-events-none"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Filter by name or stack..."
            aria-label="Filter projects by name or technology"
            className="w-full rounded-full border border-outline bg-surface-container pl-10 pr-4 py-2.5 text-sm text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:outline-none transition-colors"
          />
        </div>
      </Reveal>

      {/* Category Filter Pills */}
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
              className={`relative inline-flex items-center gap-2 px-4 py-2 rounded-full font-label text-[11px] tracking-[0.08em] uppercase border transition-colors ${
                active
                  ? "text-on-primary border-primary"
                  : "bg-surface-container text-on-surface-variant border-outline-variant hover:border-primary hover:text-on-surface"
              }`}
            >
              {active && (
                <motion.span
                  layoutId="explorer-filter-pill"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  className="absolute inset-0 rounded-full bg-primary -z-0"
                />
              )}
              <span className="relative z-10">{category}</span>
              <span
                className={`relative z-10 font-label text-[10px] px-1.5 py-0.5 rounded-full ${
                  active
                    ? "bg-black/25 text-on-primary"
                    : "bg-surface-container-high text-on-surface-variant"
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      <ScrollBeamDivider />

      {/* Results */}
      {filteredProjects.length === 0 ? (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-lg border border-outline-variant bg-surface-container p-10 text-center space-y-3"
        >
          <p className="font-headline text-lg font-semibold text-on-surface">
            No matching projects found.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory("All Projects");
              setSearchQuery("");
            }}
            className="inline-flex items-center gap-1.5 rounded bg-primary text-on-primary px-5 py-2.5 font-label text-xs uppercase hover:bg-secondary transition-colors"
          >
            Reset Filters
          </button>
        </motion.div>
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
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{
                  duration: 0.28,
                  delay: Math.min((idx % 3) * 0.03, 0.09),
                  ease: STUDIO_EASE,
                }}
                whileHover={{ y: -4 }}
                className={`${
                  idx === 0 && selectedCategory === "All Projects" && !searchQuery
                    ? "lg:col-span-2 border-primary/50"
                    : "border-outline-variant hover:border-primary"
                } group bg-surface-container border rounded-lg overflow-hidden flex flex-col justify-between transition-colors`}
              >
                <div>
                  <ProjectSchematic project={project} compact />
                  <div className="p-6 flex flex-col gap-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-label text-[11px] tracking-[0.08em] text-tertiary uppercase">
                        {project.primaryCategoryLabel}
                      </span>
                      <ProjectStatusBadge status={project.status} />
                    </div>
                    <h2 className="font-headline text-2xl font-bold text-on-surface">
                      {project.title}
                    </h2>
                    <p className="font-body text-[15px] leading-6 text-on-surface-variant line-clamp-3">
                      {project.shortDescription}
                    </p>
                  </div>
                </div>

                <footer className="px-6 py-4 border-t border-outline-variant flex items-center justify-between gap-3">
                  <span className="font-label text-[11px] text-on-surface-variant truncate">
                    {project.technologies.slice(0, 3).join(" · ")}
                  </span>
                  <div className="flex items-center gap-3 shrink-0">
                    {project.githubUrl ? (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-label text-[11px] text-on-surface-variant hover:text-on-surface uppercase transition-colors"
                      >
                        <Code2 size={13} />
                        Code
                      </a>
                    ) : (
                      <span className="font-label text-[10px] text-on-surface-variant uppercase">
                        Private
                      </span>
                    )}
                    <Link
                      href={`/projects/${project.slug}`}
                      className="group/link inline-flex items-center gap-1 font-label text-[12px] tracking-[0.06em] font-semibold text-on-surface uppercase hover:text-tertiary transition-colors"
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

"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ArrowUpRight, Code2, Search } from "lucide-react";
import {
  projects,
  projectCategories,
  type ProjectCategory,
} from "@/data/projects";
import { ProjectStatusBadge } from "@/components/ui/ProjectStatusBadge";
import { ProjectSchematic } from "@/components/visuals/ProjectSchematic";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

interface ProjectsExplorerProps {
  title?: string;
  subtitle?: string;
  compactMode?: boolean;
}

export const ProjectsExplorer = ({
  title = "Complete Project Archive",
  subtitle = "Filter across AI systems, full-stack platforms, research prototypes, and client builds — every entry backed by verified repository code.",
  compactMode = false,
}: ProjectsExplorerProps) => {
  const [selectedCategory, setSelectedCategory] = useState<
    "All Projects" | ProjectCategory
  >("All Projects");
  const [searchQuery, setSearchQuery] = useState("");
  const prefersReduced = usePrefersReducedMotion();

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
      {/* Header + Search */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div className="max-w-2xl">
          <div className="font-mono text-xs uppercase tracking-widest text-emerald-400 mb-3">
            {compactMode ? "03 / Project Catalogue & Filtering" : "Portfolio Index"}
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight mb-3">
            {title}
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground">
            {subtitle}
          </p>
        </div>

        <div className="relative w-full lg:w-72 shrink-0">
          <Search
            size={15}
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Filter by name or stack..."
            aria-label="Filter projects by name or technology"
            className="w-full rounded-full border border-white/12 bg-surface pl-10 pr-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-emerald-500/60 focus:outline-none"
          />
        </div>
      </div>

      {/* Category Filter Pills (Zero Reload) */}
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
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-medium border transition-colors ${
                active
                  ? "bg-emerald-500 text-[#06130e] border-emerald-500 font-semibold"
                  : "bg-surface text-muted-foreground border-white/10 hover:border-white/25 hover:text-foreground"
              }`}
            >
              <span>{category}</span>
              <span
                className={`font-mono text-[10px] px-1.5 py-0.5 rounded-full ${
                  active ? "bg-black/15 text-[#06130e]" : "bg-white/5 text-muted-foreground"
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Results Count */}
      <div className="flex items-center justify-between text-xs font-mono text-muted-foreground border-b border-white/10 pb-3">
        <span>
          Showing {filteredProjects.length} of {projects.length} projects
        </span>
        {searchQuery && (
          <button
            type="button"
            onClick={() => setSearchQuery("")}
            className="text-emerald-400 hover:underline"
          >
            Clear search
          </button>
        )}
      </div>

      {/* Project Rows / Cards */}
      {filteredProjects.length === 0 ? (
        <div className="rounded-2xl border border-white/10 bg-surface p-10 text-center space-y-3">
          <p className="font-display text-lg font-medium">
            No matching projects found.
          </p>
          <p className="text-sm text-muted-foreground">
            Try clearing your search filter or switching back to All Projects.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory("All Projects");
              setSearchQuery("");
            }}
            className="inline-flex items-center gap-1.5 rounded-full bg-foreground text-background px-4 py-2 text-xs font-semibold"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.article
                key={project.slug}
                layout={!prefersReduced}
                initial={prefersReduced ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReduced ? undefined : { opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.22 }}
                className="rounded-2xl border border-white/12 bg-surface p-5 flex flex-col justify-between gap-5 hover:border-white/25 transition-colors"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground truncate">
                      {project.originType}
                    </span>
                    <ProjectStatusBadge status={project.status} />
                  </div>

                  {!compactMode && <ProjectSchematic project={project} compact />}

                  <div>
                    <div className="font-mono text-[11px] text-emerald-400 mb-1">
                      {project.primaryCategoryLabel}
                    </div>
                    <h3 className="font-display text-xl font-bold tracking-tight mb-2">
                      {project.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed line-clamp-3">
                      {project.shortDescription}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {project.technologies.slice(0, 5).map((tech) => (
                      <span
                        key={tech}
                        className="font-mono text-[10px] px-2 py-0.5 rounded bg-white/[0.04] border border-white/10 text-foreground/80"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-3 border-t border-white/10 flex flex-wrap items-center justify-between gap-2">
                  <Link
                    href={`/projects/${project.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-foreground hover:text-emerald-400 transition-colors"
                  >
                    Case Study
                    <ArrowRight size={13} />
                  </Link>
                  <div className="flex items-center gap-3">
                    {project.githubUrl ? (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-colors"
                      >
                        <Code2 size={13} />
                        Code
                      </a>
                    ) : (
                      <span className="font-mono text-[10px] text-muted-foreground">
                        Private
                      </span>
                    )}
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs text-emerald-400 hover:text-emerald-300 transition-colors"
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
        </div>
      )}
    </div>
  );
};

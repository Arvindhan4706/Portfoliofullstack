"use client";

import { useState, useMemo, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, ArrowRight, X } from "lucide-react";
import {
  projects,
  type Project,
  type ProjectCategory,
} from "@/data/projects";
import { ProjectSchematic } from "@/components/visuals/ProjectSchematic";
import {
  Reveal,
  ScrollBeamDivider,
  STUDIO_EASE,
} from "@/components/motion/MotionPrimitives";

const filterTabs: {
  label: string;
  value: "all" | ProjectCategory;
}[] = [
  { label: "All", value: "all" },
  { label: "AI & ML", value: "Artificial Intelligence & Machine Learning" },
  { label: "Full-Stack", value: "Full-Stack Development" },
  { label: "Web Apps", value: "Web Applications" },
  { label: "Research", value: "Research & Innovation" },
  { label: "Client", value: "Client & Organizational Projects" },
];

export const FeaturedWork = () => {
  const [selected, setSelected] = useState<"all" | ProjectCategory>("all");
  const [modalProject, setModalProject] = useState<Project | null>(null);

  const visibleProjects = useMemo(() => {
    if (selected === "all") return projects;
    return projects.filter((p) => p.categories.includes(selected));
  }, [selected]);

  useEffect(() => {
    if (!modalProject) return;
    const onEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") setModalProject(null);
    };
    window.addEventListener("keydown", onEscape);
    return () => window.removeEventListener("keydown", onEscape);
  }, [modalProject]);

  return (
    <section
      id="featured-work"
      className="py-24 border-b border-outline-variant"
    >
      <div className="max-w-7xl mx-auto px-6 flex flex-col gap-8">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="flex flex-col gap-1">
            <span className="font-label text-[11px] leading-[16px] tracking-[0.08em] font-medium text-on-primary-container uppercase">
              SELECTED WORK {"//"} {projects.length} VERIFIED BUILDS
            </span>
            <h2 className="font-display text-[36px] leading-[38px] md:text-[64px] md:leading-[64px] tracking-[0.02em] text-on-surface uppercase">
              FEATURED PROJECTS
            </h2>
          </div>

          <div
            className="flex flex-wrap items-center gap-2"
            role="group"
            aria-label="Filter projects by category"
          >
            {filterTabs.map((tab) => {
              const active = selected === tab.value;
              return (
                <button
                  key={tab.label}
                  type="button"
                  onClick={() => setSelected(tab.value)}
                  aria-pressed={active}
                  className={`relative px-4 py-2 rounded-full font-label text-[11px] leading-[16px] tracking-[0.08em] font-medium uppercase border transition-colors ${
                    active
                      ? "text-on-primary border-primary"
                      : "bg-surface-container text-on-surface-variant border-outline-variant hover:border-primary hover:text-on-surface"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="featured-filter-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-primary -z-0"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </Reveal>

        <ScrollBeamDivider />

        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch"
        >
          <AnimatePresence mode="popLayout">
            {visibleProjects.map((project, idx) => {
              const isHeroSpan = idx === 0 && selected === "all";
              const isTopRow = idx < 2 && selected === "all";
              return (
                <motion.article
                  key={project.slug}
                  layout
                  initial={{ opacity: 0.4, y: 14, scale: 0.99 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{
                    duration: 0.28,
                    delay: Math.min((idx % 3) * 0.035, 0.1),
                    ease: STUDIO_EASE,
                  }}
                  whileHover={{ y: -4 }}
                  className={`${
                    isHeroSpan ? "lg:col-span-2" : ""
                  } group bg-surface-container border border-outline-variant rounded-lg overflow-hidden flex flex-col justify-between hover:border-primary transition-colors`}
                >
                  <div>
                    <ProjectSchematic
                      project={project}
                      heightClass={isTopRow ? "h-64" : "h-52"}
                    />
                    <div className="p-6 flex flex-col gap-2">
                      <span
                        className={`font-label text-[11px] leading-[16px] tracking-[0.08em] font-medium uppercase ${
                          idx % 2 === 0
                            ? "text-tertiary"
                            : "text-on-primary-container"
                        }`}
                      >
                        {project.primaryCategoryLabel}
                      </span>
                      <h3 className="font-headline text-[24px] leading-[30px] tracking-[-0.01em] font-bold text-on-surface">
                        {project.title}
                      </h3>
                      <p className="font-body text-[15px] leading-[24px] text-on-surface-variant line-clamp-2">
                        {project.shortDescription}
                      </p>
                    </div>
                  </div>

                  <footer className="px-6 py-4 border-t border-outline-variant flex items-center justify-between gap-2">
                    <span className="font-label text-[11px] leading-[16px] tracking-[0.08em] text-on-surface-variant truncate">
                      {project.technologies.slice(0, 3).join(" · ")}
                    </span>
                    <button
                      type="button"
                      onClick={() => setModalProject(project)}
                      className="inline-flex items-center gap-1 font-label text-[13px] leading-[18px] tracking-[0.06em] font-semibold text-on-surface uppercase hover:text-tertiary shrink-0 group/btn transition-colors"
                    >
                      <span>View Project</span>
                      <ArrowUpRight
                        size={16}
                        aria-hidden="true"
                        className="transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
                      />
                    </button>
                  </footer>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>

        <div className="flex justify-end">
          <Link
            href="/projects"
            className="group inline-flex items-center gap-2 font-label text-[12px] tracking-[0.08em] uppercase text-on-primary-container hover:text-primary transition-colors"
          >
            <span>Browse All {projects.length} Projects</span>
            <ArrowRight
              size={15}
              className="transition-transform duration-200 group-hover:translate-x-1"
            />
          </Link>
        </div>
      </div>

      {/* Interactive Project Modal (Stitch Dialog) */}
      <AnimatePresence>
        {modalProject && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-project-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 bg-surface/85 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setModalProject(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ duration: 0.26, ease: STUDIO_EASE }}
              className="bg-surface-container border border-outline rounded-lg p-8 text-on-surface max-w-lg w-full shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <header className="flex items-start justify-between gap-4 mb-4">
                <div>
                  <h2
                    id="modal-project-title"
                    className="font-headline text-[24px] leading-[30px] font-bold text-on-surface"
                  >
                    {modalProject.title}
                  </h2>
                  <p className="font-label text-[11px] tracking-[0.08em] text-tertiary uppercase mt-1">
                    {modalProject.primaryCategoryLabel} · {modalProject.status}
                  </p>
                </div>
                <button
                  type="button"
                  aria-label="Close dialog"
                  onClick={() => setModalProject(null)}
                  className="p-1 rounded text-on-surface-variant hover:text-on-surface transition-colors"
                >
                  <X size={20} />
                </button>
              </header>

              <div className="flex flex-col gap-4 mb-6">
                <p className="font-body text-[15px] leading-[24px] text-on-surface-variant">
                  {modalProject.shortDescription}
                </p>
                <div className="bg-surface-container-low border border-outline-variant rounded p-4">
                  <span className="font-label text-[10px] tracking-[0.1em] text-on-primary-container uppercase block mb-1">
                    STACK
                  </span>
                  <span className="font-label text-[11px] tracking-[0.08em] text-on-surface">
                    {modalProject.technologies.join(" · ")}
                  </span>
                </div>
              </div>

              <footer className="flex items-center justify-end gap-4 border-t border-outline-variant pt-4">
                <button
                  type="button"
                  onClick={() => setModalProject(null)}
                  className="px-4 py-2 rounded border border-outline text-on-surface-variant hover:text-on-surface font-label text-[13px] tracking-[0.06em] uppercase transition-colors"
                >
                  Close
                </button>
                <Link
                  href={`/projects/${modalProject.slug}`}
                  onClick={() => setModalProject(null)}
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded bg-primary text-on-primary font-label text-[13px] tracking-[0.06em] font-semibold uppercase hover:bg-secondary transition-colors"
                >
                  <span>Open Case Study</span>
                  <ArrowUpRight size={15} />
                </Link>
              </footer>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

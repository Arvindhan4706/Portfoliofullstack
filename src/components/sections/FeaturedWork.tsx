"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Code2, CheckCircle2 } from "lucide-react";
import { featuredProjects, projects, type Project } from "@/data/projects";
import { ProjectSchematic } from "@/components/visuals/ProjectSchematic";
import { ProjectStatusBadge } from "@/components/ui/ProjectStatusBadge";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

function ProjectActions({ project }: { project: Project }) {
  return (
    <div className="flex flex-wrap items-center gap-3 pt-2">
      <Link
        href={`/projects/${project.slug}`}
        className="inline-flex items-center gap-1.5 bg-foreground text-background px-4 py-2 rounded-full text-xs font-semibold hover:bg-foreground/90 transition-colors"
      >
        Case Study
        <ArrowRight size={14} />
      </Link>
      {project.githubUrl ? (
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 border border-white/15 bg-surface-elevated px-4 py-2 rounded-full text-xs font-medium text-foreground hover:border-white/30 transition-colors"
        >
          <Code2 size={14} className="text-emerald-400" />
          GitHub
        </a>
      ) : (
        <span className="font-mono text-[11px] text-muted-foreground px-2">
          Private Repo
        </span>
      )}
      {project.liveUrl ? (
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 border border-emerald-500/35 bg-emerald-500/10 px-4 py-2 rounded-full text-xs font-medium text-emerald-300 hover:bg-emerald-500/20 transition-colors"
        >
          Live Demo
          <ArrowUpRight size={14} />
        </a>
      ) : (
        <span className="font-mono text-[11px] text-muted-foreground px-2">
          {project.status}
        </span>
      )}
    </div>
  );
}

function TechTags({ technologies, limit = 6 }: { technologies: string[]; limit?: number }) {
  const visible = technologies.slice(0, limit);
  const overflow = technologies.length - visible.length;
  return (
    <div className="flex flex-wrap gap-1.5">
      {visible.map((tech) => (
        <span
          key={tech}
          className="font-mono text-[11px] px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/10 text-foreground/85"
        >
          {tech}
        </span>
      ))}
      {overflow > 0 && (
        <span className="font-mono text-[11px] px-2 py-1 text-muted-foreground">
          +{overflow}
        </span>
      )}
    </div>
  );
}

export const FeaturedWork = () => {
  const prefersReduced = usePrefersReducedMotion();

  const [flagship, cyber, voice, voyage, astro, mecelfab, nritya, veda] =
    featuredProjects;

  const reveal = (delay = 0) =>
    prefersReduced
      ? {}
      : {
          initial: { opacity: 0, y: 20 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, margin: "-70px" },
          transition: { duration: 0.5, delay },
        };

  return (
    <section
      id="featured-work"
      className="py-24 lg:py-32 border-b border-white/10"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <div className="font-mono text-xs uppercase tracking-widest text-emerald-400 mb-3">
              02 / Featured Engineering Work
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-4">
              Selected Systems &amp; Products
            </h2>
            <p className="text-base sm:text-lg text-muted-foreground">
              Eight flagship builds spanning AI code intelligence, audio
              anti-spoofing, cybersecurity, MLOps, simulated bio-telemetry, and
              production full-stack platforms.
            </p>
          </div>
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 text-sm font-medium text-emerald-400 hover:text-emerald-300 transition-colors shrink-0"
          >
            Browse all {projects.length} verified projects
            <ArrowRight size={15} />
          </Link>
        </div>

        <div className="space-y-12">
          {/* 01: Flagship Full-Width Editorial Showcase (CodeMind) */}
          {flagship && (
            <motion.article
              {...reveal(0)}
              className="rounded-2xl border border-white/12 bg-surface p-6 sm:p-8 lg:p-10"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
                <div className="lg:col-span-6 space-y-5">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="font-mono text-[11px] text-emerald-400">
                      01 // FLAGSHIP SYSTEM
                    </span>
                    <ProjectStatusBadge status={flagship.status} />
                    <span className="font-mono text-[11px] text-muted-foreground">
                      {flagship.originType}
                    </span>
                  </div>

                  <div>
                    <p className="font-mono text-xs text-muted-foreground mb-1">
                      {flagship.primaryCategoryLabel}
                    </p>
                    <h3 className="font-display text-3xl sm:text-4xl font-bold tracking-tight mb-3">
                      {flagship.title}
                    </h3>
                    <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                      {flagship.shortDescription}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-white/10 text-xs sm:text-sm">
                    <div>
                      <span className="font-mono text-[10px] uppercase tracking-wider text-brass block mb-1">
                        Problem Solved
                      </span>
                      <p className="text-muted-foreground leading-relaxed">
                        {flagship.problem}
                      </p>
                    </div>
                    <div>
                      <span className="font-mono text-[10px] uppercase tracking-wider text-emerald-400 block mb-1">
                        My Contribution
                      </span>
                      <p className="text-muted-foreground leading-relaxed">
                        {flagship.contribution}
                      </p>
                    </div>
                  </div>

                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-foreground/85">
                    {flagship.capabilities.slice(0, 4).map((cap) => (
                      <li key={cap} className="flex items-start gap-2">
                        <CheckCircle2
                          size={14}
                          className="text-emerald-400 shrink-0 mt-0.5"
                        />
                        <span>{cap}</span>
                      </li>
                    ))}
                  </ul>

                  <TechTags technologies={flagship.technologies} limit={7} />
                  <ProjectActions project={flagship} />
                </div>

                <div className="lg:col-span-6 space-y-4">
                  <ProjectSchematic project={flagship} />
                  <div className="rounded-xl border border-white/10 bg-[#0b0c10] p-4 grid grid-cols-3 gap-3 text-center">
                    <div>
                      <div className="font-display text-lg font-bold text-foreground">
                        8 Layers
                      </div>
                      <div className="font-mono text-[10px] text-muted-foreground">
                        M1–M8 Pipeline
                      </div>
                    </div>
                    <div>
                      <div className="font-display text-lg font-bold text-emerald-400">
                        0.87 F1
                      </div>
                      <div className="font-mono text-[10px] text-muted-foreground">
                        Controlled Impact
                      </div>
                    </div>
                    <div>
                      <div className="font-display text-lg font-bold text-foreground">
                        10 Rules
                      </div>
                      <div className="font-mono text-[10px] text-muted-foreground">
                        Static + Grounded AI
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.article>
          )}

          {/* 02 & 03: Dual Asymmetric Security & Audio AI Panels */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {[cyber, voice].filter(Boolean).map((project, idx) => (
              <motion.article
                key={project.slug}
                {...reveal(idx * 0.08)}
                className="rounded-2xl border border-white/12 bg-surface p-6 sm:p-7 flex flex-col justify-between gap-6"
              >
                <div className="space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-[11px] text-emerald-400">
                      0{idx + 2} {"//"} {project.primaryCategoryLabel.toUpperCase()}
                    </span>
                    <ProjectStatusBadge status={project.status} />
                  </div>

                  <ProjectSchematic project={project} compact />

                  <div>
                    <h3 className="font-display text-2xl font-bold tracking-tight mb-2">
                      {project.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                      {project.shortDescription}
                    </p>
                    <div className="space-y-2 text-xs border-l-2 border-emerald-500/35 pl-3.5">
                      <p className="text-muted-foreground">
                        <strong className="text-foreground">Problem:</strong>{" "}
                        {project.problem}
                      </p>
                      <p className="text-muted-foreground">
                        <strong className="text-foreground">Contribution:</strong>{" "}
                        {project.contribution}
                      </p>
                    </div>
                  </div>

                  <ul className="space-y-1.5 text-xs text-foreground/85">
                    {project.capabilities.slice(0, 3).map((cap) => (
                      <li key={cap} className="flex items-start gap-2">
                        <CheckCircle2
                          size={13}
                          className="text-emerald-400 shrink-0 mt-0.5"
                        />
                        <span>{cap}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-4 pt-3 border-t border-white/10">
                  <TechTags technologies={project.technologies} limit={6} />
                  <ProjectActions project={project} />
                </div>
              </motion.article>
            ))}
          </div>

          {/* 04 & 05: Horizontal Split Rows (Voyage AI & AstroHealth) */}
          <div className="divide-y divide-white/10 border-y border-white/10">
            {[voyage, astro].filter(Boolean).map((project, idx) => (
              <motion.article
                key={project.slug}
                {...reveal(0.05)}
                className="py-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
              >
                <div
                  className={`lg:col-span-5 ${
                    idx % 2 === 1 ? "lg:order-2" : ""
                  }`}
                >
                  <ProjectSchematic project={project} />
                </div>
                <div
                  className={`lg:col-span-7 space-y-4 ${
                    idx % 2 === 1 ? "lg:order-1" : ""
                  }`}
                >
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="font-mono text-[11px] text-brass">
                      0{idx + 4} {"//"} {project.originType.toUpperCase()}
                    </span>
                    <ProjectStatusBadge status={project.status} />
                    <span className="font-mono text-[11px] text-muted-foreground">
                      {project.primaryCategoryLabel}
                    </span>
                  </div>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight">
                    {project.title}
                  </h3>
                  <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                    {project.shortDescription}
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                    <div className="rounded-lg bg-surface p-3.5 border border-white/10">
                      <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground block mb-1">
                        Problem
                      </span>
                      <p className="text-foreground/85 leading-relaxed">
                        {project.problem}
                      </p>
                    </div>
                    <div className="rounded-lg bg-surface p-3.5 border border-white/10">
                      <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground block mb-1">
                        Contribution
                      </span>
                      <p className="text-foreground/85 leading-relaxed">
                        {project.contribution}
                      </p>
                    </div>
                  </div>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs text-foreground/85">
                    {project.capabilities.slice(0, 4).map((cap) => (
                      <li key={cap} className="flex items-start gap-2">
                        <CheckCircle2
                          size={13}
                          className="text-emerald-400 shrink-0 mt-0.5"
                        />
                        <span>{cap}</span>
                      </li>
                    ))}
                  </ul>
                  <TechTags technologies={project.technologies} limit={6} />
                  <ProjectActions project={project} />
                </div>
              </motion.article>
            ))}
          </div>

          {/* 06: Production Client Spotlight (MECELFAB) */}
          {mecelfab && (
            <motion.article
              {...reveal(0)}
              className="rounded-2xl border border-white/12 bg-surface p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
            >
              <div className="lg:col-span-6 space-y-4">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="font-mono text-[11px] text-brass">
                    06 // PRODUCTION CLIENT PLATFORM
                  </span>
                  <ProjectStatusBadge status={mecelfab.status} />
                </div>
                <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight">
                  {mecelfab.title}
                </h3>
                <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                  {mecelfab.shortDescription}
                </p>
                <div className="space-y-2 text-xs text-muted-foreground border-l-2 border-brass/50 pl-3.5">
                  <p>
                    <strong className="text-foreground">Problem:</strong>{" "}
                    {mecelfab.problem}
                  </p>
                  <p>
                    <strong className="text-foreground">Contribution:</strong>{" "}
                    {mecelfab.contribution}
                  </p>
                </div>
                <ul className="space-y-1.5 text-xs text-foreground/85">
                  {mecelfab.capabilities.slice(0, 4).map((cap) => (
                    <li key={cap} className="flex items-start gap-2">
                      <CheckCircle2
                        size={13}
                        className="text-emerald-400 shrink-0 mt-0.5"
                      />
                      <span>{cap}</span>
                    </li>
                  ))}
                </ul>
                <TechTags technologies={mecelfab.technologies} limit={6} />
                <ProjectActions project={mecelfab} />
              </div>
              <div className="lg:col-span-6">
                <ProjectSchematic project={mecelfab} />
              </div>
            </motion.article>
          )}

          {/* 07 & 08: Dual Product Builds (Nritya Laya & Veda Aura) */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {[nritya, veda].filter(Boolean).map((project, idx) => (
              <motion.article
                key={project.slug}
                {...reveal(idx * 0.08)}
                className="rounded-2xl border border-white/12 bg-surface p-6 sm:p-7 flex flex-col justify-between gap-5"
              >
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-[11px] text-muted-foreground">
                      0{idx + 7} {"//"} {project.primaryCategoryLabel.toUpperCase()}
                    </span>
                    <ProjectStatusBadge status={project.status} />
                  </div>
                  <ProjectSchematic project={project} compact />
                  <h3 className="font-display text-2xl font-bold tracking-tight">
                    {project.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {project.shortDescription}
                  </p>
                  <div className="text-xs text-muted-foreground space-y-1.5">
                    <p>
                      <strong className="text-foreground">Problem:</strong>{" "}
                      {project.problem}
                    </p>
                    <p>
                      <strong className="text-foreground">Contribution:</strong>{" "}
                      {project.contribution}
                    </p>
                  </div>
                  <ul className="space-y-1.5 text-xs text-foreground/85">
                    {project.capabilities.slice(0, 3).map((cap) => (
                      <li key={cap} className="flex items-start gap-2">
                        <CheckCircle2
                          size={13}
                          className="text-emerald-400 shrink-0 mt-0.5"
                        />
                        <span>{cap}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-4 pt-3 border-t border-white/10">
                  <TechTags technologies={project.technologies} limit={6} />
                  <ProjectActions project={project} />
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ArrowUpRight, LayoutGrid, List, Pause, Play, Search } from "lucide-react";
import {
  projects,
  projectCategories,
  type ProjectCategory,
} from "@/data/projects";
import { ProjectStatusBadge } from "@/components/ui/ProjectStatusBadge";
import { ProjectSchematic } from "@/components/visuals/ProjectSchematic";
import { Reveal, RollText, STUDIO_EASE } from "@/components/motion/MotionPrimitives";

const caseStudyStructure = [
  { num: "01", title: "The Challenge", desc: "What needed to change?" },
  { num: "02", title: "The Idea", desc: "What direction did we take?" },
  { num: "03", title: "The Experience", desc: "What did we design and build?" },
  { num: "04", title: "The Details", desc: "What made the project different?" },
  { num: "05", title: "The Result", desc: "What changed after launch?" },
];

const cardBackdrops = [
  "bg-gradient-to-br from-[#0e3f52] via-[#13536b] to-[#08222e]",
  "bg-gradient-to-br from-[#2a2724] via-[#1e1b18] to-[#0f0e0d]",
  "bg-gradient-to-br from-[#a34d1d] via-[#d96c2a] to-[#5e290c]",
  "bg-gradient-to-br from-[#6b0d14] via-[#a6121f] to-[#2e0508]",
  "bg-gradient-to-br from-[#1f4d2e] via-[#347a43] to-[#0d2415]",
  "bg-gradient-to-br from-[#1d3e6e] via-[#2b62a8] to-[#0e1f38]",
];

export const ProjectsExplorer = () => {
  const [selectedCategory, setSelectedCategory] = useState<
    "All Projects" | ProjectCategory
  >("All Projects");
  const [searchQuery, setSearchQuery] = useState("");
  const [viewMode, setViewMode] = useState<"showcase" | "grid">("showcase");
  const [tickerPaused, setTickerPaused] = useState(false);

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

  const leadProject = filteredProjects[0];
  const restProjects = filteredProjects.slice(1);

  return (
    <div className="flex-1">
      {/* S1 — Dark Hero matching reference.mp4 Sheet 8 */}
      <section
        data-chapter="dark"
        data-tone="dark"
        className="relative bg-transparent text-[var(--ink)] pt-36 pb-24 md:pt-44 md:pb-32 text-center transition-colors duration-500"
      >
        <div className="max-w-5xl mx-auto px-6 space-y-6 flex flex-col items-center">
          <Reveal>
            <span className="pill-label">The Work</span>
          </Reveal>
          <Reveal delay={0.04}>
            <h1 className="text-[44px] sm:text-[64px] md:text-[84px] font-light leading-[0.98] tracking-[-0.05em]">
              We could tell you we&apos;re different.
              <br />
              <span className="text-[#f4f4f2]/55">
                But we&apos;d rather show you.
              </span>
            </h1>
          </Reveal>
          <Reveal delay={0.08} className="flex flex-wrap justify-center gap-3 pt-4">
            <Link
              href="/contact"
              className="group inline-flex items-center gap-2 rounded-full bg-[#f4f4f2] text-black px-7 py-3.5 text-[14px] font-medium hover:bg-white transition-transform hover:scale-[1.02]"
            >
              <RollText>Start a Project</RollText>
            </Link>
            <a
              href="#selected-work"
              className="group inline-flex items-center gap-2 rounded-full border border-white/[0.16] px-7 py-3.5 text-[14px] text-[#f4f4f2] hover:border-white/35 transition-colors"
            >
              <RollText>See the projects</RollText>
            </a>
          </Reveal>
        </div>

        {/* Horizontal project-name marquee ticker + PAUSE MOTION toggle (reference.mp4 Sheet 8) */}
        <div className="mt-16 border-t border-b border-white/[0.08] py-3.5 flex items-center gap-4 px-6 md:px-12">
          <div className="flex-1 overflow-hidden ts-marquee-mask">
            <div
              className="flex w-max animate-marquee-left items-center"
              style={{
                animationPlayState: tickerPaused ? "paused" : "running",
                animationDuration: "42s",
              }}
            >
              {[...projects, ...projects].map((p, idx) => (
                <Link
                  key={`${p.slug}-${idx}`}
                  href={`/projects/${p.slug}`}
                  className="text-[12px] md:text-[13px] font-light tracking-[0.04em] text-[#f4f4f2]/55 hover:text-[#f4f4f2] px-5 whitespace-nowrap transition-colors"
                >
                  {p.title}
                </Link>
              ))}
            </div>
          </div>
          <button
            type="button"
            onClick={() => setTickerPaused((p) => !p)}
            className="shrink-0 inline-flex items-center gap-1.5 rounded-[8px] border border-white/[0.14] bg-[#0e0e0e] px-3 py-1.5 text-[10px] font-medium tracking-[0.12em] uppercase text-[#f4f4f2]/80 hover:border-white/35 transition-colors"
          >
            {tickerPaused ? <Play size={10} /> : <Pause size={10} />}
            <span>{tickerPaused ? "Play Motion" : "Pause Motion"}</span>
          </button>
        </div>
      </section>

      {/* S2 — Light Transition Strip (reference.mp4 Sheet 8) */}
      <section
        data-chapter="light"
        data-tone="light"
        className="bg-transparent text-[var(--ink)] py-20 md:py-28 border-b border-black/[0.08] transition-colors duration-500"
      >
        <div className="max-w-[1344px] mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <h2 className="lg:col-span-6 text-[36px] sm:text-[48px] md:text-[56px] font-light leading-[1.04] tracking-[-0.045em]">
            Every project starts with a different challenge.
          </h2>
          <div className="lg:col-span-6 space-y-5 divide-y divide-black/[0.08]">
            {[
              { n: "01", t: "Some need a complete digital transformation." },
              { n: "02", t: "Some need a better way to sell." },
              { n: "03", t: "Some need to explain something complicated." },
              { n: "04", t: "Some simply need to be seen differently." },
            ].map((row) => (
              <div key={row.n} className="pt-4 flex items-baseline gap-4 text-[18px] font-light text-[#0b0b0b]/82">
                <span className="text-[11px] tabular-nums text-[#0b0b0b]/45">{row.n}</span>
                <span>{row.t}</span>
              </div>
            ))}
            <div className="pt-5 text-[24px] font-light tracking-[-0.025em]">
              There is no single formula.
            </div>
          </div>
        </div>
      </section>

      {/* S3 — Dark Selected Work + Sticky Filter Bar + Vibrant Monitor Showcase Cards (reference.mp4 Sheet 9) */}
      <section
        id="selected-work"
        data-chapter="dark"
        data-tone="dark"
        className="scroll-mt-24 bg-transparent text-[var(--ink)] py-24 md:py-32 transition-colors duration-500"
      >
        <div className="max-w-[1344px] mx-auto px-6 md:px-12 space-y-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-2">
              <h2 className="text-[36px] md:text-[48px] font-light tracking-[-0.04em]">
                Selected Work
              </h2>
              <p className="text-[11px] uppercase tracking-[0.16em] text-[#f4f4f2]/45">
                {filteredProjects.length} of {projects.length} verified builds
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <div className="relative sm:w-64">
                <Search
                  size={14}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-[#f4f4f2]/45 pointer-events-none"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search projects..."
                  className="w-full rounded-full border border-white/[0.14] bg-[#0e0e0e] pl-10 pr-4 py-2.5 text-[13px] text-[#f4f4f2] placeholder:text-[#f4f4f2]/40 focus:border-white/40 focus:outline-none"
                />
              </div>

              <div className="inline-flex rounded-full border border-white/[0.14] bg-[#0e0e0e] p-1">
                <button
                  type="button"
                  onClick={() => setViewMode("showcase")}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[12px] transition-colors ${
                    viewMode === "showcase" ? "bg-[#f4f4f2] text-black font-medium" : "text-[#f4f4f2]/65"
                  }`}
                >
                  <List size={12} /> Showcase
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode("grid")}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[12px] transition-colors ${
                    viewMode === "grid" ? "bg-[#f4f4f2] text-black font-medium" : "text-[#f4f4f2]/65"
                  }`}
                >
                  <LayoutGrid size={12} /> Grid
                </button>
              </div>
            </div>
          </div>

          {/* Sticky Browse By Category Bar positioned cleanly below the floating navbar */}
          <div className="sticky top-[84px] z-30 bg-black/92 backdrop-blur-xl py-3.5 -mx-6 px-6 md:-mx-12 md:px-12 border-y border-white/[0.08] space-y-2.5">
            <span className="block text-[9.5px] tracking-[0.18em] uppercase text-[#f4f4f2]/40">
              Browse by category
            </span>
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
                    className={`relative inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-[12px] border transition-colors ${
                      active ? "text-black border-[#f4f4f2] font-medium" : "bg-[#0d0d0d] text-[#f4f4f2]/72 border-white/[0.12] hover:border-white/30"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="work-filter-pill"
                        transition={{ type: "spring", stiffness: 420, damping: 34 }}
                        className="absolute inset-0 rounded-full bg-[#f4f4f2] -z-0"
                      />
                    )}
                    <span className="relative z-10">{category}</span>
                    <span className={`relative z-10 text-[10px] tabular-nums ${active ? "text-black/60" : "text-[#f4f4f2]/45"}`}>
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {filteredProjects.length === 0 ? (
            <div className="rounded-[24px] border border-white/[0.1] bg-[#0b0b0b] p-14 text-center space-y-4">
              <p className="text-[20px] font-light">No matching projects found.</p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory("All Projects");
                  setSearchQuery("");
                }}
                className="rounded-full bg-[#f4f4f2] text-black px-6 py-2.5 text-[13px] font-medium"
              >
                Reset Filters
              </button>
            </div>
          ) : viewMode === "showcase" ? (
            <div className="space-y-10">
              {/* Lead full-width framed monitor showcase card */}
              {leadProject && (
                <article className="space-y-4">
                  <Link
                    href={`/projects/${leadProject.slug}`}
                    data-cursor="View Case Study"
                    className={`group block rounded-[24px] ${cardBackdrops[0]} p-6 sm:p-10 md:p-14 border border-white/[0.1]`}
                  >
                    <div className="max-w-4xl mx-auto">
                      <div className="rounded-t-[16px] border-t-[8px] border-x-[8px] border-[#18181b] bg-[#18181b] overflow-hidden shadow-[0_32px_70px_rgba(0,0,0,0.68)]">
                        <ProjectSchematic project={leadProject} priority />
                      </div>
                      {/* Minimal monitor chin bar */}
                      <div className="h-5 rounded-b-[14px] bg-gradient-to-b from-[#232326] to-[#111113] border-t border-white/[0.08] flex items-center justify-center">
                        <span className="w-10 h-1 rounded-full bg-white/15" />
                      </div>
                      <div className="mx-auto w-28 h-2 rounded-b-lg bg-gradient-to-b from-black/55 to-transparent blur-[2px]" />
                    </div>
                  </Link>
                  <div className="flex flex-wrap items-center justify-between gap-4 px-1">
                    <div>
                      <h3 className="text-[24px] font-light tracking-[-0.025em]">
                        {leadProject.title}
                      </h3>
                      <p className="text-[12px] text-[#f4f4f2]/52 mt-0.5">
                        {leadProject.primaryCategoryLabel} · {leadProject.technologies.slice(0, 3).join(" · ")}
                      </p>
                    </div>
                    <div className="flex items-center gap-4">
                      <ProjectStatusBadge status={leadProject.status} />
                      <Link
                        href={`/projects/${leadProject.slug}`}
                        className="inline-flex items-center gap-1.5 text-[12px] text-[#f4f4f2] hover:opacity-75"
                      >
                        View Case Study <ArrowRight size={13} />
                      </Link>
                    </div>
                  </div>
                </article>
              )}

              {/* 2-Column framed vibrant backdrop monitor cards (Sheet 9) */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {restProjects.map((project, idx) => (
                  <article key={project.slug} className="space-y-3.5">
                    <Link
                      href={`/projects/${project.slug}`}
                      data-cursor="View Case Study"
                      className={`group block rounded-[20px] ${cardBackdrops[(idx + 1) % cardBackdrops.length]} p-5 sm:p-8 border border-white/[0.1]`}
                    >
                      <div className="rounded-t-[12px] border-t-[6px] border-x-[6px] border-[#18181b] bg-[#18181b] overflow-hidden shadow-[0_24px_50px_rgba(0,0,0,0.6)]">
                        <ProjectSchematic project={project} compact />
                      </div>
                      <div className="h-4 rounded-b-[10px] bg-gradient-to-b from-[#232326] to-[#111113] border-t border-white/[0.08] flex items-center justify-center">
                        <span className="w-7 h-0.5 rounded-full bg-white/15" />
                      </div>
                    </Link>
                    <div className="flex items-center justify-between gap-4 px-1">
                      <div className="min-w-0">
                        <h3 className="text-[20px] font-light tracking-[-0.02em] truncate">
                          {project.title}
                        </h3>
                        <p className="text-[11px] text-[#f4f4f2]/50 truncate">
                          {project.primaryCategoryLabel}
                        </p>
                      </div>
                      <Link
                        href={`/projects/${project.slug}`}
                        className="inline-flex items-center gap-1 text-[12px] text-[#f4f4f2]/85 hover:text-white shrink-0"
                      >
                        View Case Study <ArrowRight size={12} />
                      </Link>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          ) : (
            <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <AnimatePresence mode="popLayout">
                {filteredProjects.map((project, idx) => (
                  <motion.article
                    key={project.slug}
                    layout
                    initial={{ opacity: 0.45, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.28, delay: Math.min((idx % 3) * 0.025, 0.08), ease: STUDIO_EASE }}
                    className="group bg-[#0b0b0b] border border-white/[0.1] hover:border-white/25 rounded-[22px] overflow-hidden flex flex-col justify-between"
                  >
                    <div>
                      <ProjectSchematic project={project} compact />
                      <div className="p-6 space-y-2.5">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[10px] uppercase tracking-[0.12em] text-[#f4f4f2]/48">
                            {project.primaryCategoryLabel}
                          </span>
                          <ProjectStatusBadge status={project.status} />
                        </div>
                        <h3 className="text-[22px] font-light tracking-[-0.025em]">{project.title}</h3>
                        <p className="text-[13px] font-light text-[#f4f4f2]/62 line-clamp-2">
                          {project.shortDescription}
                        </p>
                      </div>
                    </div>
                    <footer className="px-6 py-4 border-t border-white/[0.08] flex items-center justify-between">
                      <span className="text-[11px] text-[#f4f4f2]/45 truncate">
                        {project.technologies.slice(0, 2).join(" · ")}
                      </span>
                      <Link
                        href={`/projects/${project.slug}`}
                        className="inline-flex items-center gap-1 text-[12px] font-medium text-[#f4f4f2]"
                      >
                        Case Study <ArrowUpRight size={13} />
                      </Link>
                    </footer>
                  </motion.article>
                ))}
              </AnimatePresence>
            </motion.div>
          )}
        </div>
      </section>

      {/* S4 — 5-Column Giant Numbered Case Study Structure + Closing CTA (reference.mp4 Sheet 9) */}
      <section
        data-chapter="dark"
        data-tone="dark"
        className="bg-black text-[#f4f4f2] py-20 md:py-28 border-t border-white/[0.08]"
      >
        <div className="max-w-[1344px] mx-auto px-6 md:px-12 space-y-20">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            {caseStudyStructure.map((item) => (
              <div
                key={item.num}
                className="rounded-[20px] border border-white/[0.1] bg-[#0a0a0a] p-6 min-h-[240px] flex flex-col justify-between"
              >
                <div className="space-y-2">
                  <div className="text-[18px] font-light tracking-[-0.02em]">{item.title}</div>
                  <p className="text-[12px] font-light text-[#f4f4f2]/52">{item.desc}</p>
                </div>
                <div className="text-[52px] font-light leading-none tracking-[-0.04em] text-white/[0.14] tabular-nums">
                  {item.num}
                </div>
              </div>
            ))}
          </div>

          <div className="text-center flex flex-col items-center gap-4 py-8">
            <h2 className="text-[40px] sm:text-[56px] font-light leading-[1.04] tracking-[-0.045em]">
              Have something in mind?
            </h2>
            <p className="text-[15px] font-light text-[#f4f4f2]/58">
              Your project could be next.
            </p>
            <Link
              href="/contact"
              className="group mt-2 inline-flex items-center gap-2 rounded-full bg-[#f4f4f2] text-black px-8 py-3.5 text-[14px] font-medium hover:bg-white transition-transform hover:scale-[1.02]"
            >
              <RollText>Start a Project</RollText>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

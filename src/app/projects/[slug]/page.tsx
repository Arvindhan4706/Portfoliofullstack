import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Code2,
  Cpu,
  FlaskConical,
  Layers,
  ShieldAlert,
  Target,
  Wrench,
} from "lucide-react";
import { getProjectBySlug, projects } from "@/data/projects";
import { ProjectStatusBadge } from "@/components/ui/ProjectStatusBadge";
import { ProjectSchematic } from "@/components/visuals/ProjectSchematic";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return {
      title: "Project Not Found",
    };
  }

  return {
    title: `${project.title} — Case Study`,
    description: project.shortDescription,
  };
}

export default async function ProjectCaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const currentIndex = projects.findIndex((p) => p.slug === project.slug);
  const prevProject = currentIndex > 0 ? projects[currentIndex - 1] : null;
  const nextProject =
    currentIndex < projects.length - 1 ? projects[currentIndex + 1] : null;

  const { caseStudy } = project;

  return (
    <article className="pt-28 pb-24 lg:pt-36 lg:pb-32">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-16">
        {/* Top Breadcrumb */}
        <div>
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 font-mono text-xs text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft size={14} />
            Back to All Projects
          </Link>
        </div>

        {/* Hero Header */}
        <header className="space-y-8 border-b border-white/10 pb-12">
          <div className="flex flex-wrap items-center gap-3">
            <ProjectStatusBadge status={project.status} />
            <span className="font-mono text-xs text-emerald-400">
              {project.primaryCategoryLabel}
            </span>
            <span className="text-white/20">·</span>
            <span className="font-mono text-xs text-muted-foreground">
              {project.originType}
            </span>
          </div>

          <div className="space-y-4 max-w-4xl">
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight">
              {project.title}
            </h1>
            <p className="text-lg sm:text-xl text-foreground/90 font-medium">
              {project.tagline}
            </p>
            <p className="text-base text-muted-foreground leading-relaxed">
              {project.shortDescription}
            </p>
          </div>

          {/* Primary Links (13. GitHub & 14. Live Deployment) */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            {project.githubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-foreground text-background px-5 py-2.5 rounded-full text-sm font-semibold hover:bg-foreground/90 transition-colors"
              >
                <Code2 size={16} />
                View GitHub Repository
                <ArrowUpRight size={14} />
              </a>
            ) : (
              <span className="font-mono text-xs px-4 py-2.5 rounded-full border border-white/12 bg-surface text-muted-foreground">
                Private Client Repository
              </span>
            )}
            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-emerald-500/40 bg-emerald-500/12 text-emerald-300 px-5 py-2.5 rounded-full text-sm font-semibold hover:bg-emerald-500/20 transition-colors"
              >
                Open Live Deployment
                <ArrowUpRight size={15} />
              </a>
            ) : (
              <span className="font-mono text-xs px-4 py-2.5 rounded-full border border-white/12 bg-surface text-muted-foreground">
                Status: {project.status} (No hosted demo URL)
              </span>
            )}
          </div>

          {project.relatedRepos && project.relatedRepos.length > 0 && (
            <div className="flex flex-wrap items-center gap-2 pt-2 text-xs">
              <span className="font-mono text-muted-foreground">
                Consolidated Repositories:
              </span>
              {project.relatedRepos.map((repo) => (
                <a
                  key={repo.url}
                  href={repo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-mono px-3 py-1 rounded-md border border-white/12 bg-surface text-foreground/85 hover:border-emerald-500/40 transition-colors"
                >
                  {repo.label}
                  <ArrowUpRight size={12} />
                </a>
              ))}
            </div>
          )}
        </header>

        {/* 12. Screenshots or Architectural Demonstrations */}
        <section aria-labelledby="visual-demo" className="space-y-4">
          <h2
            id="visual-demo"
            className="font-mono text-xs uppercase tracking-widest text-emerald-400"
          >
            Visual &amp; System Demonstration
          </h2>
          <ProjectSchematic project={project} priority />
        </section>

        {/* 1. Overview & 2. Problem Statement */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 border-t border-white/10 pt-12">
          <div className="lg:col-span-6 space-y-4">
            <h2 className="font-display text-2xl font-bold tracking-tight">
              1. Overview
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
              {caseStudy.overview}
            </p>
          </div>
          <div className="lg:col-span-6 space-y-4">
            <h2 className="font-display text-2xl font-bold tracking-tight">
              2. Problem Statement
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
              {caseStudy.problemStatement}
            </p>
          </div>
        </section>

        {/* 3. Objectives & 4. Solution */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 border-t border-white/10 pt-12">
          <div className="lg:col-span-5 space-y-4">
            <h2 className="font-display text-2xl font-bold tracking-tight flex items-center gap-2">
              <Target size={20} className="text-emerald-400" />
              3. Objectives
            </h2>
            <ul className="space-y-3">
              {caseStudy.objectives.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm text-muted-foreground leading-relaxed"
                >
                  <CheckCircle2
                    size={15}
                    className="text-emerald-400 shrink-0 mt-1"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-7 space-y-4 rounded-2xl border border-white/12 bg-surface p-6 sm:p-8">
            <h2 className="font-display text-2xl font-bold tracking-tight">
              4. Solution
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
              {caseStudy.solution}
            </p>
          </div>
        </section>

        {/* 5. Architecture & 6. Technology Stack */}
        <section className="space-y-8 border-t border-white/10 pt-12">
          <div className="space-y-3 max-w-3xl">
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight flex items-center gap-2.5">
              <Layers size={22} className="text-emerald-400" />
              5. System Architecture
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
              {caseStudy.architectureSummary}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {caseStudy.architectureLayers.map((layer, index) => (
              <div
                key={layer.layer}
                className="rounded-xl border border-white/12 bg-surface p-5 space-y-3"
              >
                <div className="font-mono text-[11px] text-emerald-400">
                  LAYER 0{index + 1}
                </div>
                <h3 className="font-display text-lg font-semibold">
                  {layer.layer}
                </h3>
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  {layer.responsibility}
                </p>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {layer.components.map((comp) => (
                    <span
                      key={comp}
                      className="font-mono text-[11px] px-2.5 py-1 rounded bg-[#0b0c10] border border-white/10 text-foreground/85"
                    >
                      {comp}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="space-y-3 pt-2">
            <h3 className="font-display text-xl font-bold tracking-tight flex items-center gap-2">
              <Cpu size={18} className="text-brass" />
              6. Verified Technology Stack
            </h3>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="font-mono text-xs px-3 py-1.5 rounded-lg border border-white/12 bg-surface text-foreground"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* 7. Core Features & 8. My Role and Contributions */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-8 border-t border-white/10 pt-12">
          <div className="rounded-2xl border border-white/12 bg-surface p-6 sm:p-8 space-y-4">
            <h2 className="font-display text-2xl font-bold tracking-tight">
              7. Core Implemented Features
            </h2>
            <ul className="space-y-3">
              {caseStudy.coreFeatures.map((feat) => (
                <li
                  key={feat}
                  className="flex items-start gap-2.5 text-sm text-muted-foreground leading-relaxed"
                >
                  <CheckCircle2
                    size={15}
                    className="text-emerald-400 shrink-0 mt-1"
                  />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-white/12 bg-surface p-6 sm:p-8 space-y-4">
            <h2 className="font-display text-2xl font-bold tracking-tight">
              8. My Role &amp; Contributions
            </h2>
            <ul className="space-y-3">
              {caseStudy.roleAndContributions.map((role) => (
                <li
                  key={role}
                  className="flex items-start gap-2.5 text-sm text-muted-foreground leading-relaxed"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-brass shrink-0 mt-2" />
                  <span>{role}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 9. Engineering Challenges & 10. Testing and Validation */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-8 border-t border-white/10 pt-12">
          <div className="space-y-4">
            <h2 className="font-display text-2xl font-bold tracking-tight flex items-center gap-2">
              <Wrench size={19} className="text-brass" />
              9. Engineering Challenges
            </h2>
            <ul className="space-y-3">
              {caseStudy.engineeringChallenges.map((item) => (
                <li
                  key={item}
                  className="border-l-2 border-white/15 pl-4 text-sm text-muted-foreground leading-relaxed"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4">
            <h2 className="font-display text-2xl font-bold tracking-tight flex items-center gap-2">
              <FlaskConical size={19} className="text-emerald-400" />
              10. Testing &amp; Validation
            </h2>
            <ul className="space-y-3">
              {caseStudy.testingAndValidation.map((item) => (
                <li
                  key={item}
                  className="border-l-2 border-emerald-500/40 pl-4 text-sm text-muted-foreground leading-relaxed"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 11. Results & Limitations */}
        <section className="rounded-2xl border border-amber-500/25 bg-amber-500/[0.04] p-6 sm:p-8 space-y-4">
          <h2 className="font-display text-2xl font-bold tracking-tight flex items-center gap-2.5">
            <ShieldAlert size={20} className="text-brass" />
            11. Results &amp; Honest Limitations
          </h2>
          <ul className="space-y-2.5">
            {caseStudy.resultsAndLimitations.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 text-sm text-foreground/85 leading-relaxed"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-brass shrink-0 mt-2" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Bottom Repo / Live Footer Bar + Case Study Pagination */}
        <footer className="border-t border-white/10 pt-10 space-y-10">
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/12 bg-surface p-6">
            <div>
              <div className="font-mono text-xs text-muted-foreground mb-1">
                Verify Source &amp; Deployment
              </div>
              <div className="font-display text-lg font-semibold">
                {project.title}
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              {project.githubUrl ? (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-white/15 bg-surface-elevated px-4 py-2 rounded-full text-xs font-medium hover:border-white/30 transition-colors"
                >
                  <Code2 size={14} className="text-emerald-400" />
                  GitHub Repository
                  <ArrowUpRight size={13} />
                </a>
              ) : (
                <span className="font-mono text-xs px-4 py-2 rounded-full border border-white/12 bg-surface-elevated text-muted-foreground">
                  Private Client Repository
                </span>
              )}
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-emerald-500 text-[#06130e] px-4 py-2 rounded-full text-xs font-semibold hover:bg-emerald-400 transition-colors"
                >
                  Live Deployment
                  <ArrowUpRight size={13} />
                </a>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {prevProject ? (
              <Link
                href={`/projects/${prevProject.slug}`}
                className="rounded-xl border border-white/10 bg-surface p-5 hover:border-white/25 transition-colors flex flex-col gap-1"
              >
                <span className="font-mono text-[11px] text-muted-foreground inline-flex items-center gap-1">
                  <ArrowLeft size={12} /> Previous Case Study
                </span>
                <span className="font-display text-base font-semibold">
                  {prevProject.title}
                </span>
              </Link>
            ) : (
              <div />
            )}
            {nextProject && (
              <Link
                href={`/projects/${nextProject.slug}`}
                className="rounded-xl border border-white/10 bg-surface p-5 hover:border-white/25 transition-colors flex flex-col items-end text-right gap-1"
              >
                <span className="font-mono text-[11px] text-muted-foreground inline-flex items-center gap-1">
                  Next Case Study <ArrowRight size={12} />
                </span>
                <span className="font-display text-base font-semibold">
                  {nextProject.title}
                </span>
              </Link>
            )}
          </div>
        </footer>
      </div>
    </article>
  );
}

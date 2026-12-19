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
import {
  Reveal,
  StaggerGrid,
  StaggerItem,
  ScrollScaleFrame,
  ScrollBeamDivider,
} from "@/components/motion/MotionPrimitives";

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
    <article className="py-16 lg:py-24 bg-surface">
      <div className="max-w-6xl mx-auto px-6 space-y-16">
        <div>
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 font-label text-xs uppercase tracking-[0.08em] text-on-surface-variant hover:text-on-surface transition-colors"
          >
            <ArrowLeft size={14} />
            Back to All Projects
          </Link>
        </div>

        <Reveal>
          <header className="space-y-6 border-b border-outline-variant pb-12">
          <div className="flex flex-wrap items-center gap-3">
            <ProjectStatusBadge status={project.status} />
            <span className="font-label text-[11px] tracking-[0.08em] text-tertiary uppercase">
              {project.primaryCategoryLabel}
            </span>
            <span className="text-outline">·</span>
            <span className="font-label text-[11px] tracking-[0.08em] text-on-surface-variant uppercase">
              {project.originType}
            </span>
          </div>

          <div className="space-y-4 max-w-4xl">
            <h1 className="font-display text-5xl sm:text-6xl md:text-[72px] md:leading-[70px] tracking-[0.02em] text-on-surface uppercase">
              {project.title}
            </h1>
            <p className="font-headline text-xl sm:text-2xl text-on-primary-container font-semibold">
              {project.tagline}
            </p>
            <p className="font-body text-base text-on-surface-variant leading-relaxed">
              {project.shortDescription}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            {project.githubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-gradient-to-r from-primary to-primary-container text-on-primary border border-primary px-5 py-3 rounded font-label text-xs uppercase tracking-[0.06em] font-semibold hover:scale-[1.02] transition-transform"
              >
                <Code2 size={15} />
                View GitHub Repository
                <ArrowUpRight size={14} />
              </a>
            ) : (
              <span className="font-label text-xs px-4 py-3 rounded border border-outline bg-surface-container text-on-surface-variant uppercase">
                Private Client Repository
              </span>
            )}
            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-outline bg-surface-container text-on-surface px-5 py-3 rounded font-label text-xs uppercase tracking-[0.06em] font-semibold hover:border-primary transition-colors"
              >
                Open Live Deployment
                <ArrowUpRight size={14} />
              </a>
            ) : (
              <span className="font-label text-xs px-4 py-3 rounded border border-outline-variant bg-surface-container-low text-on-surface-variant uppercase">
                Status: {project.status} (No hosted demo URL)
              </span>
            )}
          </div>

          {project.relatedRepos && project.relatedRepos.length > 0 && (
            <div className="flex flex-wrap items-center gap-2 pt-2 text-xs">
              <span className="font-label text-on-surface-variant uppercase">
                Consolidated Repositories:
              </span>
              {project.relatedRepos.map((repo) => (
                <a
                  key={repo.url}
                  href={repo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-label px-3 py-1 rounded border border-outline-variant bg-surface-container text-on-surface hover:border-primary transition-colors"
                >
                  {repo.label}
                  <ArrowUpRight size={12} />
                </a>
              ))}
            </div>
          )}
          </header>
        </Reveal>

        <Reveal delay={0.08}>
          <ScrollScaleFrame>
            <section aria-labelledby="visual-demo" className="space-y-4">
              <h2
                id="visual-demo"
                className="font-label text-[11px] uppercase tracking-[0.08em] text-tertiary"
              >
                VISUAL &amp; SYSTEM DEMONSTRATION
              </h2>
              <div className="group rounded-lg overflow-hidden border border-outline">
                <ProjectSchematic project={project} priority />
              </div>
            </section>
          </ScrollScaleFrame>
        </Reveal>

        <ScrollBeamDivider />

        <Reveal>
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 border-t border-outline-variant pt-12">
          <div className="lg:col-span-6 space-y-3">
            <h2 className="font-headline text-2xl font-bold text-on-surface">
              1. Overview
            </h2>
            <p className="font-body text-sm sm:text-base text-on-surface-variant leading-relaxed">
              {caseStudy.overview}
            </p>
          </div>
          <div className="lg:col-span-6 space-y-3">
            <h2 className="font-headline text-2xl font-bold text-on-surface">
              2. Problem Statement
            </h2>
            <p className="font-body text-sm sm:text-base text-on-surface-variant leading-relaxed">
              {caseStudy.problemStatement}
            </p>
          </div>
          </section>
        </Reveal>

        <Reveal>
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 border-t border-outline-variant pt-12">
          <div className="lg:col-span-5 space-y-4">
            <h2 className="font-headline text-2xl font-bold text-on-surface flex items-center gap-2">
              <Target size={20} className="text-primary" />
              3. Objectives
            </h2>
            <ul className="space-y-3">
              {caseStudy.objectives.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 font-body text-sm text-on-surface-variant leading-relaxed"
                >
                  <CheckCircle2
                    size={15}
                    className="text-tertiary shrink-0 mt-1"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-7 space-y-4 rounded-lg border border-outline-variant bg-surface-container p-6 sm:p-8">
            <h2 className="font-headline text-2xl font-bold text-on-surface">
              4. Solution
            </h2>
            <p className="font-body text-sm sm:text-base text-on-surface-variant leading-relaxed">
              {caseStudy.solution}
            </p>
          </div>
          </section>
        </Reveal>

        <section className="space-y-8 border-t border-outline-variant pt-12">
          <Reveal className="space-y-3 max-w-3xl">
            <h2 className="font-headline text-2xl sm:text-3xl font-bold text-on-surface flex items-center gap-2.5">
              <Layers size={22} className="text-primary" />
              5. System Architecture
            </h2>
            <p className="font-body text-sm sm:text-base text-on-surface-variant leading-relaxed">
              {caseStudy.architectureSummary}
            </p>
          </Reveal>

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {caseStudy.architectureLayers.map((layer, index) => (
              <StaggerItem key={layer.layer} className="h-full">
                <div className="h-full rounded-lg border border-outline-variant hover:border-primary/60 bg-surface-container p-5 space-y-3 transition-colors">
                  <div className="font-label text-[11px] text-tertiary uppercase">
                    LAYER 0{index + 1}
                  </div>
                  <h3 className="font-headline text-lg font-semibold text-on-surface">
                    {layer.layer}
                  </h3>
                  <p className="font-body text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                    {layer.responsibility}
                  </p>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {layer.components.map((comp) => (
                      <span
                        key={comp}
                        className="font-label text-[11px] px-2.5 py-1 rounded bg-surface-container-low border border-outline-variant text-on-surface"
                      >
                        {comp}
                      </span>
                    ))}
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>

          <div className="space-y-3 pt-2">
            <h3 className="font-headline text-xl font-bold text-on-surface flex items-center gap-2">
              <Cpu size={18} className="text-tertiary" />
              6. Verified Technology Stack
            </h3>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="font-label text-xs px-3 py-1.5 rounded border border-outline-variant bg-surface-container text-on-surface"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </section>

        <Reveal>
          <section className="grid grid-cols-1 lg:grid-cols-2 gap-8 border-t border-outline-variant pt-12">
            <div className="rounded-lg border border-outline-variant bg-surface-container p-6 sm:p-8 space-y-4">
              <h2 className="font-headline text-2xl font-bold text-on-surface">
                7. Core Implemented Features
              </h2>
              <ul className="space-y-3">
                {caseStudy.coreFeatures.map((feat) => (
                  <li
                    key={feat}
                    className="flex items-start gap-2.5 font-body text-sm text-on-surface-variant leading-relaxed"
                  >
                    <CheckCircle2
                      size={15}
                      className="text-primary shrink-0 mt-1"
                    />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-lg border border-outline-variant bg-surface-container p-6 sm:p-8 space-y-4">
              <h2 className="font-headline text-2xl font-bold text-on-surface">
                8. Role &amp; Contributions
              </h2>
              <ul className="space-y-3">
                {caseStudy.roleAndContributions.map((role) => (
                  <li
                    key={role}
                    className="flex items-start gap-2.5 font-body text-sm text-on-surface-variant leading-relaxed"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-tertiary shrink-0 mt-2" />
                    <span>{role}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        </Reveal>

        <Reveal>
          <section className="grid grid-cols-1 lg:grid-cols-2 gap-8 border-t border-outline-variant pt-12">
          <div className="space-y-4">
            <h2 className="font-headline text-2xl font-bold text-on-surface flex items-center gap-2">
              <Wrench size={19} className="text-tertiary" />
              9. Engineering Challenges
            </h2>
            <ul className="space-y-3">
              {caseStudy.engineeringChallenges.map((item) => (
                <li
                  key={item}
                  className="border-l-2 border-outline pl-4 font-body text-sm text-on-surface-variant leading-relaxed"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4">
            <h2 className="font-headline text-2xl font-bold text-on-surface flex items-center gap-2">
              <FlaskConical size={19} className="text-primary" />
              10. Testing &amp; Validation
            </h2>
            <ul className="space-y-3">
              {caseStudy.testingAndValidation.map((item) => (
                <li
                  key={item}
                  className="border-l-2 border-primary pl-4 font-body text-sm text-on-surface-variant leading-relaxed"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
          </section>
        </Reveal>

        <Reveal>
          <section className="rounded-lg border border-primary/40 bg-primary-container/25 p-6 sm:p-8 space-y-4">
          <h2 className="font-headline text-2xl font-bold text-on-surface flex items-center gap-2.5">
            <ShieldAlert size={20} className="text-tertiary" />
            11. Results &amp; Honest Limitations
          </h2>
          <ul className="space-y-2.5">
            {caseStudy.resultsAndLimitations.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 font-body text-sm text-on-surface/90 leading-relaxed"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-tertiary shrink-0 mt-2" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          </section>
        </Reveal>

        <Reveal>
          <footer className="border-t border-outline-variant pt-10 space-y-8">
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-lg border border-outline-variant bg-surface-container p-6">
            <div>
              <div className="font-label text-[10px] uppercase tracking-[0.1em] text-on-surface-variant mb-1">
                VERIFY SOURCE &amp; DEPLOYMENT
              </div>
              <div className="font-headline text-lg font-semibold text-on-surface">
                {project.title}
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              {project.githubUrl ? (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-outline bg-surface-container-low px-4 py-2 rounded font-label text-xs uppercase text-on-surface hover:border-primary transition-colors"
                >
                  <Code2 size={14} className="text-primary" />
                  GitHub Repository
                  <ArrowUpRight size={13} />
                </a>
              ) : (
                <span className="font-label text-xs px-4 py-2 rounded border border-outline-variant bg-surface-container-low text-on-surface-variant uppercase">
                  Private Client Repository
                </span>
              )}
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-primary text-on-primary px-4 py-2 rounded font-label text-xs font-semibold uppercase hover:bg-secondary transition-colors"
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
                className="rounded-lg border border-outline-variant bg-surface-container p-5 hover:border-primary transition-colors flex flex-col gap-1"
              >
                <span className="font-label text-[10px] uppercase tracking-[0.1em] text-on-surface-variant inline-flex items-center gap-1">
                  <ArrowLeft size={12} /> Previous Case Study
                </span>
                <span className="font-headline text-base font-semibold text-on-surface">
                  {prevProject.title}
                </span>
              </Link>
            ) : (
              <div />
            )}
            {nextProject && (
              <Link
                href={`/projects/${nextProject.slug}`}
                className="rounded-lg border border-outline-variant bg-surface-container p-5 hover:border-primary transition-colors flex flex-col items-end text-right gap-1"
              >
                <span className="font-label text-[10px] uppercase tracking-[0.1em] text-on-surface-variant inline-flex items-center gap-1">
                  Next Case Study <ArrowRight size={12} />
                </span>
                <span className="font-headline text-base font-semibold text-on-surface">
                  {nextProject.title}
                </span>
              </Link>
            )}
          </div>
          </footer>
        </Reveal>
      </div>
    </article>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, CheckCircle2, Code2 } from "lucide-react";
import { getProjectBySlug, projects } from "@/data/projects";
import { ProjectStatusBadge } from "@/components/ui/ProjectStatusBadge";
import { ProjectSchematic } from "@/components/visuals/ProjectSchematic";
import { ProjectHeroLightbox } from "@/components/projects/ProjectHeroLightbox";
import { Reveal, RollText } from "@/components/motion/MotionPrimitives";

type Props = {
  params: Promise<{ slug: string }>;
};

function renderText(text: string, dark = false) {
  const parts = text.split(/(`[^`]+`)/g);
  return parts.map((part, idx) => {
    if (part.startsWith("`") && part.endsWith("`") && part.length > 2) {
      return (
        <code
          key={idx}
          className={`font-mono text-[0.88em] px-1.5 py-0.5 rounded ${
            dark
              ? "bg-white/[0.1] text-[#f4f4f2]"
              : "bg-black/[0.06] text-[#0b0b0b]"
          }`}
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    return part;
  });
}

export async function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Project Not Found" };
  return {
    title: `${project.title} — Case Study`,
    description: project.shortDescription,
  };
}

export default async function ProjectCaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const currentIndex = projects.findIndex((p) => p.slug === project.slug);
  const nextProject = projects[(currentIndex + 1) % projects.length];
  const displayIdx = String(currentIndex + 1).padStart(2, "0");
  const totalCount = String(projects.length).padStart(2, "0");
  const nextIdx = String(((currentIndex + 1) % projects.length) + 1).padStart(2, "0");

  const { caseStudy } = project;

  return (
    <article className="flex-1">
      {/* S1 — Dark Case Study Head (#pj-head) mirroring teseract.in */}
      <section
        id="pj-head"
        data-chapter="dark"
        data-tone="dark"
        className="relative bg-black text-[#f4f4f2] pt-32 pb-14 md:pt-40 md:pb-20"
      >
        <div className="max-w-[1344px] mx-auto px-6 md:px-12 space-y-10">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Link
              href="/projects"
              className="group inline-flex items-center gap-2 rounded-full border border-white/[0.14] bg-white/[0.04] px-4 py-2 text-[12px] tracking-[0.06em] uppercase text-[#f4f4f2]/80 hover:border-white/35 hover:text-white transition-colors"
            >
              <ArrowLeft size={13} className="transition-transform group-hover:-translate-x-0.5" />
              <RollText>All work</RollText>
            </Link>

            <div className="flex items-center gap-3">
              <ProjectStatusBadge status={project.status} />
              <span className="text-[12px] tabular-nums tracking-[0.14em] uppercase text-[#f4f4f2]/55">
                Case study <span className="text-[#f4f4f2]">{displayIdx}</span> / {totalCount}
              </span>
            </div>
          </div>

          <Reveal className="space-y-6 max-w-5xl">
            <div className="text-[12px] tracking-[0.16em] uppercase text-[#f4f4f2]/50">
              {project.primaryCategoryLabel} · {project.originType}
            </div>
            <h1 className="text-[48px] sm:text-[72px] md:text-[96px] lg:text-[110px] font-light leading-[0.94] tracking-[-0.052em] text-[#f4f4f2]">
              {project.title}
            </h1>
            <p className="text-[19px] md:text-[24px] font-light leading-[1.4] tracking-[-0.02em] text-[#f4f4f2]/82 max-w-3xl">
              {project.shortDescription}
            </p>
          </Reveal>

          <div className="flex flex-wrap items-end justify-between gap-8 pt-6 border-t border-white/[0.1]">
            <div className="space-y-2.5">
              <span className="text-[11px] uppercase tracking-[0.14em] text-[#f4f4f2]/45 block">
                What we created
              </span>
              <div className="flex flex-wrap gap-2">
                {project.categories.map((cat) => (
                  <span
                    key={cat}
                    className="rounded-full border border-white/[0.14] bg-white/[0.04] px-3.5 py-1.5 text-[12px] text-[#f4f4f2]/80"
                  >
                    {cat}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 rounded-full bg-[#f4f4f2] text-black px-6 py-3 text-[13px] font-medium hover:bg-white transition-transform hover:scale-[1.02]"
                >
                  <RollText>Visit site</RollText>
                  <ArrowUpRight size={14} />
                </a>
              )}
              {project.githubUrl ? (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 rounded-full border border-white/[0.18] bg-white/[0.04] text-[#f4f4f2] px-6 py-3 text-[13px] font-normal hover:bg-white/[0.1] transition-colors"
                >
                  <Code2 size={14} />
                  <RollText>View Source</RollText>
                  <ArrowUpRight size={13} />
                </a>
              ) : (
                <span className="rounded-full border border-white/[0.12] px-5 py-3 text-[12px] text-[#f4f4f2]/55">
                  Private Client Repository
                </span>
              )}
            </div>
          </div>

          {project.relatedRepos && project.relatedRepos.length > 0 && (
            <div className="flex flex-wrap items-center gap-2 text-[12px]">
              <span className="text-[#f4f4f2]/45 uppercase tracking-[0.1em] text-[11px]">
                Consolidated Repositories:
              </span>
              {project.relatedRepos.map((repo) => (
                <a
                  key={repo.url}
                  href={repo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-full border border-white/[0.12] px-3 py-1 text-[#f4f4f2]/80 hover:border-white/35 transition-colors"
                >
                  {repo.label}
                  <ArrowUpRight size={11} />
                </a>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* S2 — Dark Hero Showcase Frame with Tap-to-Enlarge Lightbox */}
      <section
        id="pj-hero"
        data-chapter="dark"
        data-tone="dark"
        className="relative bg-black pb-20 md:pb-28"
      >
        <div className="max-w-[1344px] mx-auto px-6 md:px-12">
          <ProjectHeroLightbox title={project.title}>
            <ProjectSchematic project={project} priority />
          </ProjectHeroLightbox>
        </div>
      </section>

      {/* S3 — Light Crisp White Case Study Gallery & Breakdown (#pj-gallery) */}
      <section
        id="pj-gallery"
        data-chapter="light"
        data-tone="light"
        className="relative bg-white text-[#0b0b0b] py-20 md:py-32"
      >
        <div className="max-w-[1344px] mx-auto px-6 md:px-12 divide-y divide-black/[0.1]">
          {/* 01 The Challenge */}
          <div className="pb-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-4 space-y-2">
              <span className="text-[12px] tabular-nums tracking-[0.12em] text-[#fb2629]">
                01
              </span>
              <h2 className="text-[32px] md:text-[38px] font-light tracking-[-0.04em]">
                The Challenge
              </h2>
            </div>
            <div className="lg:col-span-8 space-y-5 text-[16px] md:text-[17px] font-light leading-[1.7] text-[#0b0b0b]/78">
              <p>{renderText(caseStudy.overview)}</p>
              <p className="text-[#0b0b0b]/68">{renderText(caseStudy.problemStatement)}</p>
            </div>
          </div>

          {/* 02 The Idea */}
          <div className="py-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-4 space-y-2">
              <span className="text-[12px] tabular-nums tracking-[0.12em] text-[#fb2629]">
                02
              </span>
              <h2 className="text-[32px] md:text-[38px] font-light tracking-[-0.04em]">
                The Idea
              </h2>
            </div>
            <div className="lg:col-span-8 space-y-6">
              <p className="text-[17px] md:text-[18px] font-light leading-[1.65] text-[#0b0b0b]/82">
                {renderText(caseStudy.solution)}
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {caseStudy.objectives.map((obj) => (
                  <li
                    key={obj}
                    className="flex items-start gap-2.5 rounded-[16px] border border-black/[0.08] bg-[#f4f4f2] p-4 text-[14px] font-light leading-[1.55] text-[#0b0b0b]/80"
                  >
                    <CheckCircle2 size={15} className="text-[#fb2629] shrink-0 mt-0.5" />
                    <span>{renderText(obj)}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* 03 The Experience */}
          <div className="py-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-4 space-y-2">
              <span className="text-[12px] tabular-nums tracking-[0.12em] text-[#fb2629]">
                03
              </span>
              <h2 className="text-[32px] md:text-[38px] font-light tracking-[-0.04em]">
                The Experience
              </h2>
            </div>
            <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <h3 className="text-[12px] uppercase tracking-[0.14em] text-[#0b0b0b]/50">
                  Core Implemented Features
                </h3>
                <ul className="space-y-3">
                  {caseStudy.coreFeatures.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-2.5 text-[14px] font-light leading-[1.6] text-[#0b0b0b]/80"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-[#0b0b0b] shrink-0 mt-2" />
                      <span>{renderText(feat)}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="space-y-4">
                <h3 className="text-[12px] uppercase tracking-[0.14em] text-[#0b0b0b]/50">
                  Role &amp; Contributions
                </h3>
                <ul className="space-y-3">
                  {caseStudy.roleAndContributions.map((role) => (
                    <li
                      key={role}
                      className="flex items-start gap-2.5 text-[14px] font-light leading-[1.6] text-[#0b0b0b]/75"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-[#fb2629] shrink-0 mt-2" />
                      <span>{renderText(role)}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* 04 The Details — Architecture Layers + Stack */}
          <div className="py-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-4 space-y-2">
              <span className="text-[12px] tabular-nums tracking-[0.12em] text-[#fb2629]">
                04
              </span>
              <h2 className="text-[32px] md:text-[38px] font-light tracking-[-0.04em]">
                The Details
              </h2>
            </div>
            <div className="lg:col-span-8 space-y-8">
              <p className="text-[15px] font-light leading-[1.65] text-[#0b0b0b]/72">
                {renderText(caseStudy.architectureSummary)}
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {caseStudy.architectureLayers.map((layer, index) => (
                  <div
                    key={layer.layer}
                    className="rounded-[20px] border border-black/[0.09] bg-[#f4f4f2] p-6 space-y-3"
                  >
                    <div className="text-[11px] tabular-nums tracking-[0.12em] uppercase text-[#0b0b0b]/45">
                      Layer 0{index + 1}
                    </div>
                    <h3 className="text-[18px] font-medium tracking-[-0.02em] text-[#0b0b0b]">
                      {layer.layer}
                    </h3>
                    <p className="text-[13px] font-light leading-[1.55] text-[#0b0b0b]/70">
                      {renderText(layer.responsibility)}
                    </p>
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {layer.components.map((c) => (
                        <span
                          key={c}
                          className="rounded-[8px] border border-black/[0.08] bg-white px-2.5 py-1 text-[11px] text-[#0b0b0b]/80"
                        >
                          {c}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
              <div className="space-y-2.5">
                <h3 className="text-[12px] uppercase tracking-[0.14em] text-[#0b0b0b]/50">
                  Verified Technology Stack
                </h3>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-black/[0.1] bg-[#f4f4f2] px-3.5 py-1.5 text-[12px] text-[#0b0b0b]/85"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* 05 The Result — Validation & Honest Limitations */}
          <div className="pt-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-4 space-y-2">
              <span className="text-[12px] tabular-nums tracking-[0.12em] text-[#fb2629]">
                05
              </span>
              <h2 className="text-[32px] md:text-[38px] font-light tracking-[-0.04em]">
                The Result
              </h2>
            </div>
            <div className="lg:col-span-8 space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <h3 className="text-[12px] uppercase tracking-[0.14em] text-[#0b0b0b]/50">
                    Engineering Challenges
                  </h3>
                  <ul className="space-y-2.5 text-[14px] font-light leading-[1.6] text-[#0b0b0b]/75">
                    {caseStudy.engineeringChallenges.map((c) => (
                      <li key={c} className="border-l border-black/20 pl-3.5">
                        {renderText(c)}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="space-y-3">
                  <h3 className="text-[12px] uppercase tracking-[0.14em] text-[#0b0b0b]/50">
                    Testing &amp; Validation
                  </h3>
                  <ul className="space-y-2.5 text-[14px] font-light leading-[1.6] text-[#0b0b0b]/75">
                    {caseStudy.testingAndValidation.map((t) => (
                      <li key={t} className="border-l border-[#fb2629] pl-3.5">
                        {renderText(t)}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="rounded-[24px] border border-black/[0.1] bg-[#0b0b0b] text-[#f4f4f2] p-7 space-y-3">
                <h3 className="text-[11px] uppercase tracking-[0.16em] text-[#fb2629]">
                  Outcomes &amp; Honest Limitations
                </h3>
                <ul className="space-y-2 text-[14px] font-light leading-[1.6] text-[#f4f4f2]/82">
                  {caseStudy.resultsAndLimitations.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#fb2629] shrink-0 mt-2" />
                      <span>{renderText(item, true)}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* S4 — Dark Next Project & Closing CTA (#pj-next) */}
      <section
        id="pj-next"
        data-chapter="dark"
        data-tone="dark"
        className="relative bg-black text-[#f4f4f2] py-24 md:py-36 overflow-hidden"
      >
        <div className="max-w-[1344px] mx-auto px-6 md:px-12 space-y-16">
          <div className="space-y-5 border-b border-white/[0.1] pb-16">
            <span className="text-[12px] tabular-nums tracking-[0.16em] uppercase text-[#f4f4f2]/45">
              Next project — {nextIdx} / {totalCount}
            </span>
            <Link
              href={`/projects/${nextProject.slug}`}
              data-cursor="View Project"
              className="group block text-[44px] sm:text-[72px] md:text-[96px] font-light leading-[0.96] tracking-[-0.05em] text-[#f4f4f2] hover:text-white transition-colors"
            >
              <span className="inline-flex items-center gap-5">
                {nextProject.title}
                <ArrowRight
                  size={44}
                  className="text-[#f4f4f2]/40 group-hover:text-[#fb2629] group-hover:translate-x-2 transition-all"
                />
              </span>
            </Link>
          </div>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
            <div className="space-y-3">
              <span className="text-[12px] uppercase tracking-[0.14em] text-[#f4f4f2]/50">
                Have something in mind?
              </span>
              <h2 className="text-[36px] md:text-[52px] font-light tracking-[-0.04em]">
                Your project could be next.
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/contact"
                className="group inline-flex items-center gap-2 rounded-full bg-[#f4f4f2] text-black px-7 py-4 text-[14px] font-medium hover:bg-white transition-transform hover:scale-[1.02]"
              >
                <RollText>Start a Project</RollText>
                <ArrowRight size={14} />
              </Link>
              <Link
                href="/projects"
                className="group inline-flex items-center gap-2 rounded-full border border-white/[0.16] px-6 py-4 text-[14px] text-[#f4f4f2]/85 hover:border-white/35 hover:text-white transition-colors"
              >
                <RollText>All work</RollText>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </article>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/data/site";
import { featuredProjects } from "@/data/projects";
import { PrintResumeButton } from "@/components/resume/PrintResumeButton";
import { Reveal } from "@/components/motion/MotionPrimitives";

export const metadata: Metadata = {
  title: "Resume",
  description: `Printable engineering resume for ${siteConfig.name} — AI Engineer, Full-Stack Developer & Product Builder.`,
};

export default function ResumePage() {
  return (
    <div className="py-16 lg:py-24 bg-surface">
      <div className="max-w-4xl mx-auto px-6 space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-4 no-print">
          <Link
            href="/"
            className="inline-flex items-center gap-2 font-label text-xs uppercase tracking-[0.08em] text-on-surface-variant hover:text-on-surface transition-colors"
          >
            <ArrowLeft size={14} />
            Back to Portfolio
          </Link>
          <PrintResumeButton />
        </div>

        <Reveal>
          <div className="rounded-lg border border-outline-variant bg-surface-container p-6 sm:p-10 space-y-8 print:border-0 print:p-0 print:bg-white">
          <header className="border-b border-outline-variant pb-6 space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <h1 className="font-display text-4xl sm:text-5xl tracking-[0.02em] text-on-surface uppercase print:text-black">
                  {siteConfig.name}
                </h1>
                <p className="font-label text-xs uppercase tracking-[0.08em] text-tertiary mt-1 print:text-neutral-700">
                  {siteConfig.positioning.join(" · ")}
                </p>
              </div>
              <div className="text-xs font-label text-on-surface-variant space-y-1 sm:text-right print:text-neutral-700">
                <div>{siteConfig.location}</div>
                <div>{siteConfig.email}</div>
                <div>{siteConfig.whatsapp}</div>
              </div>
            </div>

            <div className="flex flex-wrap gap-4 text-xs text-on-surface-variant pt-1 print:text-neutral-700">
              <a
                href={siteConfig.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-on-surface"
              >
                github.com/Arvindhan4706
                <ArrowUpRight size={12} className="no-print" />
              </a>
              <a
                href={siteConfig.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-on-surface"
              >
                linkedin.com/in/arvindhansm
                <ArrowUpRight size={12} className="no-print" />
              </a>
              <a
                href={siteConfig.siteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-on-surface"
              >
                Portfolio
                <ArrowUpRight size={12} className="no-print" />
              </a>
            </div>
          </header>

          <section className="space-y-2">
            <h2 className="font-label text-xs uppercase tracking-[0.1em] text-on-primary-container print:text-neutral-900">
              Summary
            </h2>
            <p className="font-body text-sm text-on-surface-variant leading-relaxed print:text-neutral-800">
              {siteConfig.heroDescription} Philosophy: &ldquo;
              {siteConfig.philosophy}&rdquo;
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-label text-xs uppercase tracking-[0.1em] text-on-primary-container print:text-neutral-900">
              Education
            </h2>
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
              <div>
                <h3 className="font-headline text-base font-semibold text-on-surface print:text-black">
                  {siteConfig.education.degree}
                </h3>
                <p className="font-body text-sm text-on-surface-variant print:text-neutral-700">
                  {siteConfig.education.institution} —{" "}
                  {siteConfig.education.location}
                </p>
              </div>
              <span className="font-label text-xs text-on-surface-variant print:text-neutral-700">
                {siteConfig.education.status}
              </span>
            </div>
          </section>

          <section className="space-y-3">
            <h2 className="font-label text-xs uppercase tracking-[0.1em] text-on-primary-container print:text-neutral-900">
              Technical Skills
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              {siteConfig.skillCategories.map((cat) => (
                <div key={cat.id} className="space-y-1">
                  <span className="font-semibold text-on-surface print:text-black">
                    {cat.title}:{" "}
                  </span>
                  <span className="text-on-surface-variant print:text-neutral-700">
                    {cat.skills.map((s) => s.name).join(", ")}
                  </span>
                </div>
              ))}
            </div>
          </section>

          <section className="space-y-4">
            <h2 className="font-label text-xs uppercase tracking-[0.1em] text-on-primary-container print:text-neutral-900">
              Selected Engineering Projects
            </h2>
            <div className="space-y-4">
              {featuredProjects.slice(0, 6).map((project) => (
                <div
                  key={project.slug}
                  className="border-b border-outline-variant pb-3 last:border-b-0 space-y-1 print:border-neutral-200"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-headline text-sm font-bold text-on-surface print:text-black">
                      {project.title} —{" "}
                      <span className="font-normal text-on-surface-variant print:text-neutral-700">
                        {project.primaryCategoryLabel}
                      </span>
                    </h3>
                    <span className="font-label text-[11px] text-on-surface-variant print:text-neutral-700">
                      {project.technologies.slice(0, 5).join(" · ")}
                    </span>
                  </div>
                  <p className="font-body text-xs text-on-surface-variant leading-relaxed print:text-neutral-800">
                    {project.shortDescription}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section className="space-y-4">
            <h2 className="font-label text-xs uppercase tracking-[0.1em] text-on-primary-container print:text-neutral-900">
              Leadership, Client Work &amp; Contributions
            </h2>
            <div className="space-y-4">
              {siteConfig.experiences.slice(0, 5).map((exp) => (
                <div key={exp.id} className="space-y-1">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-headline text-sm font-bold text-on-surface print:text-black">
                      {exp.title} ·{" "}
                      <span className="font-normal text-on-surface-variant print:text-neutral-700">
                        {exp.organization}
                      </span>
                    </h3>
                    <span className="font-label text-[11px] text-on-surface-variant print:text-neutral-700">
                      {exp.category} · {exp.period}
                    </span>
                  </div>
                  <p className="font-body text-xs text-on-surface-variant leading-relaxed print:text-neutral-800">
                    {exp.summary}
                  </p>
                </div>
              ))}
            </div>
          </section>
          </div>
        </Reveal>
      </div>
    </div>
  );
}

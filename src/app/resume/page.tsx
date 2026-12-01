import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/data/site";
import { featuredProjects } from "@/data/projects";
import { PrintResumeButton } from "@/components/resume/PrintResumeButton";

export const metadata: Metadata = {
  title: "Resume",
  description: `Printable engineering resume for ${siteConfig.name} — AI Engineer, Full-Stack Developer & Product Builder.`,
};

export default function ResumePage() {
  return (
    <div className="pt-28 pb-20 lg:pt-32">
      <div className="max-w-4xl mx-auto px-5 sm:px-8 space-y-8">
        {/* Top Controls (hidden when printing) */}
        <div className="flex flex-wrap items-center justify-between gap-4 no-print">
          <Link
            href="/"
            className="inline-flex items-center gap-2 font-mono text-xs text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft size={14} />
            Back to Portfolio
          </Link>
          <PrintResumeButton />
        </div>

        {/* Resume Document Sheet */}
        <div className="rounded-2xl border border-white/12 bg-surface p-6 sm:p-10 space-y-8 print:border-0 print:p-0 print:bg-white">
          {/* Header */}
          <header className="border-b border-white/12 pb-6 space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">
                  {siteConfig.name}
                </h1>
                <p className="text-sm sm:text-base text-emerald-400 font-medium mt-1 print:text-emerald-700">
                  {siteConfig.positioning.join(" · ")}
                </p>
              </div>
              <div className="text-xs font-mono text-muted-foreground space-y-1 sm:text-right">
                <div>{siteConfig.location}</div>
                <div>{siteConfig.email}</div>
                <div>{siteConfig.whatsapp}</div>
              </div>
            </div>

            <div className="flex flex-wrap gap-4 text-xs text-muted-foreground pt-1">
              <a
                href={siteConfig.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-foreground"
              >
                github.com/Arvindhan4706
                <ArrowUpRight size={12} className="no-print" />
              </a>
              <a
                href={siteConfig.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-foreground"
              >
                linkedin.com/in/arvindhansm
                <ArrowUpRight size={12} className="no-print" />
              </a>
              <a
                href={siteConfig.siteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-foreground"
              >
                Portfolio
                <ArrowUpRight size={12} className="no-print" />
              </a>
            </div>
          </header>

          {/* Summary */}
          <section className="space-y-2">
            <h2 className="font-mono text-xs uppercase tracking-widest text-emerald-400 print:text-emerald-700">
              Summary
            </h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {siteConfig.heroDescription} Philosophy: &ldquo;
              {siteConfig.philosophy}&rdquo;
            </p>
          </section>

          {/* Education */}
          <section className="space-y-2">
            <h2 className="font-mono text-xs uppercase tracking-widest text-emerald-400 print:text-emerald-700">
              Education
            </h2>
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
              <div>
                <h3 className="font-display text-base font-semibold">
                  {siteConfig.education.degree}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {siteConfig.education.institution} —{" "}
                  {siteConfig.education.location}
                </p>
              </div>
              <span className="font-mono text-xs text-muted-foreground">
                {siteConfig.education.status}
              </span>
            </div>
          </section>

          {/* Technical Skills */}
          <section className="space-y-3">
            <h2 className="font-mono text-xs uppercase tracking-widest text-emerald-400 print:text-emerald-700">
              Technical Skills
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              {siteConfig.skillCategories.map((cat) => (
                <div key={cat.id} className="space-y-1">
                  <span className="font-semibold text-foreground">
                    {cat.title}:{" "}
                  </span>
                  <span className="text-muted-foreground">
                    {cat.skills.map((s) => s.name).join(", ")}
                  </span>
                </div>
              ))}
            </div>
          </section>

          {/* Flagship Projects */}
          <section className="space-y-4">
            <h2 className="font-mono text-xs uppercase tracking-widest text-emerald-400 print:text-emerald-700">
              Selected Engineering Projects
            </h2>
            <div className="space-y-4">
              {featuredProjects.slice(0, 6).map((project) => (
                <div
                  key={project.slug}
                  className="border-b border-white/8 pb-3 last:border-b-0 space-y-1"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-display text-sm font-bold">
                      {project.title} —{" "}
                      <span className="font-normal text-muted-foreground">
                        {project.primaryCategoryLabel}
                      </span>
                    </h3>
                    <span className="font-mono text-[11px] text-muted-foreground">
                      {project.technologies.slice(0, 5).join(" · ")}
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {project.shortDescription}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Leadership & Client Experience */}
          <section className="space-y-4">
            <h2 className="font-mono text-xs uppercase tracking-widest text-emerald-400 print:text-emerald-700">
              Leadership, Client Work &amp; Contributions
            </h2>
            <div className="space-y-4">
              {siteConfig.experiences.slice(0, 5).map((exp) => (
                <div key={exp.id} className="space-y-1">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-display text-sm font-bold">
                      {exp.title} ·{" "}
                      <span className="font-normal text-muted-foreground">
                        {exp.organization}
                      </span>
                    </h3>
                    <span className="font-mono text-[11px] text-muted-foreground">
                      {exp.category} · {exp.period}
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {exp.summary}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

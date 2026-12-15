import Link from "next/link";
import { ArrowRight, ArrowUpRight, Code2 } from "lucide-react";
import { Project } from "@/data/projects";
import { ProjectStatusBadge } from "@/components/ui/ProjectStatusBadge";
import { ProjectSchematic } from "@/components/visuals/ProjectSchematic";

interface ProjectCardProps {
  project: Project;
}

export const ProjectCard = ({ project }: ProjectCardProps) => {
  return (
    <article className="group flex flex-col md:flex-row gap-8 py-10 border-b border-white/10 last:border-b-0">
      <div className="w-full md:w-[50%] shrink-0">
        <ProjectSchematic project={project} />
      </div>

      <div className="w-full md:w-[50%] flex flex-col justify-center space-y-4">
        <div className="flex flex-wrap items-center gap-2.5">
          <ProjectStatusBadge status={project.status} />
          <span className="font-mono text-xs text-emerald-400">
            {project.primaryCategoryLabel}
          </span>
        </div>

        <h3 className="font-display text-2xl md:text-3xl font-bold tracking-tight">
          {project.title}
        </h3>

        <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
          {project.shortDescription}
        </p>

        <div className="space-y-2 text-xs sm:text-sm text-muted-foreground">
          <p>
            <strong className="text-foreground">Problem: </strong>
            {project.problem}
          </p>
          <p>
            <strong className="text-foreground">Contribution: </strong>
            {project.contribution}
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {project.technologies.slice(0, 6).map((tech) => (
            <span
              key={tech}
              className="font-mono text-[11px] px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/10 text-foreground/85"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-4 pt-2">
          <Link
            href={`/projects/${project.slug}`}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-foreground hover:text-emerald-400 transition-colors"
          >
            Read Case Study
            <ArrowRight size={15} />
          </Link>
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              <Code2 size={14} />
              GitHub
            </a>
          )}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm text-emerald-400 hover:text-emerald-300 transition-colors"
            >
              Live Demo
              <ArrowUpRight size={14} />
            </a>
          )}
        </div>
      </div>
    </article>
  );
};

import { ProjectDeploymentStatus } from "@/data/projects";

export const ProjectStatusBadge = ({
  status,
}: {
  status: ProjectDeploymentStatus;
}) => {
  if (status === "Live") {
    return (
      <span className="inline-flex items-center gap-1.5 font-label text-[10px] uppercase tracking-[0.08em] px-2.5 py-1 rounded border border-success/40 bg-success/10 text-success">
        <span className="h-1.5 w-1.5 rounded-full bg-success" />
        Live
      </span>
    );
  }

  if (status === "In Development") {
    return (
      <span className="inline-flex items-center gap-1.5 font-label text-[10px] uppercase tracking-[0.08em] px-2.5 py-1 rounded border border-tertiary/40 bg-tertiary/10 text-tertiary">
        <span className="h-1.5 w-1.5 rounded-full bg-tertiary" />
        In Development
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-1.5 font-label text-[10px] uppercase tracking-[0.08em] px-2.5 py-1 rounded border border-outline bg-surface-container-high text-on-surface-variant">
      <span className="h-1.5 w-1.5 rounded-full bg-on-surface-variant" />
      Source Available
    </span>
  );
};

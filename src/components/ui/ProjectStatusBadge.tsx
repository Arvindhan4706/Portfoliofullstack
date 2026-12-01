import { ProjectDeploymentStatus } from "@/data/projects";

export const ProjectStatusBadge = ({
  status,
}: {
  status: ProjectDeploymentStatus;
}) => {
  if (status === "Live") {
    return (
      <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full border border-emerald-500/35 bg-emerald-500/12 text-emerald-300">
        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
        Live Deployment
      </span>
    );
  }

  if (status === "In Development") {
    return (
      <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full border border-amber-500/35 bg-amber-500/10 text-amber-300">
        <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
        In Development
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full border border-white/15 bg-white/5 text-muted-foreground">
      <span className="h-1.5 w-1.5 rounded-full bg-zinc-400" />
      Source Available
    </span>
  );
};

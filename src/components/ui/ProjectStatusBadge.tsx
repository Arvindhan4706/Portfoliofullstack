import { ProjectDeploymentStatus } from "@/data/projects";

export const ProjectStatusBadge = ({
  status,
}: {
  status: ProjectDeploymentStatus;
}) => {
  if (status === "Live") {
    return (
      <span className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.1em] px-2.5 py-1 rounded-full border border-[#22c55e]/35 bg-[#22c55e]/10 text-[#4ade80]">
        <span className="h-1.5 w-1.5 rounded-full bg-[#22c55e]" />
        Live
      </span>
    );
  }

  if (status === "In Development") {
    return (
      <span className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.1em] px-2.5 py-1 rounded-full border border-white/20 bg-white/[0.06] text-[#f4f4f2]/80">
        <span className="h-1.5 w-1.5 rounded-full bg-[#f75817]" />
        In Development
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.1em] px-2.5 py-1 rounded-full border border-white/[0.12] bg-white/[0.04] text-[#f4f4f2]/65">
      <span className="h-1.5 w-1.5 rounded-full bg-[#f4f4f2]/45" />
      Source Available
    </span>
  );
};

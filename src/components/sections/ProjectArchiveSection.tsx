import { ProjectsExplorer } from "@/components/projects/ProjectsExplorer";

export const ProjectArchiveSection = () => {
  return (
    <section id="projects" className="py-24 lg:py-28 border-b border-white/10 bg-[#0d0f14]/60">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <ProjectsExplorer compactMode />
      </div>
    </section>
  );
};

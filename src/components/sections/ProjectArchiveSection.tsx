import { ProjectsExplorer } from "@/components/projects/ProjectsExplorer";

export const ProjectArchiveSection = () => {
  return (
    <section id="projects" className="py-24 border-b border-outline-variant bg-surface-container-low">
      <div className="max-w-7xl mx-auto px-6">
        <ProjectsExplorer />
      </div>
    </section>
  );
};

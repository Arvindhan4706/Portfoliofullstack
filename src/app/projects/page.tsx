import type { Metadata } from "next";
import { ProjectsExplorer } from "@/components/projects/ProjectsExplorer";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Projects",
  description: `Explore AI systems, full-stack applications, research builds, and client platforms engineered by ${siteConfig.name}.`,
};

export default function ProjectsPage() {
  return (
    <div className="py-16 lg:py-24 bg-surface">
      <div className="max-w-7xl mx-auto px-6">
        <ProjectsExplorer />
      </div>
    </div>
  );
}

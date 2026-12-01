import type { Metadata } from "next";
import { ProjectsExplorer } from "@/components/projects/ProjectsExplorer";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Projects",
  description: `Explore AI systems, full-stack applications, research builds, and client platforms engineered by ${siteConfig.name}.`,
};

export default function ProjectsPage() {
  return (
    <div className="pt-28 pb-24 lg:pt-36 lg:pb-32">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <ProjectsExplorer
          title="All Engineered Projects & Systems"
          subtitle="Filter by AI & Machine Learning, Full-Stack Development, Web Applications, Research & Innovation, or Client & Organizational Projects."
        />
      </div>
    </div>
  );
}

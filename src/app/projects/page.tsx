import type { Metadata } from "next";
import { ProjectsExplorer } from "@/components/projects/ProjectsExplorer";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "The Work",
  description: `Explore AI systems, full-stack applications, research builds, and client platforms engineered by ${siteConfig.name}.`,
};

export default function ProjectsPage() {
  return (
    <div className="pt-32 pb-24 bg-black min-h-screen">
      <div className="max-w-[1344px] mx-auto px-6 md:px-12">
        <ProjectsExplorer />
      </div>
    </div>
  );
}

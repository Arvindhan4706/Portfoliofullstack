import type { Metadata } from "next";
import { ProjectsExplorer } from "@/components/projects/ProjectsExplorer";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "The Work",
  description: `All verified software engineering, AI, full-stack, and client projects built by ${siteConfig.name} — Teseract Creative Studios.`,
};

export default function ProjectsPage() {
  return <ProjectsExplorer />;
}

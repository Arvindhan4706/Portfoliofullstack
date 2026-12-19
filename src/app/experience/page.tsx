import type { Metadata } from "next";
import { Experience } from "@/components/sections/Experience";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Experience",
  description: `Experience, leadership, and client delivery journey of ${siteConfig.name}.`,
};

export default function ExperiencePage() {
  return <Experience />;
}

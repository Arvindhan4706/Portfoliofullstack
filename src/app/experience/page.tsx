import type { Metadata } from "next";
import { ApproachView } from "@/components/sections/ApproachView";
import { Experience } from "@/components/sections/Experience";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Our Approach",
  description: `How an idea becomes a real product — the 9-step approach, leadership, and verified engineering journey of ${siteConfig.name} and Teseract Creative Studios.`,
};

export default function ExperiencePage() {
  return (
    <div className="bg-transparent">
      <ApproachView />
      <Experience />
    </div>
  );
}

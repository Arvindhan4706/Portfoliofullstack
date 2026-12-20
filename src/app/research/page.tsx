import type { Metadata } from "next";
import { ResearchSection } from "@/components/sections/ResearchSection";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Research & Innovation",
  description: `Research methodology, system architectures, empirical evaluations, and honest limitations across AI systems built by ${siteConfig.name}.`,
};

export default function ResearchPage() {
  return (
    <div className="pt-20 bg-black">
      <ResearchSection standalone />
    </div>
  );
}

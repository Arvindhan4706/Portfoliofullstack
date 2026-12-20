import type { Metadata } from "next";
import { Experience } from "@/components/sections/Experience";
import { AgencySection } from "@/components/sections/AgencySection";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Our Approach",
  description: `Approach, engineering leadership, and client delivery journey of ${siteConfig.name} — NEXORA DIGITAL.`,
};

export default function ExperiencePage() {
  return (
    <div className="pt-20 bg-black">
      <AgencySection />
      <Experience />
    </div>
  );
}

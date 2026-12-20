import type { Metadata } from "next";
import { About } from "@/components/sections/About";
import { BelieveSection } from "@/components/sections/BelieveSection";
import { Experience } from "@/components/sections/Experience";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Who We Are",
  description: `About ${siteConfig.name} and NEXORA DIGITAL — ${siteConfig.education.degree} at ${siteConfig.education.institution}.`,
};

export default function AboutPage() {
  return (
    <div className="pt-20 bg-black">
      <div id="founder">
        <About />
      </div>
      <div id="how-we-think">
        <BelieveSection />
      </div>
      <Experience />
    </div>
  );
}

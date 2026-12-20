import type { Metadata } from "next";
import { Skills } from "@/components/sections/Skills";
import { TechStackMatrix } from "@/components/sections/TechStackMatrix";
import { WhyWorkWithMe } from "@/components/sections/WhyWorkWithMe";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Tech Stack",
  description: `Verified technical skills and engineering capabilities of ${siteConfig.name}.`,
};

export default function TechStackPage() {
  return (
    <div className="pt-20 bg-black">
      <Skills />
      <TechStackMatrix />
      <WhyWorkWithMe />
    </div>
  );
}

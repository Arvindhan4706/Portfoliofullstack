import type { Metadata } from "next";
import { WhoWeAreView } from "@/components/sections/WhoWeAreView";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Who We Are",
  description: `About ${siteConfig.name} and NEXORA DIGITAL — ${siteConfig.education.degree} at ${siteConfig.education.institution}.`,
};

export default function AboutPage() {
  return <WhoWeAreView />;
}

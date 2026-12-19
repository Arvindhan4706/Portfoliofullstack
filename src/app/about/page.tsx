import type { Metadata } from "next";
import { About } from "@/components/sections/About";
import { Highlights } from "@/components/sections/Highlights";
import { Experience } from "@/components/sections/Experience";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "About",
  description: `About ${siteConfig.name} — ${siteConfig.education.degree} at ${siteConfig.education.institution}.`,
};

export default function AboutPage() {
  return (
    <>
      <About />
      <Highlights />
      <Experience />
    </>
  );
}

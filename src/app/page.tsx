import { Hero } from "@/components/sections/Hero";
import { ValueStrip } from "@/components/sections/ValueStrip";
import { About } from "@/components/sections/About";
import { FeaturedWork } from "@/components/sections/FeaturedWork";
import { ProjectArchiveSection } from "@/components/sections/ProjectArchiveSection";
import { Skills } from "@/components/sections/Skills";
import { Experience } from "@/components/sections/Experience";
import { ResearchSection } from "@/components/sections/ResearchSection";
import { Contact } from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <ValueStrip />
      <About />
      <FeaturedWork />
      <ProjectArchiveSection />
      <Skills />
      <Experience />
      <ResearchSection />
      <Contact />
    </>
  );
}

import { Hero } from "@/components/sections/Hero";
import { Highlights } from "@/components/sections/Highlights";
import { About } from "@/components/sections/About";
import { Services } from "@/components/sections/Services";
import { FeaturedWork } from "@/components/sections/FeaturedWork";
import { Skills } from "@/components/sections/Skills";
import { Process } from "@/components/sections/Process";
import { WhyWorkWithMe } from "@/components/sections/WhyWorkWithMe";
import { HomeContactSection } from "@/components/sections/HomeContactSection";

export default function Home() {
  return (
    <>
      <Hero />
      <Highlights />
      <About />
      <Services />
      <FeaturedWork />
      <Skills />
      <Process />
      <WhyWorkWithMe />
      <HomeContactSection />
    </>
  );
}

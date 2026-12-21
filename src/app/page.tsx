import { Hero } from "@/components/sections/Hero";
import { IdeaSection } from "@/components/sections/IdeaSection";
import { Services } from "@/components/sections/Services";
import { BelieveSection } from "@/components/sections/BelieveSection";
import { FounderTeaser } from "@/components/sections/FounderTeaser";
import { AgencySection } from "@/components/sections/AgencySection";
import { FaqSection } from "@/components/sections/FaqSection";

export default function HomePage() {
  return (
    <div className="flex-1 bg-transparent">
      <Hero />
      <IdeaSection />
      <Services />
      <BelieveSection />
      <FounderTeaser />
      <AgencySection />
      <FaqSection />
    </div>
  );
}

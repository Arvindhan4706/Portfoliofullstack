import type { Metadata } from "next";
import { Services } from "@/components/sections/Services";
import { AgencySection } from "@/components/sections/AgencySection";
import { FaqSection } from "@/components/sections/FaqSection";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "What We Create",
  description: `Website design, development, e-commerce, interactive & 3D, brand kits, SaaS apps, AI & automation by ${siteConfig.name} — NEXORA DIGITAL.`,
};

export default function ServicesPage() {
  return (
    <div className="pt-20 bg-black">
      <Services />
      <AgencySection />
      <FaqSection />
    </div>
  );
}

import type { Metadata } from "next";
import { Contact } from "@/components/sections/Contact";
import { FaqSection } from "@/components/sections/FaqSection";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact",
  description: `Start a project with ${siteConfig.name} and Teseract Creative Studios.`,
};

export default function ContactPage() {
  return (
    <div className="bg-transparent">
      <Contact />
      <FaqSection />
    </div>
  );
}

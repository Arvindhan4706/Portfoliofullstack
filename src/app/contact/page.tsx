import type { Metadata } from "next";
import { Contact } from "@/components/sections/Contact";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact",
  description: `Contact ${siteConfig.name} for AI engineering, full-stack product builds, and collaborations.`,
};

export default function ContactPage() {
  return <Contact />;
}

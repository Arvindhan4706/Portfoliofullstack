import type { Metadata } from "next";
import { WhatWeCreateView } from "@/components/sections/WhatWeCreateView";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "What We Create",
  description: `Website design, development, e-commerce, interactive & 3D, brand kits, SaaS apps, AI & automation by ${siteConfig.name} — Teseract Creative Studios.`,
};

export default function ServicesPage() {
  return <WhatWeCreateView />;
}

import type { Metadata } from "next";
import { ClientStoriesView } from "@/components/sections/ClientStoriesView";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Client Stories",
  description: `How ${siteConfig.name} and Teseract Creative Studios collaborate with clients from proposal to launch.`,
};

export default function ClientStoriesPage() {
  return <ClientStoriesView />;
}

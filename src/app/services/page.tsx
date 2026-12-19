import type { Metadata } from "next";
import { Services } from "@/components/sections/Services";
import { Process } from "@/components/sections/Process";
import { WhyWorkWithMe } from "@/components/sections/WhyWorkWithMe";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Services",
  description: `Core engineering services by ${siteConfig.name} and NEXORA DIGITAL.`,
};

export default function ServicesPage() {
  return (
    <>
      <Services />
      <Process />
      <WhyWorkWithMe />
    </>
  );
}

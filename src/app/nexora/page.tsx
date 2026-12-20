import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/data/site";
import {
  Reveal,
  StaggerGrid,
  StaggerItem,
  ScrollParallax,
  ScrollBeamDivider,
} from "@/components/motion/MotionPrimitives";

export const metadata: Metadata = {
  title: "NEXORA DIGITAL",
  description: `NEXORA DIGITAL is the independent digital development practice of ${siteConfig.name}, building AI-powered applications, full-stack web platforms, and automation systems.`,
};

export default function NexoraPage() {
  return (
    <div className="flex-1 pt-20 bg-black">
      <section className="py-20 lg:py-24 border-b border-outline-variant bg-gradient-to-br from-primary-container/25 via-surface to-surface">
        <ScrollParallax yOffset={[18, -18]}>
          <Reveal className="max-w-7xl mx-auto px-6 flex flex-col gap-4">
          <span className="font-label text-[11px] tracking-[0.08em] text-tertiary uppercase">
            INDEPENDENT PRACTICE // {siteConfig.name}
          </span>
          <h1 className="font-display text-5xl sm:text-7xl md:text-[96px] md:leading-[92px] text-on-surface uppercase">
            NEXORA DIGITAL
          </h1>
          <p className="font-headline text-2xl md:text-4xl font-bold text-on-primary-container">
            Digital Experiences. Intelligent Engineering.
          </p>
          <p className="font-body text-base md:text-lg text-on-surface-variant max-w-prose leading-relaxed">
            NEXORA DIGITAL is the independent digital development practice of{" "}
            {siteConfig.name}, focused on building AI-powered applications,
            full-stack web platforms, automation systems, chatbots, and
            precision UI/UX solutions.
          </p>
          <div className="flex flex-wrap gap-4 pt-3">
            <Link
              href="/contact"
              className="px-6 py-3.5 rounded bg-gradient-to-r from-primary to-primary-container text-on-primary border border-primary font-label text-xs tracking-[0.06em] font-semibold uppercase transition-transform hover:scale-[1.02]"
            >
              Collaborate with Studio
            </Link>
            <Link
              href="/projects"
              className="px-6 py-3.5 rounded bg-surface-container border border-outline text-on-surface hover:border-primary font-label text-xs tracking-[0.06em] font-semibold uppercase transition-colors"
            >
              View Studio Builds
            </Link>
          </div>
          </Reveal>
        </ScrollParallax>
      </section>

      <div className="max-w-7xl mx-auto px-6">
        <ScrollBeamDivider />
      </div>

      <section className="py-20 bg-surface-container-low border-b border-outline-variant">
        <StaggerGrid className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-6">
          <StaggerItem className="h-full">
            <article className="bg-surface-container border border-outline-variant hover:border-primary/60 rounded-lg p-8 flex flex-col gap-3 h-full transition-colors">
              <span className="font-label text-[10px] tracking-[0.1em] text-on-primary-container uppercase">
                01 // PRODUCT ENGINEERING
              </span>
              <h2 className="font-headline text-2xl font-bold text-on-surface">
                Custom Web Platforms
              </h2>
              <p className="font-body text-sm text-on-surface-variant leading-relaxed">
                High-contrast, performance-tuned websites and full-stack
                applications built for founders, industrial teams, and growing
                organizations.
              </p>
            </article>
          </StaggerItem>

          <StaggerItem className="h-full">
            <article className="bg-surface-container border border-outline-variant hover:border-tertiary/60 rounded-lg p-8 flex flex-col gap-3 h-full transition-colors">
              <span className="font-label text-[10px] tracking-[0.1em] text-tertiary uppercase">
                02 // APPLIED AI &amp; AUTOMATION
              </span>
              <h2 className="font-headline text-2xl font-bold text-on-surface">
                Intelligent Workflows
              </h2>
              <p className="font-body text-sm text-on-surface-variant leading-relaxed">
                Python and machine learning solutions, chatbots, automation
                systems, and operational dashboards tailored to real workflows.
              </p>
            </article>
          </StaggerItem>

          <StaggerItem className="h-full">
            <article className="bg-surface-container border border-outline-variant hover:border-primary/60 rounded-lg p-8 flex flex-col gap-3 h-full transition-colors">
              <span className="font-label text-[10px] tracking-[0.1em] text-on-primary-container uppercase">
                03 // EXECUTION
              </span>
              <h2 className="font-headline text-2xl font-bold text-on-surface">
                Discover → Deploy
              </h2>
              <p className="font-body text-sm text-on-surface-variant leading-relaxed">
                Structured end-to-end delivery from technical architecture and
                UI/UX design to testing and production release.
              </p>
            </article>
          </StaggerItem>
        </StaggerGrid>
      </section>
    </div>
  );
}

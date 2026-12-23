import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Accessibility",
  description: `Accessibility commitment for ${siteConfig.name} — Teseract Creative Studios.`,
};

export default function AccessibilityPage() {
  return (
    <section
      data-chapter="dark"
      data-tone="dark"
      className="min-h-[80vh] bg-black text-[#f4f4f2] pt-36 pb-24 md:pt-44"
    >
      <div className="max-w-3xl mx-auto px-6 md:px-12 space-y-10">
        <div className="space-y-4 border-b border-white/[0.1] pb-8">
          <span className="pill-label">Accessibility</span>
          <h1 className="text-[44px] sm:text-[60px] font-light leading-[0.98] tracking-[-0.048em]">
            Built to stay readable and usable.
          </h1>
        </div>

        <div className="space-y-6 text-[16px] font-light leading-[1.7] text-[#f4f4f2]/72">
          <p>
            This portfolio is built with semantic HTML landmarks, keyboard-accessible
            navigation and accordions, visible focus outlines, high-contrast dark
            and light chapters, and descriptive image alt text.
          </p>
          <p>
            All ambient animations, marquees, smooth scrolling, and the intro
            splash automatically respect your operating system&apos;s{" "}
            <code className="font-mono text-[13px] text-[#f4f4f2] bg-white/[0.08] px-2 py-0.5 rounded">
              prefers-reduced-motion
            </code>{" "}
            preference.
          </p>
          <p>
            If you encounter any accessibility barrier anywhere on this site,
            email{" "}
            <a
              href={`mailto:${siteConfig.email}`}
              className="text-[#f4f4f2] underline underline-offset-4"
            >
              {siteConfig.email}
            </a>{" "}
            and it will be addressed promptly.
          </p>
        </div>

        <Link
          href="/"
          className="inline-flex items-center rounded-full border border-white/[0.18] px-6 py-3 text-[13px] text-[#f4f4f2] hover:bg-white/[0.08] transition-colors"
        >
          Back Home
        </Link>
      </div>
    </section>
  );
}

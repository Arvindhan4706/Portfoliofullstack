import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Privacy",
  description: `How ${siteConfig.name} and Teseract Creative Studios handle contact form details.`,
};

export default function PrivacyPage() {
  return (
    <section
      data-chapter="dark"
      data-tone="dark"
      className="min-h-[80vh] bg-black text-[#f4f4f2] pt-36 pb-24 md:pt-44"
    >
      <div className="max-w-3xl mx-auto px-6 md:px-12 space-y-10">
        <div className="space-y-4 border-b border-white/[0.1] pb-8">
          <span className="pill-label">Privacy</span>
          <h1 className="text-[44px] sm:text-[60px] font-light leading-[0.98] tracking-[-0.048em]">
            How we handle your details.
          </h1>
        </div>

        <div className="space-y-6 text-[16px] font-light leading-[1.7] text-[#f4f4f2]/72">
          <p>
            When you submit an inquiry through the contact form, the details you
            provide (name, email, company, project scope, and message) are sent
            directly to{" "}
            <a
              href={`mailto:${siteConfig.email}`}
              className="text-[#f4f4f2] underline underline-offset-4"
            >
              {siteConfig.email}
            </a>{" "}
            so {siteConfig.name} can respond to your request.
          </p>
          <p>
            We do not sell, rent, or share your contact information with third
            parties for marketing. No advertising trackers or invasive cookies
            are used on this site.
          </p>
          <p>
            To request deletion of any prior message or email correspondence,
            simply write to{" "}
            <a
              href={`mailto:${siteConfig.email}`}
              className="text-[#f4f4f2] underline underline-offset-4"
            >
              {siteConfig.email}
            </a>
            .
          </p>
        </div>

        <Link
          href="/contact"
          className="inline-flex items-center rounded-full border border-white/[0.18] px-6 py-3 text-[13px] text-[#f4f4f2] hover:bg-white/[0.08] transition-colors"
        >
          Back to Contact
        </Link>
      </div>
    </section>
  );
}

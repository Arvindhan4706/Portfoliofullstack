"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { siteConfig } from "@/data/site";
import { BrandMark } from "@/components/layout/Navbar";
import { RollText } from "@/components/motion/MotionPrimitives";

const footerNav = [
  { name: "Home", href: "/" },
  { name: "Who We Are", href: "/about" },
  { name: "What We Create", href: "/services" },
  { name: "Our Approach", href: "/experience" },
  { name: "The Work", href: "/projects" },
  { name: "Research", href: "/research" },
  { name: "Contact", href: "/contact" },
];

const footerServices = [
  { name: "Web Design", href: "/services#website-design" },
  { name: "Development", href: "/services#website-development" },
  { name: "E-commerce", href: "/services#e-commerce" },
  { name: "Interactive", href: "/services#interactive-3d" },
  { name: "Branding", href: "/services#brand-kits-identity" },
  { name: "Apps", href: "/services#apps-saas" },
  { name: "AI", href: "/services#ai-automation" },
];

export const Footer = () => {
  const year = new Date().getFullYear();
  const [localTime, setLocalTime] = useState("");

  useEffect(() => {
    const tick = () => {
      try {
        const str = new Intl.DateTimeFormat(undefined, {
          hour: "2-digit",
          minute: "2-digit",
          hour12: true,
        }).format(new Date());
        setLocalTime(str);
      } catch {
        setLocalTime("");
      }
    };
    tick();
    const id = setInterval(tick, 30000);
    return () => clearInterval(id);
  }, []);

  return (
    <footer
      id="footer"
      data-chapter="dark"
      data-tone="dark"
      className="relative bg-black text-[#f4f4f2] border-t border-white/[0.08] pt-10 pb-24 overflow-hidden no-print"
    >
      {/* Subtle concentric orbital ring graphic (mirrors teseract.in data-ft-ring) */}
      <svg
        viewBox="0 0 1440 420"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute -top-10 left-1/2 -translate-x-1/2 w-[1440px] max-w-none opacity-[0.06]"
      >
        <circle cx="1100" cy="220" r="340" stroke="#f4f4f2" strokeWidth="1" />
        <circle cx="1100" cy="220" r="240" stroke="#f4f4f2" strokeWidth="1" />
        <circle cx="1100" cy="220" r="140" stroke="#f4f4f2" strokeWidth="1" />
      </svg>

      <div className="relative max-w-[1344px] mx-auto px-6 md:px-12 flex flex-col gap-16">
        <div className="flex items-center justify-between text-[12px] tracking-[0.04em] text-[#f4f4f2]/50">
          <span className="tabular-nums">
            {localTime ? `${localTime} — your local time` : "— your local time"}
          </span>
          <span className="hidden sm:inline uppercase tracking-[0.1em] text-[11px]">
            Chennai, India · Remote Worldwide
          </span>
        </div>

        <div className="py-6 flex flex-col lg:flex-row lg:items-end justify-between gap-10">
          <div className="max-w-2xl space-y-4">
            <h2 className="text-[40px] md:text-[56px] font-light leading-[1.08] tracking-[-0.04em] text-[#f4f4f2]">
              Have an idea?
            </h2>
            <p className="text-[16px] md:text-[18px] font-light leading-[1.6] text-[#f4f4f2]/65 max-w-xl">
              You don&apos;t need a perfect brief. You don&apos;t need to know
              exactly what you need. Just bring us the idea. We&apos;ll figure
              out the rest together.
            </p>
          </div>

          <div className="flex flex-col items-start lg:items-end gap-4">
            <Link
              href="/contact"
              className="group inline-flex items-center gap-3 rounded-[16px] bg-[#f4f4f2] text-[#0b0b0b] px-7 py-4 text-[15px] font-medium tracking-[-0.01em] hover:bg-white transition-transform duration-200 hover:scale-[1.02] active:scale-[0.98]"
            >
              <span className="w-6 h-6 rounded-full bg-black text-[#f4f4f2] flex items-center justify-center transition-transform duration-300 group-hover:rotate-45">
                <BrandMark className="w-3.5 h-3.5" />
              </span>
              <RollText>You + Start a Project</RollText>
            </Link>
            <span className="text-[13px] font-light text-[#f4f4f2]/50">
              Digital experiences, built around you.
            </span>
          </div>
        </div>

        <div className="border-t border-b border-white/[0.08] py-8 flex flex-col gap-6">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <Link
              href="/"
              className="flex items-center gap-2.5 text-[#f4f4f2] shrink-0"
            >
              <BrandMark className="w-5 h-5" />
              <span className="text-[12px] font-medium tracking-[0.22em] uppercase">
                {siteConfig.name}
              </span>
            </Link>

            <nav
              aria-label="Footer Navigation"
              className="flex flex-wrap items-center gap-1"
            >
              {footerNav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="px-3 py-1.5 rounded-[10px] text-[13px] text-[#f4f4f2]/65 hover:text-[#f4f4f2] hover:bg-white/[0.06] transition-colors"
                >
                  {item.name}
                </Link>
              ))}
            </nav>

            <div className="flex flex-wrap items-center gap-4 text-[13px] text-[#f4f4f2]/65">
              <a
                href={siteConfig.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#f4f4f2] transition-colors"
              >
                LinkedIn
              </a>
              <a
                href={siteConfig.github}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#f4f4f2] transition-colors"
              >
                GitHub
              </a>
              <a
                href={siteConfig.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#f4f4f2] transition-colors"
              >
                WhatsApp
              </a>
              <a
                href={`mailto:${siteConfig.email}`}
                className="hover:text-[#f4f4f2] transition-colors"
              >
                Email
              </a>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[12px] text-[#f4f4f2]/50 pt-4 border-t border-white/[0.05]">
            <span className="text-[#f4f4f2]/75 font-medium">Services:</span>
            {footerServices.map((svc, idx) => (
              <span key={svc.name} className="inline-flex items-center gap-3">
                <Link
                  href={svc.href}
                  className="hover:text-[#f4f4f2] transition-colors"
                >
                  {svc.name}
                </Link>
                {idx < footerServices.length - 1 && (
                  <span className="text-white/20">·</span>
                )}
              </span>
            ))}
          </div>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-[12px] text-[#f4f4f2]/45">
          <div className="flex flex-wrap items-center gap-4">
            <span>
              © {year} {siteConfig.name} · NEXORA DIGITAL. All rights reserved.
            </span>
            <Link
              href="/resume"
              className="hover:text-[#f4f4f2] transition-colors"
            >
              Resume
            </Link>
            <Link
              href="/tech-stack"
              className="hover:text-[#f4f4f2] transition-colors"
            >
              Tech Stack
            </Link>
          </div>
          <span className="uppercase tracking-[0.14em] text-[11px] text-[#f4f4f2]/60">
            Built different. Built for you.
          </span>
        </div>
      </div>
    </footer>
  );
};

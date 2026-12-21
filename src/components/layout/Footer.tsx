"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { siteConfig } from "@/data/site";
import { projects } from "@/data/projects";
import { BrandMark } from "@/components/layout/Navbar";
import { RollText } from "@/components/motion/MotionPrimitives";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

const footerNav = [
  { name: "Home", href: "/" },
  { name: "Who We Are", href: "/about" },
  { name: "What We Create", href: "/services" },
  { name: "Our Approach", href: "/experience" },
  { name: "The Work", href: "/projects" },
  { name: "Client Stories", href: "/client-stories" },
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

const arcProjects = projects.filter((p) => Boolean(p.image)).slice(0, 12);

// Symmetric orbital semi-circle angles (degrees around bottom center)
const ARC_ANGLES = [-76, -60, -44, -28, -12, 12, 28, 44, 60, 76];

export const Footer = () => {
  const year = new Date().getFullYear();
  const pathname = usePathname();
  const isContactPage = pathname === "/contact";
  const prefersReduced = usePrefersReducedMotion();
  const [localTime, setLocalTime] = useState("");
  const [arcOffset, setArcOffset] = useState(0);

  useEffect(() => {
    const tick = () => {
      try {
        const str = new Intl.DateTimeFormat(undefined, {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: true,
        }).format(new Date());
        setLocalTime(str);
      } catch {
        setLocalTime("");
      }
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    if (prefersReduced || isContactPage || arcProjects.length === 0) return;
    const id = setInterval(() => {
      setArcOffset((prev) => (prev + 1) % arcProjects.length);
    }, 3400);
    return () => clearInterval(id);
  }, [prefersReduced, isContactPage]);

  return (
    <footer
      id="footer"
      data-chapter="dark"
      data-tone="dark"
      className="relative bg-black text-[#f4f4f2] pt-14 md:pt-20 pb-20 overflow-hidden no-print"
    >
      {/* Subtle diagonal soft studio light beam across footer top */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 w-[680px] h-[480px] rotate-[-22deg] bg-[linear-gradient(180deg,rgba(255,255,255,0.06)_0%,rgba(255,255,255,0.015)_50%,transparent_100%)] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 w-[520px] h-[420px] bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.045)_0%,transparent_68%)]"
      />

      <div className="relative max-w-[1344px] mx-auto px-6 md:px-12 flex flex-col gap-12">
        {isContactPage ? (
          /* Contact page giant spaced wordmark footer variant (reference.mp4 Sheet 10) */
          <div className="pt-4 pb-8 flex flex-col gap-10">
            <div className="flex items-center justify-between text-[12px] tracking-[0.06em] text-[#f4f4f2]/55">
              <span className="tabular-nums">
                {localTime ? `${localTime} — your local time` : "— your local time"}
              </span>
              <span className="hidden sm:inline text-[#f4f4f2]/55">
                Build beyond the ordinary.
              </span>
            </div>

            <div className="py-6 md:py-10 text-center select-none overflow-hidden">
              <div className="text-[clamp(28px,6.8vw,100px)] font-light tracking-[0.2em] leading-none text-[#f4f4f2] uppercase pl-[0.2em] whitespace-nowrap">
                {siteConfig.name}
              </div>
              <div className="mt-4 md:mt-6 text-[12px] sm:text-[18px] md:text-[22px] font-light tracking-[0.52em] text-[#f4f4f2]/65 uppercase pl-[0.52em] whitespace-nowrap">
                NEXORA DIGITAL
              </div>
            </div>
          </div>
        ) : (
          /* Standard page orbital semi-circle project arc CTA (reference.mp4 Sheets 4, 6, 7, 8, 9, 10) */
          <div className="relative min-h-[420px] sm:min-h-[480px] md:min-h-[540px] flex flex-col items-center justify-end pb-6 pt-28 md:pt-36 overflow-hidden">
            {/* Orbital curved arc of rounded-square project preview cards */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-[18%] sm:top-[12%] md:top-[10%] left-1/2 -translate-x-1/2 w-[900px] sm:w-[1100px] md:w-[1260px] h-[520px]"
            >
              {ARC_ANGLES.map((angleDeg, idx) => {
                const rad = ((angleDeg - 90) * Math.PI) / 180;
                const radiusX = 430;
                const radiusY = 300;
                const x = Math.cos(rad) * radiusX;
                const y = Math.sin(rad) * radiusY;
                const proj = arcProjects[(idx + arcOffset) % arcProjects.length];
                if (!proj?.image) return null;
                const edgeFade = Math.abs(angleDeg) > 62 ? 0.55 : Math.abs(angleDeg) > 40 ? 0.85 : 1;
                return (
                  <Link
                    key={`${idx}-${proj.slug}`}
                    href={`/projects/${proj.slug}`}
                    tabIndex={-1}
                    style={{
                      transform: `translate(-50%, -50%) translate(${x}px, ${y + 295}px) rotate(${angleDeg * 0.88}deg)`,
                      opacity: edgeFade,
                    }}
                    className="pointer-events-auto absolute left-1/2 top-0 w-[68px] h-[68px] sm:w-[88px] sm:h-[88px] md:w-[104px] md:h-[104px] rounded-[18px] md:rounded-[22px] overflow-hidden border border-white/[0.16] bg-[#141414] shadow-[0_18px_40px_rgba(0,0,0,0.85)] transition-all duration-700 ease-out hover:scale-110 hover:z-20 hover:opacity-100 hover:border-white/45"
                  >
                    <Image
                      src={proj.image}
                      alt={proj.title}
                      fill
                      sizes="110px"
                      className="object-cover object-top"
                    />
                  </Link>
                );
              })}
              {/* Subtle radial glow beneath cards */}
              <div className="absolute left-1/2 top-[280px] -translate-x-1/2 -translate-y-1/2 w-[560px] h-[240px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(247,168,88,0.12)_0%,rgba(255,255,255,0.03)_45%,transparent_72%)]" />
            </div>

            {/* Bottom fade mask framing the arc smoothly into pitch black */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black via-black/85 to-transparent"
            />

            {/* Centered Clock + Headline + White Start a Project Pill */}
            <div className="relative z-10 text-center flex flex-col items-center gap-4 max-w-md mx-auto">
              <span className="text-[11px] sm:text-[12px] tracking-[0.06em] text-[#f4f4f2]/60 tabular-nums">
                {localTime ? `${localTime} — your local time` : "— your local time"}
              </span>

              <h2 className="text-[40px] sm:text-[50px] md:text-[56px] font-light leading-[1.04] tracking-[-0.04em] text-[#f4f4f2]">
                Have an idea?
              </h2>

              <p className="text-[13px] sm:text-[14px] font-light leading-[1.6] text-[#f4f4f2]/62 max-w-sm">
                You don&apos;t need a perfect brief. You don&apos;t need to know
                exactly what you need. Just bring us the idea. We&apos;ll figure
                out the rest together.
              </p>

              <Link
                href="/contact"
                className="group mt-2 inline-flex items-center gap-2.5 rounded-[14px] bg-[#f4f4f2] text-[#0b0b0b] px-5 py-3 text-[13px] font-medium tracking-[-0.01em] hover:bg-white transition-transform duration-200 hover:scale-[1.03] active:scale-[0.98]"
              >
                <span className="w-5 h-5 rounded-full bg-black text-[#f4f4f2] flex items-center justify-center transition-transform duration-300 group-hover:rotate-45">
                  <BrandMark className="w-3 h-3" />
                </span>
                <RollText>Start a Project</RollText>
              </Link>
            </div>
          </div>
        )}

        {/* Bottom Navigation Bar */}
        <div className="border-t border-white/[0.08] pt-8 flex flex-col gap-5">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="flex flex-col gap-1.5 shrink-0">
              <Link
                href="/"
                className="flex items-center gap-2.5 text-[#f4f4f2]"
              >
                <BrandMark className="w-5 h-5" />
                <div className="flex flex-col leading-none">
                  <span className="text-[12px] font-medium tracking-[0.22em] uppercase">
                    {siteConfig.name}
                  </span>
                  <span className="text-[8px] tracking-[0.28em] text-[#f4f4f2]/55 uppercase mt-1">
                    NEXORA DIGITAL
                  </span>
                </div>
              </Link>
              <span className="text-[11px] text-[#f4f4f2]/45">
                Digital experiences, built around you.
              </span>
            </div>

            <div className="flex flex-col items-start lg:items-center gap-2">
              <nav
                aria-label="Footer Navigation"
                className="flex flex-wrap items-center gap-x-4 gap-y-1"
              >
                {footerNav.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="text-[12px] text-[#f4f4f2]/70 hover:text-[#f4f4f2] transition-colors"
                  >
                    {item.name}
                  </Link>
                ))}
              </nav>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-[#f4f4f2]/45">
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

            <div className="flex flex-wrap items-center gap-4 text-[12px] text-[#f4f4f2]/70 shrink-0">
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

          <div className="border-t border-white/[0.06] pt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-[11px] text-[#f4f4f2]/45">
            <div className="flex flex-wrap items-center gap-4">
              <span>
                © {year} {siteConfig.name} · NEXORA DIGITAL. All rights reserved.
              </span>
              <Link href="/research" className="hover:text-[#f4f4f2] transition-colors">
                Research
              </Link>
              <Link href="/resume" className="hover:text-[#f4f4f2] transition-colors">
                Resume
              </Link>
              <Link href="/tech-stack" className="hover:text-[#f4f4f2] transition-colors">
                Tech Stack
              </Link>
              <Link href="/privacy" className="hover:text-[#f4f4f2] transition-colors">
                Privacy policy
              </Link>
              <Link href="/accessibility" className="hover:text-[#f4f4f2] transition-colors">
                Accessibility
              </Link>
            </div>
            <span className="uppercase tracking-[0.12em] text-[10px] text-[#f4f4f2]/65">
              Built different. Built for you.
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};

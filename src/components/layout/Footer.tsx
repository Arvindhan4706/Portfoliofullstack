"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { siteConfig } from "@/data/site";
import { projects } from "@/data/projects";
import { BrandMark } from "@/components/layout/Navbar";
import { RollText } from "@/components/motion/MotionPrimitives";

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

const wheelProjects = projects.filter((p) => Boolean(p.image));

// 12 spokes spaced every 15deg from 0deg to 165deg, each holding 2 opposite cards = 24 cards full 360° wheel
const WHEEL_SPOKES = Array.from({ length: 12 }, (_, i) => i * 15);

export const Footer = () => {
  const year = new Date().getFullYear();
  const pathname = usePathname();
  const isContactPage = pathname === "/contact";
  const [localTime, setLocalTime] = useState("");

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

  return (
    <footer
      id="footer"
      data-chapter="dark"
      data-tone="dark"
      className="relative ft-sheet text-[#f4f4f2] pt-14 md:pt-20 pb-20 no-print"
    >
      {/* Subtle 45deg diagonal light streaks mirroring teseract.in .ft__streak */}
      <span aria-hidden="true" className="ft-streak left-[12%]" />
      <span aria-hidden="true" className="ft-streak left-[44%] opacity-[0.035]" />
      <span aria-hidden="true" className="ft-streak left-[74%] opacity-[0.04]" />

      <div className="relative z-10 max-w-[1344px] mx-auto px-6 md:px-12 flex flex-col gap-12">
        {isContactPage ? (
          /* Contact page giant single-line spaced wordmark footer variant (reference.mp4 Sheet 10) */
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
                Teseract Creative Studios
              </div>
            </div>
          </div>
        ) : (
          /* Continuous 360-degree rotating Ferris-wheel card ring (24 cards, zero top gap!) */
          <div className="relative min-h-[430px] sm:min-h-[490px] md:min-h-[550px] flex flex-col items-center justify-end pb-8 pt-36 md:pt-44 overflow-hidden -mx-6 md:-mx-12 px-6 md:px-12">
            <div className="ft-wheel-wrap">
              <div className="ft-wheel">
                {WHEEL_SPOKES.map((angle, i) => {
                  const topProj = wheelProjects[i % wheelProjects.length];
                  const botProj =
                    wheelProjects[(i + 7) % wheelProjects.length];
                  if (!topProj?.image || !botProj?.image) return null;
                  return (
                    <div
                      key={angle}
                      style={{ transform: `rotate(${angle}deg)` }}
                      className="pointer-events-none absolute top-0 left-1/2 w-[96px] md:w-[110px] h-full -ml-[48px] md:-ml-[55px] flex flex-col justify-between items-center"
                    >
                      <Link
                        href={`/projects/${topProj.slug}`}
                        tabIndex={-1}
                        aria-label={topProj.title}
                        className="pointer-events-auto relative block w-[96px] h-[96px] md:w-[110px] md:h-[110px] rounded-[20px] md:rounded-[22px] overflow-hidden border border-white/[0.12] bg-[#141414] shadow-[0_18px_40px_rgba(0,0,0,0.8)] transition-transform duration-300 hover:scale-110 hover:border-white/45"
                      >
                        <Image
                          src={topProj.image}
                          alt={topProj.title}
                          fill
                          sizes="110px"
                          loading="eager"
                          className="object-cover object-top"
                        />
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/25 to-transparent"
                        />
                      </Link>
                      <Link
                        href={`/projects/${botProj.slug}`}
                        tabIndex={-1}
                        aria-label={botProj.title}
                        className="pointer-events-auto relative block w-[96px] h-[96px] md:w-[110px] md:h-[110px] rounded-[20px] md:rounded-[22px] overflow-hidden border border-white/[0.12] bg-[#141414] shadow-[0_18px_40px_rgba(0,0,0,0.8)] rotate-180 transition-transform duration-300 hover:scale-110 hover:border-white/45"
                      >
                        <Image
                          src={botProj.image}
                          alt={botProj.title}
                          fill
                          sizes="110px"
                          loading="eager"
                          className="object-cover object-top"
                        />
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/25 to-transparent"
                        />
                      </Link>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Warm radial center glow + smooth bottom fade mask */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 bottom-12 -translate-x-1/2 w-[560px] h-[260px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(247,168,88,0.1)_0%,rgba(255,255,255,0.03)_45%,transparent_72%)]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-black via-black/90 to-transparent z-[2]"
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
                    Teseract Creative Studios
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
                © {year} {siteConfig.name} · Teseract Creative Studios. All rights reserved.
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

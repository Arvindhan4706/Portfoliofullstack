"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { siteConfig } from "@/data/site";
import { RollText, STUDIO_EASE } from "@/components/motion/MotionPrimitives";

const navItems = [
  { name: "Home", href: "/" },
  { name: "Who We Are", href: "/about" },
  { name: "What We Create", href: "/services" },
  { name: "Our Approach", href: "/experience" },
  { name: "The Work", href: "/projects" },
  { name: "Client Stories", href: "/client-stories" },
];

const drawerLinks = [
  { name: "Home", href: "/" },
  { name: "Who We Are", href: "/about" },
  { name: "What We Create", href: "/services" },
  { name: "Our Approach", href: "/experience" },
  { name: "The Work", href: "/projects" },
  { name: "Client Stories", href: "/client-stories" },
  { name: "Research", href: "/research" },
  { name: "Tech Stack", href: "/tech-stack" },
  { name: "Teseract Creative Studios", href: "/nexora" },
  { name: "Resume", href: "/resume" },
];

export const BrandMark = ({ className = "w-6 h-6" }: { className?: string }) => (
  <svg
    viewBox="0 0 100 100"
    fill="currentColor"
    aria-hidden="true"
    className={className}
  >
    <path d="M50 0.73 L92.11 73.66 L7.89 73.66Z M6.14 24.03 L47.76 0 L6.14 55.27Z M66.81 8.41 L93.86 24.03 L93.86 72.09Z M8.38 75.97 L77.05 84.38 L50 100Z" />
  </svg>
);

export const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [hoveredHref, setHoveredHref] = useState<string | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  useEffect(() => {
    const onEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape" && mobileMenuOpen) setMobileMenuOpen(false);
    };
    window.addEventListener("keydown", onEscape);
    return () => window.removeEventListener("keydown", onEscape);
  }, [mobileMenuOpen]);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <header className="fixed top-0 inset-x-0 z-50 h-20 bg-transparent no-print">
      <div className="max-w-[1440px] mx-auto h-full px-6 md:px-12 flex items-center justify-between gap-6">
        {/* Left — Brand Mark & Stacked Wordmark (inverts automatically on light chapters!) */}
        <Link
          href="/"
          onClick={() => setMobileMenuOpen(false)}
          className="ts-header-brand group flex items-center gap-2.5 shrink-0"
        >
          <BrandMark className="w-7 h-7 transition-transform duration-500 ease-out group-hover:rotate-60" />
          <div className="flex flex-col leading-none">
            <span className="text-[13px] font-medium tracking-[0.22em] uppercase">
              {siteConfig.name}
            </span>
            <span className="text-[9px] font-normal tracking-[0.26em] opacity-65 uppercase mt-1">
              Teseract Creative Studios
            </span>
          </div>
        </Link>

        {/* Center — Floating Capsule Navigation with sliding hover + active pills */}
        <nav
          aria-label="Primary Navigation"
          onMouseLeave={() => setHoveredHref(null)}
          className="ts-nav-capsule hidden lg:flex items-center gap-0.5 rounded-full backdrop-blur-xl p-1.5"
        >
          {navItems.map((item) => {
            const active = isActive(item.href);
            const hovered = hoveredHref === item.href && !active;
            return (
              <Link
                key={item.href}
                href={item.href}
                onMouseEnter={() => setHoveredHref(item.href)}
                aria-current={active ? "page" : undefined}
                className={`relative px-4 py-1.5 rounded-full text-[13px] tracking-[-0.01em] transition-colors duration-200 whitespace-nowrap ${
                  active ? "ts-nav-link-active font-medium" : "ts-nav-link"
                }`}
              >
                {hovered && (
                  <motion.span
                    layoutId="ts-nav-hover-pill"
                    transition={{ type: "spring", stiffness: 520, damping: 38 }}
                    className="ts-nav-hover-bg absolute inset-0 rounded-full -z-0"
                  />
                )}
                {active && (
                  <motion.span
                    layoutId="ts-nav-active-pill"
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    className="ts-nav-pill-bg absolute inset-0 rounded-full -z-0"
                  />
                )}
                <span className="relative z-10">{item.name}</span>
              </Link>
            );
          })}
        </nav>

        {/* Right — Adaptive Pill Contact CTA with text roll */}
        <div className="flex items-center gap-3 shrink-0">
          <Link
            href="/contact"
            className="ts-header-cta group hidden sm:inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full text-[13px] font-medium tracking-[-0.01em] hover:scale-[1.03] active:scale-[0.98]"
          >
            <RollText>Contact</RollText>
            <ArrowUpRight size={14} strokeWidth={2} aria-hidden="true" />
          </Link>

          <button
            type="button"
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="ts-nav-burger lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border backdrop-blur-md"
          >
            {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Full-Screen Overlay Mobile Navigation */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.28, ease: STUDIO_EASE }}
            className="lg:hidden fixed inset-0 z-50 bg-black/98 backdrop-blur-xl px-6 py-6 flex flex-col overflow-y-auto"
          >
            <div className="flex items-center justify-between mb-12">
              <Link
                href="/"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-2.5 text-[#f4f4f2]"
              >
                <BrandMark className="w-6 h-6" />
                <span className="text-[12px] font-medium tracking-[0.22em] uppercase">
                  {siteConfig.name}
                </span>
              </Link>
              <button
                type="button"
                aria-label="Close menu"
                onClick={() => setMobileMenuOpen(false)}
                className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-white/15 text-[#f4f4f2]"
              >
                <X size={18} />
              </button>
            </div>

            <nav className="flex flex-col gap-3 flex-1">
              {drawerLinks.map((link, idx) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    duration: 0.28,
                    delay: 0.03 + idx * 0.03,
                    ease: STUDIO_EASE,
                  }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`block py-2 text-[32px] font-light tracking-[-0.04em] leading-tight transition-colors ${
                      isActive(link.href)
                        ? "text-[#f4f4f2]"
                        : "text-[#f4f4f2]/50 hover:text-[#f4f4f2]"
                    }`}
                  >
                    {link.name}
                  </Link>
                </motion.div>
              ))}
            </nav>

            <div className="pt-8 border-t border-white/10 mt-8">
              <Link
                href="/contact"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-4 rounded-[16px] bg-[#f4f4f2] text-black text-[15px] font-medium"
              >
                <span>Start a Project</span>
                <ArrowUpRight size={16} />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

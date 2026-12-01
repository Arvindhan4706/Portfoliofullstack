"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { siteConfig } from "@/data/site";
import { Menu, X, ArrowUpRight, FileText } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const prefersReduced = usePrefersReducedMotion();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 18);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape" && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, [mobileMenuOpen]);

  const closeMenu = () => setMobileMenuOpen(false);

  const isActive = (href: string) => {
    if (href === "/projects") return pathname.startsWith("/projects");
    if (href === "/research") return pathname.startsWith("/research");
    return false;
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 no-print ${
        isScrolled
          ? "bg-[#0b0c10]/85 backdrop-blur-xl border-b border-white/10"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-20 flex items-center justify-between gap-6">
        {/* Brand */}
        <Link
          href="/"
          onClick={closeMenu}
          className="group flex items-center gap-3 z-50 shrink-0"
        >
          <span className="h-8 w-8 rounded-lg bg-surface-elevated border border-white/15 flex items-center justify-center font-mono text-xs font-semibold text-emerald-400 group-hover:border-emerald-400/50 transition-colors">
            AS
          </span>
          <div className="flex flex-col">
            <span className="font-display text-base font-semibold tracking-tight text-foreground leading-none">
              {siteConfig.name}
            </span>
            <span className="font-mono text-[10px] tracking-wider uppercase text-muted-foreground mt-1">
              AI &amp; Full-Stack
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-1 rounded-full bg-surface/80 border border-white/10 px-2 py-1.5 backdrop-blur-md"
        >
          {siteConfig.navLinks.map((link) => {
            const active = isActive(link.href);
            return (
              <Link
                key={link.name}
                href={link.href}
                className={`relative px-3.5 py-1.5 rounded-full text-xs font-medium tracking-wide transition-colors ${
                  active
                    ? "text-foreground bg-white/10"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {link.name}
              </Link>
            );
          })}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden lg:flex items-center gap-3 shrink-0">
          <Link
            href="/resume"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-medium text-muted-foreground hover:text-foreground border border-white/10 hover:border-white/25 transition-colors"
          >
            <FileText size={14} />
            Resume
          </Link>
          <a
            href={siteConfig.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 px-3.5 py-2 rounded-full text-xs font-medium text-muted-foreground hover:text-foreground border border-white/10 hover:border-white/25 transition-colors"
          >
            GitHub
            <ArrowUpRight size={13} />
          </a>
          <Link
            href="/#contact"
            className="inline-flex items-center gap-1.5 bg-emerald-500 text-[#06130e] px-4 py-2 rounded-full text-xs font-semibold hover:bg-emerald-400 transition-colors"
          >
            Contact Me
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          className="lg:hidden p-2.5 z-50 rounded-lg border border-white/10 bg-surface/80 text-foreground"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileMenuOpen}
        >
          {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReduced ? undefined : { opacity: 0, y: -12 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 h-screen bg-[#0b0c10] z-40 flex flex-col justify-between pt-24 pb-10 px-6 lg:hidden overflow-y-auto"
              role="dialog"
              aria-modal="true"
              aria-label="Mobile navigation"
            >
              <nav className="flex flex-col gap-2">
                {siteConfig.navLinks.map((link) => (
                  <Link
                    key={link.name}
                    href={link.href}
                    onClick={closeMenu}
                    className="py-3 border-b border-white/10 font-display text-2xl font-medium text-foreground/90 hover:text-emerald-400 transition-colors flex items-center justify-between"
                  >
                    <span>{link.name}</span>
                    <ArrowUpRight size={18} className="text-muted-foreground" />
                  </Link>
                ))}
                <Link
                  href="/resume"
                  onClick={closeMenu}
                  className="py-3 border-b border-white/10 font-display text-2xl font-medium text-foreground/90 hover:text-emerald-400 transition-colors flex items-center justify-between"
                >
                  <span>Resume</span>
                  <FileText size={18} className="text-muted-foreground" />
                </Link>
              </nav>

              <div className="pt-8 space-y-3">
                <Link
                  href="/#contact"
                  onClick={closeMenu}
                  className="inline-flex items-center justify-center bg-emerald-500 text-[#06130e] px-6 py-3.5 rounded-full text-sm font-semibold w-full"
                >
                  Contact Me
                </Link>
                <div className="grid grid-cols-2 gap-3">
                  <a
                    href={siteConfig.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 border border-white/15 bg-surface px-4 py-3 rounded-full text-xs font-medium text-foreground"
                  >
                    GitHub
                    <ArrowUpRight size={14} />
                  </a>
                  <a
                    href={siteConfig.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 border border-white/15 bg-surface px-4 py-3 rounded-full text-xs font-medium text-foreground"
                  >
                    LinkedIn
                    <ArrowUpRight size={14} />
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
};

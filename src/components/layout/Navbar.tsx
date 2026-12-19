"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { siteConfig } from "@/data/site";
import { STUDIO_EASE } from "@/components/motion/MotionPrimitives";

const navItems = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Services", href: "/services" },
  { name: "Projects", href: "/projects" },
  { name: "Tech Stack", href: "/tech-stack" },
];

const drawerLinks = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Services", href: "/services" },
  { name: "Projects", href: "/projects" },
  { name: "Tech Stack", href: "/tech-stack" },
  { name: "Experience", href: "/experience" },
  { name: "Research", href: "/research" },
  { name: "NEXORA DIGITAL", href: "/nexora" },
  { name: "Resume", href: "/resume" },
];

export const Navbar = () => {
  const [bannerVisible, setBannerVisible] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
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
    <>
      {/* 01. Netflix-Inspired Preloader Concept Banner (Dismissible) */}
      <AnimatePresence initial={false}>
        {bannerVisible && (
          <motion.div
            initial={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0, paddingTop: 0, paddingBottom: 0 }}
            transition={{ duration: 0.28, ease: STUDIO_EASE }}
            className="bg-surface-container-low border-b border-outline-variant px-6 py-1.5 flex items-center justify-between overflow-hidden no-print"
          >
            <div className="flex items-center gap-2">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
              </span>
              <span className="font-label text-[10px] leading-[14px] tracking-[0.1em] text-on-surface-variant uppercase">
                SYSTEM READY {"//"} NEXORA DIGITAL STUDIO EDITION
              </span>
            </div>
            <button
              type="button"
              onClick={() => setBannerVisible(false)}
              className="font-label text-[10px] leading-[14px] tracking-[0.1em] text-on-surface-variant hover:text-on-surface uppercase transition-colors"
            >
              Dismiss
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 02. Floating Navigation (Shared Shell) */}
      <header className="sticky top-0 z-50 bg-surface-container-low/95 backdrop-blur-md border-b border-outline-variant no-print">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between gap-6">
          <Link
            href="/"
            onClick={() => setMobileMenuOpen(false)}
            className="group flex items-center gap-2 shrink-0"
          >
            <span className="w-2.5 h-6 bg-primary rounded-sm transition-transform duration-300 group-hover:scale-y-110" />
            <span className="font-headline text-[18px] leading-[24px] font-semibold tracking-[-0.01em] text-on-surface uppercase">
              {siteConfig.name}
            </span>
          </Link>

          <nav
            className="hidden md:flex items-center gap-8"
            aria-label="Primary Navigation"
          >
            {navItems.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`relative py-1 font-label text-[11px] leading-[16px] tracking-[0.08em] font-medium uppercase transition-colors ${
                    active
                      ? "text-on-surface"
                      : "text-on-surface-variant hover:text-on-surface"
                  }`}
                >
                  {item.name}
                  {active && (
                    <motion.span
                      layoutId="navbar-active-underline"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-x-0 -bottom-0.5 h-[2px] bg-primary rounded-full"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-4">
            <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
              <Link
                href="/contact"
                className="hidden sm:inline-flex items-center justify-center gap-1 px-6 py-2 rounded bg-gradient-to-r from-primary to-primary-container text-on-primary border border-primary font-label text-[13px] leading-[18px] tracking-[0.06em] font-semibold uppercase"
              >
                Contact
              </Link>
            </motion.div>
            <button
              type="button"
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded bg-surface-container border border-outline text-on-surface hover:border-primary transition-colors"
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                onClick={() => setMobileMenuOpen(false)}
                aria-hidden="true"
                className="md:hidden fixed inset-0 z-40 bg-black/70 backdrop-blur-xs"
              />
              <motion.div
                role="dialog"
                aria-modal="true"
                aria-label="Mobile Navigation"
                initial={{ x: "100%" }}
                animate={{ x: 0 }}
                exit={{ x: "100%" }}
                transition={{ duration: 0.32, ease: STUDIO_EASE }}
                className="md:hidden fixed inset-y-0 right-0 z-50 bg-surface-container border-l border-outline p-8 text-on-surface w-full max-w-xs min-h-screen flex flex-col overflow-y-auto shadow-2xl"
              >
                <div className="flex items-center justify-between mb-8">
                  <span className="font-headline text-[18px] font-semibold text-on-surface uppercase">
                    MENU
                  </span>
                  <button
                    type="button"
                    aria-label="Close menu"
                    onClick={() => setMobileMenuOpen(false)}
                    className="p-1 text-on-surface-variant hover:text-on-surface"
                  >
                    <X size={22} />
                  </button>
                </div>
                <nav className="flex flex-col gap-4">
                  {drawerLinks.map((link, idx) => (
                    <motion.div
                      key={link.href}
                      initial={{ opacity: 0, x: 14 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        duration: 0.25,
                        delay: 0.04 + idx * 0.03,
                        ease: STUDIO_EASE,
                      }}
                    >
                      <Link
                        href={link.href}
                        onClick={() => setMobileMenuOpen(false)}
                        className={`block font-headline text-[24px] leading-[30px] font-bold transition-colors ${
                          isActive(link.href)
                            ? "text-primary"
                            : "text-on-surface-variant hover:text-on-surface"
                        }`}
                      >
                        {link.name}
                      </Link>
                    </motion.div>
                  ))}
                  <Link
                    href="/contact"
                    onClick={() => setMobileMenuOpen(false)}
                    className="mt-4 px-6 py-4 rounded bg-primary text-on-primary font-label text-[13px] tracking-[0.06em] font-semibold uppercase text-center"
                  >
                    Contact
                  </Link>
                </nav>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </header>
    </>
  );
};

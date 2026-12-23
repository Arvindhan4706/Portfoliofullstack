"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import {
  MotionConfig,
  motion,
  AnimatePresence,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
  useMotionValueEvent,
  type HTMLMotionProps,
} from "framer-motion";
import { ArrowUp, ArrowUpRight, Mail, MessageCircle, X } from "lucide-react";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { siteConfig } from "@/data/site";

export const STUDIO_EASE = [0.22, 1, 0.36, 1] as const;

export const RollText = ({ children }: { children: string }) => (
  <span className="btn-roll-wrap" aria-label={children}>
    <span className="btn-roll-inner" aria-hidden="true">
      <span>{children}</span>
      <span>{children}</span>
    </span>
  </span>
);

export const CornerDots = () => (
  <span className="ts-dots hidden sm:block" aria-hidden="true">
    <i />
    <i />
    <i />
    <i />
  </span>
);

/**
 * Reliable viewport visibility hook that triggers 220px before an element enters
 * the viewport and catches fast scroll/anchor jumps so text never stays hidden.
 */
export function useRevealInView(ref: React.RefObject<HTMLElement | null>): boolean {
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const checkPosition = () => {
      const rect = el.getBoundingClientRect();
      if (rect.top <= window.innerHeight + 220) {
        setShown(true);
        return true;
      }
      return false;
    };

    if (checkPosition()) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShown(true);
          observer.disconnect();
        }
      },
      { rootMargin: "220px 0px 220px 0px", threshold: 0 }
    );
    observer.observe(el);

    const onScroll = () => {
      if (checkPosition()) {
        window.removeEventListener("scroll", onScroll);
        observer.disconnect();
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, [ref]);

  return shown;
}

/**
 * Floating custom cursor pill matching teseract.in (.cursor-pill)
 */
const CursorPill = () => {
  const pillRef = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState<string>("");
  const [active, setActive] = useState(false);
  const prefersReduced = usePrefersReducedMotion();

  useEffect(() => {
    if (prefersReduced) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;

    let rafId = 0;
    let mx = -200;
    let my = -200;
    let px = -200;
    let py = -200;

    const animate = () => {
      px += (mx - px) * 0.22;
      py += (my - py) * 0.22;
      if (pillRef.current) {
        pillRef.current.style.transform = `translate(${px}px, ${py}px) scale(${active ? 1 : 0.72})`;
      }
      rafId = requestAnimationFrame(animate);
    };
    rafId = requestAnimationFrame(animate);

    const onMove = (e: MouseEvent) => {
      mx = e.clientX;
      my = e.clientY;
      const target = (e.target as HTMLElement | null)?.closest("[data-cursor]");
      if (target) {
        const text = target.getAttribute("data-cursor") || "View";
        setLabel(text);
        setActive(true);
      } else {
        setActive(false);
      }
    };

    const onLeave = () => setActive(false);

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, [prefersReduced, active]);

  if (prefersReduced) return null;

  return (
    <div
      ref={pillRef}
      aria-hidden="true"
      className={`cursor-pill hidden lg:flex ${active ? "is-on" : ""}`}
    >
      <span>{label}</span>
      <ArrowUpRight size={13} strokeWidth={2.2} />
    </div>
  );
};

const assistantPrompts = [
  "Hi, I'm the Teseract Creative Studios assistant. Ask me anything about the studio.",
  "Planning a website? Ask me how we work.",
  "Curious what we build? Ask me.",
  "Selling online? Ask me about online stores.",
  "Want to know how a project runs? Ask me.",
];

const assistantReplies: { q: string; a: string; href?: string; cta?: string }[] = [
  {
    q: "What do you build?",
    a: "Custom websites, e-commerce stores, interactive & 3D experiences, brand kits, SaaS platforms, dashboards, and AI & automation workflows.",
    href: "/services",
    cta: "See all services",
  },
  {
    q: "How does a project run?",
    a: "Understand, define, explore, design, refine, build, test, launch, and evolve — with direct progress updates straight from Arvindhan SM.",
    href: "/experience",
    cta: "Our approach",
  },
  {
    q: "Can I see your work?",
    a: "Every build is backed by real source code or a live deployment URL — 20 verified builds across web design, SaaS, client platforms, and AI systems.",
    href: "/projects",
    cta: "Explore The Work",
  },
];

const QuickLauncher = () => {
  const [open, setOpen] = useState(false);
  const [sayIdx, setSayIdx] = useState(0);
  const [showBubble, setShowBubble] = useState(true);
  const [nearFooter, setNearFooter] = useState(false);
  const [selectedReply, setSelectedReply] = useState<number | null>(null);
  const prefersReduced = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll();

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    setNearFooter(latest > 0.91);
  });

  useEffect(() => {
    if (prefersReduced || open) return;
    const id = setInterval(() => {
      setSayIdx((p) => (p + 1) % assistantPrompts.length);
    }, 5200);
    return () => clearInterval(id);
  }, [prefersReduced, open]);

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-3 no-print">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.95 }}
            transition={{ duration: 0.24, ease: STUDIO_EASE }}
            className="w-[300px] sm:w-[328px] rounded-[22px] border border-white/[0.14] bg-[#0e0e0e]/95 backdrop-blur-xl p-4 shadow-[0_28px_70px_rgba(0,0,0,0.85)] flex flex-col gap-3 text-[#f4f4f2]"
          >
            <div className="flex items-start justify-between gap-2 pb-2.5 border-b border-white/[0.08]">
              <div>
                <div className="text-[13px] font-medium">
                  Teseract Creative Studios Studio Assistant
                </div>
                <div className="text-[11px] text-[#f4f4f2]/55 mt-0.5">
                  Answers from this site. Anything else goes to Arvindhan.
                </div>
              </div>
              <button
                type="button"
                aria-label="Close assistant"
                onClick={() => setOpen(false)}
                className="p-1 text-[#f4f4f2]/50 hover:text-[#f4f4f2]"
              >
                <X size={15} />
              </button>
            </div>

            {/* Quick Q&A chips */}
            <div className="flex flex-col gap-1.5">
              {assistantReplies.map((item, idx) => (
                <button
                  key={item.q}
                  type="button"
                  onClick={() =>
                    setSelectedReply(selectedReply === idx ? null : idx)
                  }
                  className={`text-left px-3 py-2 rounded-[12px] text-[12px] border transition-colors ${
                    selectedReply === idx
                      ? "border-white/30 bg-white/[0.09] text-[#f4f4f2]"
                      : "border-white/[0.08] bg-white/[0.03] text-[#f4f4f2]/75 hover:bg-white/[0.07]"
                  }`}
                >
                  {item.q}
                </button>
              ))}
            </div>

            <AnimatePresence mode="wait">
              {selectedReply !== null && (
                <motion.div
                  key={selectedReply}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="rounded-[14px] bg-white/[0.05] border border-white/[0.08] p-3 text-[12px] leading-[1.55] text-[#f4f4f2]/80 space-y-2"
                >
                  <p>{assistantReplies[selectedReply].a}</p>
                  {assistantReplies[selectedReply].href && (
                    <Link
                      href={assistantReplies[selectedReply].href!}
                      onClick={() => setOpen(false)}
                      className="inline-flex items-center gap-1 text-[11px] font-medium text-[#f4f4f2] underline underline-offset-4"
                    >
                      {assistantReplies[selectedReply].cta}
                      <ArrowUpRight size={11} />
                    </Link>
                  )}
                </motion.div>
              )}
            </AnimatePresence>

            <div className="pt-2 border-t border-white/[0.08] flex flex-col gap-1.5">
              <Link
                href="/contact"
                onClick={() => setOpen(false)}
                className="flex items-center justify-between px-3.5 py-2.5 rounded-[12px] bg-[#f4f4f2] text-black text-[13px] font-medium hover:bg-white transition-colors"
              >
                <span>Start a Project</span>
                <ArrowUpRight size={14} />
              </Link>
              <div className="grid grid-cols-2 gap-1.5">
                <a
                  href={`mailto:${siteConfig.email}`}
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-center gap-1.5 px-2.5 py-2 rounded-[10px] border border-white/[0.1] text-[11px] text-[#f4f4f2]/80 hover:bg-white/[0.06] transition-colors"
                >
                  <Mail size={12} /> Email
                </a>
                <a
                  href={siteConfig.whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-center gap-1.5 px-2.5 py-2 rounded-[10px] border border-white/[0.1] text-[11px] text-[#f4f4f2]/80 hover:bg-white/[0.06] transition-colors"
                >
                  <MessageCircle size={12} /> WhatsApp
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Speech Bubble Prompt (rotating greetings matching teseract.in data-cc-say) */}
      <div className="flex items-center gap-2.5">
        <AnimatePresence mode="wait">
          {!open && showBubble && !nearFooter && (
            <motion.button
              key={sayIdx}
              type="button"
              onClick={() => setOpen(true)}
              initial={{ opacity: 0, x: 10, scale: 0.96 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 8 }}
              transition={{ duration: 0.28, ease: STUDIO_EASE }}
              className="hidden sm:flex items-center gap-2 max-w-[240px] rounded-[14px] border border-white/[0.14] bg-[#111111]/92 backdrop-blur-xl px-3.5 py-2 text-left text-[11px] leading-[1.35] text-[#f4f4f2]/85 shadow-[0_12px_30px_rgba(0,0,0,0.45)] hover:border-white/30 transition-colors"
            >
              <span>{assistantPrompts[sayIdx]}</span>
              <span
                role="button"
                aria-label="Hide greeting"
                onClick={(e) => {
                  e.stopPropagation();
                  setShowBubble(false);
                }}
                className="text-[#f4f4f2]/40 hover:text-[#f4f4f2] shrink-0"
              >
                <X size={11} />
              </span>
            </motion.button>
          )}
        </AnimatePresence>

        <div className="relative">
          {!open && !prefersReduced && (
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-full border border-white/30 animate-cc-ring"
            />
          )}
          <motion.button
            type="button"
            aria-label={open ? "Close assistant" : "Open assistant"}
            aria-expanded={open}
            onClick={() => setOpen((p) => !p)}
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.94 }}
            className="relative w-12 h-12 rounded-full bg-[#111111]/95 border border-white/[0.18] backdrop-blur-xl text-[#f4f4f2] flex items-center justify-center shadow-[0_12px_36px_rgba(0,0,0,0.55)] hover:border-white/40 transition-colors"
          >
            {open ? (
              <X size={18} aria-hidden="true" />
            ) : (
              <svg
                viewBox="0 0 100 100"
                fill="currentColor"
                aria-hidden="true"
                className="w-5 h-5"
              >
                <polygon points="50,4 11,26.5 34,50" />
                <polygon points="50,4 89,26.5 66,50" />
                <polygon points="50,18 76,68 24,68" />
                <polygon points="14,76 86,76 50,96" />
              </svg>
            )}
          </motion.button>
        </div>
      </div>
    </div>
  );
};

export const MotionProvider = ({ children }: { children: ReactNode }) => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 30,
    restDelta: 0.001,
  });
  const prefersReduced = usePrefersReducedMotion();
  const pathname = usePathname();
  const lenisRef = useRef<Lenis | null>(null);
  const [showTopBtn, setShowTopBtn] = useState(false);

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    setShowTopBtn(latest > 0.14);
  });

  // Scroll-driven Dark <-> Light chapter tone switcher (mirrors teseract.in .tone-veil)
  useEffect(() => {
    const html = document.documentElement;
    const setTone = (tone: "dark" | "light") => {
      if (html.getAttribute("data-tone-state") !== tone) {
        html.setAttribute("data-tone-state", tone);
        html.setAttribute("data-tone", tone);
      }
    };

    const detectChapter = () => {
      const chapters = Array.from(
        document.querySelectorAll<HTMLElement>("[data-chapter]")
      );
      if (chapters.length === 0) {
        setTone("dark");
        return;
      }
      const probeY = window.innerHeight * 0.42;
      let activeTone: "dark" | "light" = "dark";
      for (const el of chapters) {
        const rect = el.getBoundingClientRect();
        const atAttr = el.getAttribute("data-chapter-at");
        if (atAttr) {
          const frac = parseFloat(atAttr);
          const customProbe = Number.isFinite(frac)
            ? window.innerHeight * frac
            : probeY;
          if (rect.top <= customProbe && rect.bottom > customProbe) {
            activeTone =
              el.getAttribute("data-chapter") === "light" ? "light" : "dark";
            break;
          }
          continue;
        }
        if (rect.top <= probeY && rect.bottom > probeY) {
          activeTone =
            el.getAttribute("data-chapter") === "light" ? "light" : "dark";
          break;
        }
      }
      setTone(activeTone);
    };

    setTone("dark");
    detectChapter();
    window.addEventListener("scroll", detectChapter, { passive: true });
    window.addEventListener("resize", detectChapter, { passive: true });
    const t1 = setTimeout(detectChapter, 120);
    const t2 = setTimeout(detectChapter, 450);
    window.addEventListener("hashchange", detectChapter);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      window.removeEventListener("hashchange", detectChapter);
      window.removeEventListener("scroll", detectChapter);
      window.removeEventListener("resize", detectChapter);
    };
  }, [pathname]);

  useEffect(() => {
    if (prefersReduced) {
      lenisRef.current?.destroy();
      lenisRef.current = null;
      return;
    }

    const lenis = new Lenis({
      lerp: 0.085,
      smoothWheel: true,
      autoRaf: true,
      anchors: true,
      stopInertiaOnNavigate: true,
      respectReducedMotion: true,
    });

    lenisRef.current = lenis;
    return () => {
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [prefersReduced]);

  useEffect(() => {
    if (!window.location.hash && lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true });
    }
  }, [pathname]);

  const scrollToTop = () => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { duration: 1.1 });
    } else {
      window.scrollTo({ top: 0, behavior: prefersReduced ? "auto" : "smooth" });
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      {/* Full-viewport cross-fading tone veil (black over white canvas) */}
      <div className="tone-veil" aria-hidden="true" />
      {!prefersReduced && (
        <motion.div
          aria-hidden="true"
          style={{ scaleX, transformOrigin: "0% 50%" }}
          className="fixed top-0 left-0 right-0 h-[1.5px] z-[60] bg-[#fb2629] pointer-events-none no-print"
        />
      )}
      {children}
      <AnimatePresence>
        {showTopBtn && (
          <motion.button
            type="button"
            aria-label="Scroll back to top"
            onClick={scrollToTop}
            initial={{ opacity: 0, scale: 0.8, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 12 }}
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.94 }}
            transition={{ duration: 0.22, ease: STUDIO_EASE }}
            className="fixed bottom-6 left-6 z-40 w-10 h-10 rounded-full bg-[#111111]/90 border border-white/[0.14] backdrop-blur-md flex items-center justify-center text-[#f4f4f2]/80 hover:text-[#f4f4f2] hover:border-white/35 shadow-xl no-print"
          >
            <ArrowUp size={15} aria-hidden="true" />
          </motion.button>
        )}
      </AnimatePresence>
      <CursorPill />
      <QuickLauncher />
    </MotionConfig>
  );
};

interface RevealProps extends Omit<HTMLMotionProps<"div">, "children"> {
  children: ReactNode;
  delay?: number;
  direction?: "up" | "down" | "left" | "right" | "none";
  distance?: number;
}

export const Reveal = ({
  children,
  delay = 0,
  direction = "up",
  distance = 22,
  className,
  ...props
}: RevealProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const shown = useRevealInView(ref);

  const offset =
    direction === "up"
      ? { y: distance, x: 0 }
      : direction === "down"
      ? { y: -distance, x: 0 }
      : direction === "left"
      ? { x: distance, y: 0 }
      : direction === "right"
      ? { x: -distance, y: 0 }
      : { x: 0, y: 0 };

  return (
    <motion.div
      ref={ref}
      initial={false}
      animate={
        shown
          ? { opacity: 1, scale: 1, x: 0, y: 0 }
          : { opacity: 0.92, scale: 0.995, ...offset }
      }
      transition={{
        duration: 0.42,
        delay: Math.min(delay, 0.1),
        ease: STUDIO_EASE,
      }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
};

interface StaggerGridProps extends Omit<HTMLMotionProps<"div">, "children"> {
  children: ReactNode;
  stagger?: number;
}

export const StaggerGrid = ({
  children,
  stagger = 0.045,
  className,
  ...props
}: StaggerGridProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const shown = useRevealInView(ref);

  return (
    <motion.div
      ref={ref}
      initial={false}
      animate={shown ? "visible" : "hidden"}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: stagger,
          },
        },
      }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
};

export const StaggerItem = ({
  children,
  className,
  ...props
}: Omit<HTMLMotionProps<"div">, "children"> & { children: ReactNode }) => {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0.3, y: 18, scale: 0.99 },
        visible: {
          opacity: 1,
          y: 0,
          scale: 1,
          transition: {
            duration: 0.36,
            ease: STUDIO_EASE,
          },
        },
      }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
};

interface ScrollParallaxProps {
  children: ReactNode;
  yOffset?: [number, number];
  xOffset?: [number, number];
  className?: string;
}

export const ScrollParallax = ({
  children,
  yOffset = [20, -20],
  xOffset = [0, 0],
  className,
}: ScrollParallaxProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], yOffset);
  const x = useTransform(scrollYProgress, [0, 1], xOffset);

  return (
    <div ref={ref} className={className}>
      <motion.div
        style={prefersReduced ? undefined : { y, x }}
        className="will-change-transform"
      >
        {children}
      </motion.div>
    </div>
  );
};

export const ScrollScaleFrame = ({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 105%", "start 55%"],
  });

  const scale = useTransform(scrollYProgress, [0, 1], [0.96, 1]);
  const y = useTransform(scrollYProgress, [0, 1], [18, 0]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [0.85, 1]);

  return (
    <div ref={ref} className={className}>
      <motion.div
        style={prefersReduced ? undefined : { scale, y, opacity }}
        className="will-change-transform"
      >
        {children}
      </motion.div>
    </div>
  );
};

export const ScrollBeamDivider = ({
  className = "",
}: {
  className?: string;
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 95%", "end 45%"],
  });
  const scaleX = useSpring(useTransform(scrollYProgress, [0, 1], [0.15, 1]), {
    stiffness: 180,
    damping: 26,
  });

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={`w-full h-[1px] bg-[var(--line)] overflow-hidden ${className}`}
    >
      <motion.div
        style={
          prefersReduced
            ? { scaleX: 1, transformOrigin: "0% 50%" }
            : { scaleX, transformOrigin: "0% 50%" }
        }
        className="h-full w-full bg-[var(--ink)] opacity-55"
      />
    </div>
  );
};

export const ScrollVelocitySkew = ({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) => {
  const prefersReduced = usePrefersReducedMotion();
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 45,
    stiffness: 350,
  });
  const skewX = useTransform(smoothVelocity, [-1800, 1800], [-3, 3]);

  return (
    <motion.div
      style={prefersReduced ? undefined : { skewX }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

export const AnimatedCounter = ({
  target,
  suffix = "",
  durationMs = 1100,
}: {
  target: number;
  suffix?: string;
  durationMs?: number;
}) => {
  const ref = useRef<HTMLSpanElement>(null);
  const shown = useRevealInView(ref);
  const prefersReduced = usePrefersReducedMotion();
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!shown || prefersReduced) return;

    let rafId = 0;
    const start = performance.now();

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / durationMs);
      const eased = 1 - Math.pow(1 - t, 3);
      setValue(Math.round(eased * target));
      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [shown, target, durationMs, prefersReduced]);

  return (
    <span ref={ref} className="tabular-nums">
      {prefersReduced ? target : value}
      {suffix}
    </span>
  );
};

function WordToken({
  word,
  progress,
  range,
}: {
  word: string;
  progress: ReturnType<typeof useScroll>["scrollYProgress"];
  range: [number, number];
}) {
  const opacity = useTransform(progress, range, [0.22, 1]);
  return (
    <motion.span style={{ opacity }} className="inline-block mr-[0.26em]">
      {word}
    </motion.span>
  );
}

export const ScrollWordReveal = ({
  text,
  className = "",
}: {
  text: string;
  className?: string;
}) => {
  const ref = useRef<HTMLParagraphElement>(null);
  const prefersReduced = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 88%", "end 52%"],
  });

  const words = text.split(" ");

  if (prefersReduced) {
    return <p className={className}>{text}</p>;
  }

  return (
    <p ref={ref} className={className}>
      {words.map((word, idx) => {
        const start = idx / words.length;
        const end = Math.min(1, start + 1.4 / words.length);
        return (
          <WordToken
            key={`${word}-${idx}`}
            word={word}
            progress={scrollYProgress}
            range={[start, end]}
          />
        );
      })}
    </p>
  );
};

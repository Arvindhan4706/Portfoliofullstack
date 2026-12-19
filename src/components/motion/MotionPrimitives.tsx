"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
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
import { ArrowUp } from "lucide-react";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

export const STUDIO_EASE = [0.22, 1, 0.36, 1] as const;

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

export const MotionProvider = ({ children }: { children: ReactNode }) => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 30,
    restDelta: 0.001,
  });
  const pathLength = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 30,
  });
  const prefersReduced = usePrefersReducedMotion();
  const pathname = usePathname();
  const lenisRef = useRef<Lenis | null>(null);
  const [showTopBtn, setShowTopBtn] = useState(false);

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    setShowTopBtn(latest > 0.12);
  });

  useEffect(() => {
    if (prefersReduced) {
      lenisRef.current?.destroy();
      lenisRef.current = null;
      return;
    }

    const lenis = new Lenis({
      lerp: 0.09,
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
      {!prefersReduced && (
        <motion.div
          aria-hidden="true"
          style={{ scaleX, transformOrigin: "0% 50%" }}
          className="fixed top-0 left-0 right-0 h-[2px] z-[60] bg-gradient-to-r from-primary via-secondary to-tertiary pointer-events-none no-print"
        />
      )}
      {children}
      <AnimatePresence>
        {showTopBtn && (
          <motion.button
            type="button"
            aria-label="Scroll back to top"
            onClick={scrollToTop}
            initial={{ opacity: 0, scale: 0.8, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 16 }}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.92 }}
            transition={{ duration: 0.25, ease: STUDIO_EASE }}
            className="fixed bottom-6 right-6 z-40 w-11 h-11 rounded-full bg-surface-container/95 border border-outline backdrop-blur-md flex items-center justify-center text-on-surface hover:border-primary shadow-xl no-print"
          >
            <svg
              className="absolute inset-0 w-full h-full -rotate-90 pointer-events-none"
              viewBox="0 0 44 44"
              aria-hidden="true"
            >
              <circle
                cx="22"
                cy="22"
                r="19"
                fill="none"
                stroke="rgba(255,255,255,0.08)"
                strokeWidth="2"
              />
              {!prefersReduced && (
                <motion.circle
                  cx="22"
                  cy="22"
                  r="19"
                  fill="none"
                  stroke="#e50914"
                  strokeWidth="2"
                  strokeLinecap="round"
                  style={{ pathLength }}
                />
              )}
            </svg>
            <ArrowUp size={16} aria-hidden="true" />
          </motion.button>
        )}
      </AnimatePresence>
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
  distance = 20,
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
          : { opacity: 0.35, scale: 0.99, ...offset }
      }
      transition={{
        duration: 0.3,
        delay: Math.min(delay, 0.08),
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
  stagger = 0.04,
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
        hidden: { opacity: 0.35, y: 18, scale: 0.99 },
        visible: {
          opacity: 1,
          y: 0,
          scale: 1,
          transition: {
            duration: 0.28,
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
  const y = useTransform(scrollYProgress, [0, 1], [16, 0]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [0.9, 1]);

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
  const scaleX = useSpring(useTransform(scrollYProgress, [0, 1], [0.2, 1]), {
    stiffness: 180,
    damping: 26,
  });

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={`w-full h-[1px] bg-outline-variant overflow-hidden ${className}`}
    >
      <motion.div
        style={
          prefersReduced
            ? { scaleX: 1, transformOrigin: "0% 50%" }
            : { scaleX, transformOrigin: "0% 50%" }
        }
        className="h-full w-full bg-gradient-to-r from-primary via-tertiary to-primary/20"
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
  const skewX = useTransform(smoothVelocity, [-1800, 1800], [-3.5, 3.5]);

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

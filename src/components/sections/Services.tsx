"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useSpring,
  useMotionValueEvent,
} from "framer-motion";
import { ChevronLeft, ChevronRight, ArrowRight, Pause, Play } from "lucide-react";
import {
  Reveal,
  ScrollBeamDivider,
  STUDIO_EASE,
} from "@/components/motion/MotionPrimitives";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

const services = [
  {
    num: "01",
    title: "Full-Stack Web Development",
    desc: "Scalable web applications engineered with modern frontend frameworks, resilient APIs, and clean data models.",
    img: "/stitch/project_codemind.jpg",
  },
  {
    num: "02",
    title: "AI Application Development",
    desc: "Production LLM integrations, codebase intelligence, and contextual AI workflows built for real utility.",
    img: "/stitch/project_andzee.jpg",
  },
  {
    num: "03",
    title: "Machine Learning Solutions",
    desc: "Data pipelines, predictive modeling, and analytical systems tailored to domain-specific telemetry.",
    img: "/stitch/project_atmosyn.jpg",
  },
  {
    num: "04",
    title: "Business Process Automation",
    desc: "Custom workflow automation and industrial system integrations that eliminate repetitive manual tasks.",
    img: "/stitch/project_orgi.jpg",
  },
  {
    num: "05",
    title: "Intelligent Chatbots and Assistants",
    desc: "Autonomous and retrieval-augmented assistants engineered for accuracy, speed, and reliability.",
    img: "/stitch/project_hira.jpg",
  },
  {
    num: "06",
    title: "UI/UX and Product Engineering",
    desc: "Cinematic, high-contrast digital interfaces crafted with precision design systems and responsive grids.",
    img: "/stitch/project_civora.jpg",
  },
];

const AUTO_ADVANCE_MS = 5000;

const centerCardVariants = {
  enter: (dir: number) => ({
    x: dir >= 0 ? 48 : -48,
    opacity: 0.3,
    scale: 0.96,
  }),
  center: {
    x: 0,
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.3,
      ease: STUDIO_EASE,
    },
  },
  exit: (dir: number) => ({
    x: dir >= 0 ? -48 : 48,
    opacity: 0,
    scale: 0.96,
    transition: {
      duration: 0.2,
      ease: STUDIO_EASE,
    },
  }),
};

export const Services = () => {
  const [[current, direction], setSlide] = useState<[number, number]>([0, 1]);
  const [isPaused, setIsPaused] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const lastScrollIdxRef = useRef<number>(0);
  const prefersReduced = usePrefersReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const { scrollYProgress: enterProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const watermarkX = useTransform(enterProgress, [0, 1], [-110, 110]);
  const stageSlideX = useSpring(
    useTransform(enterProgress, [0, 0.5, 1], [64, 0, -48]),
    { stiffness: 140, damping: 24 }
  );
  const stageScale = useSpring(
    useTransform(enterProgress, [0, 0.32], [0.94, 1]),
    { stiffness: 160, damping: 24 }
  );

  // Slide episodes automatically as the user scrolls through the sticky runway
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    if (prefersReduced) return;
    if (v <= 0.01 || v >= 0.99) return;
    const scrollIdx = Math.min(
      services.length - 1,
      Math.max(0, Math.floor(v * services.length))
    );
    if (scrollIdx !== lastScrollIdxRef.current) {
      lastScrollIdxRef.current = scrollIdx;
      setSlide(([prev]) => {
        if (prev === scrollIdx) return [prev, 1];
        return [scrollIdx, scrollIdx > prev ? 1 : -1];
      });
    }
  });

  const prevIdx = (current + services.length - 1) % services.length;
  const nextIdx = (current + 1) % services.length;
  const active = services[current];

  const step = useCallback((delta: number) => {
    setSlide(([c]) => {
      const next = (c + delta + services.length) % services.length;
      lastScrollIdxRef.current = next;
      return [next, delta >= 0 ? 1 : -1];
    });
  }, []);

  const goTo = useCallback((targetIndex: number) => {
    lastScrollIdxRef.current = targetIndex;
    setSlide(([c]) => {
      if (targetIndex === c) return [c, 1];
      return [targetIndex, targetIndex > c ? 1 : -1];
    });
  }, []);

  useEffect(() => {
    if (prefersReduced || isPaused) return;
    const id = setInterval(() => {
      step(1);
    }, AUTO_ADVANCE_MS);
    return () => clearInterval(id);
  }, [prefersReduced, isPaused, step]);

  return (
    <section
      ref={sectionRef}
      id="services"
      tabIndex={0}
      aria-label="Core Engineering Services carousel"
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") {
          e.preventDefault();
          step(-1);
        } else if (e.key === "ArrowRight") {
          e.preventDefault();
          step(1);
        }
      }}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={() => setIsPaused(false)}
      className="relative bg-surface-container-low border-b border-outline-variant lg:min-h-[145vh] focus:outline-none"
    >
      <div className="lg:sticky lg:top-16 py-20 lg:py-24 overflow-x-clip">
        {/* Subtle Ambient Spotlight Behind Active Stage */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[540px] h-[360px] rounded-full bg-primary/10 blur-[110px]"
        />

        {/* Scroll-Scrubbed Parallax Watermark */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden">
          <motion.span
            style={prefersReduced ? undefined : { x: watermarkX }}
            className="font-display text-[160px] md:text-[260px] text-watermark uppercase tracking-wider will-change-transform"
          >
            SERVICES
          </motion.span>
        </div>

        <div className="relative max-w-7xl mx-auto px-6">
          <Reveal className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <div className="flex flex-col gap-1">
              <div className="flex items-center gap-2 font-label text-[11px] leading-[16px] tracking-[0.08em] font-medium text-on-primary-container uppercase tabular-nums overflow-hidden h-4">
                <span>EPISODE</span>
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={active.num}
                    initial={{ y: direction >= 0 ? 12 : -12, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: direction >= 0 ? -12 : 12, opacity: 0 }}
                    transition={{ duration: 0.22, ease: STUDIO_EASE }}
                    className="text-tertiary font-semibold inline-block"
                  >
                    {active.num}
                  </motion.span>
                </AnimatePresence>
                <span>/ 06 — SCROLL OR SELECT</span>
              </div>
              <h2 className="font-display text-[36px] leading-[38px] md:text-[64px] md:leading-[64px] tracking-[0.02em] text-on-surface uppercase">
                CORE ENGINEERING SERVICES
              </h2>
            </div>

            <div className="flex items-center gap-2">
              <motion.button
                type="button"
                whileTap={{ scale: 0.92 }}
                onClick={() => setIsPaused((p) => !p)}
                aria-label={isPaused ? "Resume service rotation" : "Pause service rotation"}
                title={isPaused ? "Resume rotation" : "Pause rotation"}
                className="w-10 h-10 rounded-full bg-surface-container border border-outline text-on-surface-variant hover:text-on-surface hover:border-primary flex items-center justify-center transition-colors"
              >
                {isPaused ? (
                  <Play size={15} aria-hidden="true" />
                ) : (
                  <Pause size={15} aria-hidden="true" />
                )}
              </motion.button>
              <motion.button
                type="button"
                whileHover={{ scale: 1.06 }}
                whileTap={{ scale: 0.92 }}
                onClick={() => step(-1)}
                aria-label="Previous service"
                className="w-10 h-10 rounded-full bg-surface-container border border-outline text-on-surface hover:border-primary flex items-center justify-center transition-colors"
              >
                <ChevronLeft size={20} aria-hidden="true" />
              </motion.button>
              <motion.button
                type="button"
                whileHover={{ scale: 1.06 }}
                whileTap={{ scale: 0.92 }}
                onClick={() => step(1)}
                aria-label="Next service"
                className="w-10 h-10 rounded-full bg-surface-container border border-outline text-on-surface hover:border-primary flex items-center justify-center transition-colors"
              >
                <ChevronRight size={20} aria-hidden="true" />
              </motion.button>
            </div>
          </Reveal>

          <ScrollBeamDivider className="mb-8" />

          <motion.div
            style={
              prefersReduced
                ? undefined
                : { x: stageSlideX, scale: stageScale }
            }
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center will-change-transform"
          >
            <div className="lg:col-span-11 perspective-stage">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
                {/* Previous Service Flanking Card */}
                <motion.button
                  type="button"
                  onClick={() => step(-1)}
                  whileHover={{ scale: 0.94, rotateY: 4, borderColor: "#e50914" }}
                  whileTap={{ scale: 0.9 }}
                  initial={false}
                  animate={{ scale: 0.9, rotateY: 12, opacity: 0.88 }}
                  transition={{ duration: 0.35, ease: STUDIO_EASE }}
                  style={{ transformStyle: "preserve-3d" }}
                  className="hidden md:flex flex-col justify-between text-left bg-surface-container border border-outline-variant rounded-lg p-6 cursor-pointer min-h-[190px] transition-colors hover:bg-surface-container-high"
                >
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                      key={services[prevIdx].num}
                      initial={{ opacity: 0, x: direction >= 0 ? 18 : -18 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: direction >= 0 ? -18 : 18 }}
                      transition={{ duration: 0.25 }}
                      className="flex flex-col justify-between h-full gap-6 w-full"
                    >
                      <div className="flex items-center justify-between w-full">
                        <span className="font-display text-[48px] leading-[52px] tracking-[-0.02em] font-bold text-on-surface-variant tabular-nums">
                          {services[prevIdx].num}
                        </span>
                        <span className="font-label text-[10px] tracking-[0.08em] text-on-surface-variant uppercase">
                          PREV
                        </span>
                      </div>
                      <h3 className="font-headline text-[18px] leading-[24px] font-semibold text-on-surface">
                        {services[prevIdx].title}
                      </h3>
                    </motion.div>
                  </AnimatePresence>
                </motion.button>

                {/* Center Active Service Stage */}
                <div className="relative">
                  <AnimatePresence mode="popLayout" custom={direction} initial={false}>
                    <motion.article
                      key={active.num}
                      custom={direction}
                      variants={centerCardVariants}
                      initial="enter"
                      animate="center"
                      exit="exit"
                      drag={prefersReduced ? false : "x"}
                      dragConstraints={{ left: 0, right: 0 }}
                      dragElastic={0.18}
                      onDragEnd={(_, info) => {
                        if (info.offset.x < -55) step(1);
                        else if (info.offset.x > 55) step(-1);
                      }}
                      style={{ transformStyle: "preserve-3d" }}
                      className="group relative bg-surface-container border-2 border-primary rounded-lg overflow-hidden flex flex-col shadow-[0_24px_60px_-24px_rgba(229,9,20,0.45)] cursor-grab active:cursor-grabbing"
                    >
                      <div className="relative w-full aspect-video overflow-hidden">
                        <Image
                          src={active.img}
                          alt={active.title}
                          fill
                          loading="eager"
                          sizes="(max-width: 768px) 100vw, 400px"
                          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-surface-container via-transparent to-transparent opacity-70" />
                      </div>

                      <div className="p-8 flex flex-col gap-4">
                        <div className="flex items-center justify-between">
                          <span className="font-display text-[48px] leading-[52px] tracking-[-0.02em] font-bold text-on-primary-container tabular-nums">
                            {active.num}
                          </span>
                          <span className="inline-flex items-center gap-2 font-label text-[10px] leading-[14px] tracking-[0.1em] font-medium text-tertiary uppercase">
                            <span className="relative flex h-2 w-2">
                              {!prefersReduced && !isPaused && (
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-tertiary opacity-75" />
                              )}
                              <span className="relative inline-flex rounded-full h-2 w-2 bg-tertiary" />
                            </span>
                            {isPaused ? "PAUSED" : "AUTO-PLAYING"}
                          </span>
                        </div>
                        <h3 className="font-headline text-[24px] leading-[30px] tracking-[-0.01em] font-bold text-on-surface">
                          {active.title}
                        </h3>
                        <p className="font-body text-[15px] leading-[24px] text-on-surface-variant">
                          {active.desc}
                        </p>
                        <Link
                          href="/services"
                          className="inline-flex items-center gap-1.5 font-label text-[13px] leading-[18px] tracking-[0.06em] font-semibold text-on-surface uppercase hover:text-tertiary transition-colors w-fit group/link"
                        >
                          <span>Explore Service</span>
                          <ArrowRight
                            size={16}
                            aria-hidden="true"
                            className="transition-transform duration-200 group-hover/link:translate-x-1"
                          />
                        </Link>
                      </div>

                      {/* Subtle Auto-Advance Progress Line */}
                      {!prefersReduced && (
                        <div className="h-[2px] w-full bg-outline-variant overflow-hidden">
                          <motion.div
                            key={`${active.num}-${isPaused ? "paused" : "play"}`}
                            initial={{ scaleX: 0 }}
                            animate={{ scaleX: isPaused ? 0 : 1 }}
                            transition={{
                              duration: isPaused ? 0.15 : AUTO_ADVANCE_MS / 1000,
                              ease: "linear",
                            }}
                            style={{ transformOrigin: "0% 50%" }}
                            className="h-full bg-gradient-to-r from-primary to-tertiary"
                          />
                        </div>
                      )}
                    </motion.article>
                  </AnimatePresence>
                </div>

                {/* Next Service Flanking Card */}
                <motion.button
                  type="button"
                  onClick={() => step(1)}
                  whileHover={{ scale: 0.94, rotateY: -4, borderColor: "#e50914" }}
                  whileTap={{ scale: 0.9 }}
                  initial={false}
                  animate={{ scale: 0.9, rotateY: -12, opacity: 0.88 }}
                  transition={{ duration: 0.35, ease: STUDIO_EASE }}
                  style={{ transformStyle: "preserve-3d" }}
                  className="hidden md:flex flex-col justify-between text-left bg-surface-container border border-outline-variant rounded-lg p-6 cursor-pointer min-h-[190px] transition-colors hover:bg-surface-container-high"
                >
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                      key={services[nextIdx].num}
                      initial={{ opacity: 0, x: direction >= 0 ? 18 : -18 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: direction >= 0 ? -18 : 18 }}
                      transition={{ duration: 0.25 }}
                      className="flex flex-col justify-between h-full gap-6 w-full"
                    >
                      <div className="flex items-center justify-between w-full">
                        <span className="font-display text-[48px] leading-[52px] tracking-[-0.02em] font-bold text-on-surface-variant tabular-nums">
                          {services[nextIdx].num}
                        </span>
                        <span className="font-label text-[10px] tracking-[0.08em] text-on-surface-variant uppercase">
                          NEXT
                        </span>
                      </div>
                      <h3 className="font-headline text-[18px] leading-[24px] font-semibold text-on-surface">
                        {services[nextIdx].title}
                      </h3>
                    </motion.div>
                  </AnimatePresence>
                </motion.button>
              </div>
            </div>

            {/* Right Vertical / Bottom Mobile Progress Indicators */}
            <div
              className="lg:col-span-1 flex lg:flex-col items-center justify-center gap-2.5"
              aria-label="Service progress indicators"
            >
              {services.map((s, idx) => {
                const isCurrent = idx === current;
                return (
                  <motion.button
                    key={s.num}
                    type="button"
                    layout
                    whileHover={{ scale: 1.25 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => goTo(idx)}
                    aria-label={`Service ${s.num}: ${s.title}`}
                    aria-current={isCurrent ? "true" : undefined}
                    transition={{ type: "spring", stiffness: 360, damping: 26 }}
                    className={`rounded-full transition-colors ${
                      isCurrent
                        ? "w-8 h-3 lg:w-3 lg:h-8 bg-primary shadow-[0_0_12px_rgba(229,9,20,0.65)]"
                        : "w-3 h-3 bg-outline hover:bg-on-surface-variant"
                    }`}
                  />
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

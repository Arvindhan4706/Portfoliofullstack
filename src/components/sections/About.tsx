"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, GraduationCap, MapPin, Compass, Cpu, Layers } from "lucide-react";
import { siteConfig } from "@/data/site";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

export const About = () => {
  const prefersReduced = usePrefersReducedMotion();

  return (
    <section id="about" className="py-24 lg:py-32 border-b border-white/10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Portrait & Academic Profile */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 space-y-6"
          >
            <div className="rounded-2xl border border-white/12 bg-surface overflow-hidden">
              <div className="relative aspect-[4/4.2] bg-[#0e1015]">
                <Image
                  src="/arvindhan.png"
                  alt={`Portrait of ${siteConfig.name}`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover object-top"
                  priority
                />
              </div>
              <div className="p-5 border-t border-white/10 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-display font-semibold text-base">
                    {siteConfig.name}
                  </span>
                  <span className="inline-flex items-center gap-1 font-mono text-[11px] text-emerald-400">
                    <MapPin size={12} />
                    {siteConfig.location}
                  </span>
                </div>
                <div className="flex items-start gap-2.5 text-xs text-muted-foreground">
                  <GraduationCap size={15} className="text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <div className="text-foreground font-medium">
                      {siteConfig.education.degree}
                    </div>
                    <div>{siteConfig.education.institution}</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Philosophy Quote */}
            <blockquote className="rounded-2xl border border-emerald-500/25 bg-emerald-500/[0.05] p-6">
              <div className="font-mono text-[10px] uppercase tracking-widest text-emerald-400 mb-3">
                Engineering Philosophy
              </div>
              <p className="font-display text-lg sm:text-xl font-medium text-foreground leading-snug">
                &ldquo;{siteConfig.philosophy}&rdquo;
              </p>
            </blockquote>
          </motion.div>

          {/* Right Column: Narrative & Approach */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-7 space-y-8"
          >
            <div>
              <div className="font-mono text-xs uppercase tracking-widest text-emerald-400 mb-3">
                01 / About Me
              </div>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-6">
                From problem analysis and model architecture to shipped software.
              </h2>
              <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
                {siteConfig.about.intro}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
              <div className="border-t border-white/12 pt-5 space-y-2.5">
                <div className="flex items-center gap-2 text-foreground font-display font-semibold text-base">
                  <Layers size={16} className="text-emerald-400" />
                  Engineering Approach
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {siteConfig.about.engineeringApproach}
                </p>
              </div>

              <div className="border-t border-white/12 pt-5 space-y-2.5">
                <div className="flex items-center gap-2 text-foreground font-display font-semibold text-base">
                  <Compass size={16} className="text-emerald-400" />
                  Research Interests
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {siteConfig.about.researchInterests}
                </p>
              </div>
            </div>

            <div className="border-t border-white/12 pt-6 space-y-3">
              <div className="flex items-center gap-2 text-foreground font-display font-semibold text-base">
                <Cpu size={16} className="text-brass" />
                Product-Building Focus
              </div>
              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                {siteConfig.about.productApproach}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 bg-foreground text-background px-5 py-2.5 rounded-full text-sm font-semibold hover:bg-foreground/90 transition-colors"
              >
                Explore All Case Studies
                <ArrowRight size={15} />
              </Link>
              <Link
                href="/research"
                className="inline-flex items-center gap-2 border border-white/15 px-5 py-2.5 rounded-full text-sm font-medium text-foreground hover:border-white/30 transition-colors"
              >
                Read Research Deep-Dives
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

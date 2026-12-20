"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Plus } from "lucide-react";
import { siteConfig } from "@/data/site";
import { Reveal, STUDIO_EASE } from "@/components/motion/MotionPrimitives";

const faqs = [
  {
    q: "What does NEXORA DIGITAL do?",
    a: "NEXORA DIGITAL is the independent web design, full-stack development, and applied AI practice founded by Arvindhan SM. We create interactive, thoughtful and tailor-made websites and digital experiences for businesses that want to be different.",
  },
  {
    q: "I want a website for my business. Where do I start?",
    a: "Start a project on our contact page, or email us. Tell us about your business and what you have in mind. You don't need a perfect brief or any technical knowledge: we'll take it from there.",
  },
  {
    q: "Where do you work?",
    a: "Based in Chennai, India — working remotely with businesses, founders and teams across India and worldwide.",
  },
  {
    q: "Do I need a perfect brief before we talk?",
    a: "No. You don't need a perfect brief. You don't need technical knowledge. You don't even need to know exactly what you want yet. Tell us what you have in mind — we'll take it from there.",
  },
  {
    q: "Do you offer fixed packages?",
    a: "We don't believe in fixed packages. Every business has different goals, audiences and challenges, so we build what makes sense for you.",
  },
  {
    q: "What can you build for us?",
    a: "Website design, website development, e-commerce, interactive & 3D experiences, brand & digital identity, product & SaaS, AI & automation and digital strategy.",
  },
  {
    q: "Do you build e-commerce websites?",
    a: "Yes. From discovering a product to completing a purchase, we design every step of the experience: product pages, shopping experiences, cart & checkout, payment integration and order management.",
  },
  {
    q: "Can you build an interactive or 3D website?",
    a: "Yes. We build websites with motion, interaction and 3D: scroll animations, interactive storytelling, product interactions, micro-interactions, cinematic experiences and modern visual environments.",
  },
  {
    q: "Do you design SaaS products and landing pages?",
    a: "Yes. We design dashboards, SaaS platforms, web applications, user flows and prototypes, and we build high-converting landing pages.",
  },
  {
    q: "Will my website be custom, or a template?",
    a: "Custom. You don't need another template. Every project starts from zero, built around your business, your audience and your vision.",
  },
  {
    q: "Can you redesign my existing website?",
    a: "Yes. If your website needs a complete rethink, we start the way every project starts: we learn about your business, your audience and your goals, then design and build a new website around them.",
  },
  {
    q: "Do you work with startups and new businesses?",
    a: "Yes. We work with businesses, founders and teams, whether you have an idea, a new business or a website that needs a complete rethink.",
  },
  {
    q: "How does a project work?",
    a: "Understand, define, explore, design, refine, build, test, launch and evolve. We take the time to understand, explore, design, build and refine.",
  },
  {
    q: "What happens after launch?",
    a: "Launch is not the end. Businesses change, and your website should be able to change with them. We can continue supporting, improving and evolving your digital experience as your business grows.",
  },
  {
    q: "How involved will we be?",
    a: "We communicate, share progress, ask questions, listen to feedback and build together — because the best results happen when the client isn't just watching the process. They're part of it.",
  },
  {
    q: "Who builds the projects?",
    a: "Every project is architected and engineered directly by Arvindhan SM — founder of NEXORA DIGITAL and B.Tech AI & Data Science engineer at Chennai Institute of Technology (graduating May 2028) — with zero agency middlemen.",
  },
];

export const FaqSection = () => {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section
      id="faq"
      data-chapter="dark"
      data-tone="dark"
      className="relative bg-black text-[#f4f4f2] py-24 md:py-36"
    >
      <div className="max-w-[1344px] mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Left Sticky Prompt Card */}
        <Reveal className="lg:col-span-4 lg:sticky lg:top-28 space-y-6">
          <span className="pill-label">FAQs</span>
          <h2 className="text-[44px] md:text-[56px] font-light leading-[1.05] tracking-[-0.04em] text-[#f4f4f2]">
            Have questions?
          </h2>

          <div className="space-y-2 pt-2">
            <h3 className="text-[20px] font-normal tracking-[-0.02em] text-[#f4f4f2]">
              Don&apos;t have everything figured out? That&apos;s okay.
            </h3>
            <p className="text-[15px] font-light leading-[1.6] text-[#f4f4f2]/65">
              You don&apos;t need a perfect brief. Tell us what you have in
              mind. We&apos;ll take it from there.
            </p>
          </div>

          <div className="flex flex-col gap-3 pt-2">
            <a
              href={`mailto:${siteConfig.email}`}
              className="group flex items-center justify-between gap-4 rounded-[16px] border border-white/[0.16] bg-white/[0.02] hover:bg-white/[0.06] hover:border-white/30 px-5 py-4 transition-all"
            >
              <div>
                <div className="text-[14px] font-medium text-[#f4f4f2]">
                  Email Us
                </div>
                <div className="text-[12px] text-[#f4f4f2]/55 mt-0.5">
                  {siteConfig.email}
                </div>
              </div>
              <ArrowUpRight
                size={16}
                className="text-[#f4f4f2]/50 group-hover:text-[#f4f4f2] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0"
              />
            </a>

            <Link
              href="/contact"
              className="group flex items-center justify-between gap-4 rounded-[16px] border border-white/[0.16] bg-white/[0.02] hover:bg-white/[0.06] hover:border-white/30 px-5 py-4 transition-all"
            >
              <div>
                <div className="text-[14px] font-medium text-[#f4f4f2]">
                  Start a Project
                </div>
                <div className="text-[12px] text-[#f4f4f2]/55 mt-0.5">
                  Tell us a little about your idea
                </div>
              </div>
              <ArrowUpRight
                size={16}
                className="text-[#f4f4f2]/50 group-hover:text-[#f4f4f2] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0"
              />
            </Link>
          </div>
        </Reveal>

        {/* Right 16-Item Accordion */}
        <div className="lg:col-span-8 flex flex-col gap-3">
          {faqs.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={item.q}
                className={`rounded-[20px] border transition-colors ${
                  isOpen
                    ? "border-white/[0.22] bg-[#0e0e0e]"
                    : "border-white/[0.1] bg-[#080808] hover:border-white/[0.18]"
                }`}
              >
                <button
                  type="button"
                  id={`faq-q-${idx + 1}`}
                  aria-expanded={isOpen}
                  aria-controls={`faq-a-${idx + 1}`}
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left"
                >
                  <span className="text-[16px] md:text-[17px] font-light tracking-[-0.015em] text-[#f4f4f2]">
                    {item.q}
                  </span>
                  <motion.span
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    transition={{ duration: 0.22, ease: STUDIO_EASE }}
                    className="w-7 h-7 rounded-full border border-white/[0.14] flex items-center justify-center text-[#f4f4f2]/70 shrink-0"
                  >
                    <Plus size={14} aria-hidden="true" />
                  </motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-a-${idx + 1}`}
                      role="region"
                      aria-labelledby={`faq-q-${idx + 1}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.28, ease: STUDIO_EASE }}
                      className="overflow-hidden"
                    >
                      <p className="px-6 pb-6 pt-1 text-[15px] font-light leading-[1.65] text-[#f4f4f2]/68 max-w-2xl">
                        {item.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

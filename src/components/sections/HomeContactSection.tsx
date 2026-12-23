"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Check, Clock, Copy, MessageCircle } from "lucide-react";
import { siteConfig } from "@/data/site";
import {
  Reveal,
  ScrollParallax,
  ScrollScaleFrame,
} from "@/components/motion/MotionPrimitives";

export const HomeContactSection = () => {
  const [status, setStatus] = useState<"idle" | "loading" | "sent" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [copied, setCopied] = useState(false);
  const [chennaiTime, setChennaiTime] = useState("");

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat("en-IN", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
          hour12: true,
        }).format(new Date());
        setChennaiTime(`${formatted} IST`);
      } catch {
        setChennaiTime("IST (UTC+5:30)");
      }
    };
    updateClock();
    const timer = setInterval(updateClock, 30000);
    return () => clearInterval(timer);
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("loading");
    setErrorMsg("");

    const fd = new FormData(e.currentTarget);
    const name = ((fd.get("name") as string) || "").trim();
    const email = ((fd.get("email") as string) || "").trim();
    const description = ((fd.get("description") as string) || "").trim();

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          company: "",
          projectType: "full_stack_product",
          budget: "Quick Inquiry Preview",
          timeline: "flexible",
          website: "",
          description,
          honeypot: "",
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setStatus("error");
        setErrorMsg(
          data.error || "Please complete all fields or use the Contact page."
        );
        return;
      }
      setStatus("sent");
    } catch {
      setStatus("error");
      setErrorMsg("Network error — please try the full Contact page.");
    }
  };

  return (
    <section className="py-24">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <ScrollParallax yOffset={[18, -18]} className="lg:col-span-6">
          <Reveal direction="right" className="flex flex-col gap-6">
            <span className="font-label text-[11px] leading-[16px] tracking-[0.08em] font-medium text-on-primary-container uppercase">
              INITIATE COLLABORATION
            </span>
            <h2 className="font-display text-[36px] leading-[38px] md:text-[64px] md:leading-[64px] tracking-[0.02em] text-on-surface uppercase">
              HAVE AN IDEA? LET&apos;S ENGINEER IT.
            </h2>
            <p className="font-body text-[18px] leading-[28px] text-on-surface-variant max-w-prose">
              Available for full-stack web platforms, AI product integrations,
              and automation systems through Teseract Creative Studios. Direct reply within
              24 hours with clear scope and milestones.
            </p>

            {/* Live Client Trust & Timezone Row */}
            <div className="flex flex-wrap items-center gap-3 text-xs font-label text-on-surface-variant">
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-surface-container border border-outline-variant">
                <Clock size={13} className="text-tertiary" aria-hidden="true" />
                <span>Chennai: {chennaiTime || "IST (UTC+5:30)"}</span>
              </span>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-surface-container border border-outline-variant hover:border-primary text-on-surface transition-colors"
              >
                {copied ? (
                  <>
                    <Check size={13} className="text-success" aria-hidden="true" />
                    <span className="text-success">Copied Email</span>
                  </>
                ) : (
                  <>
                    <Copy size={13} className="text-primary" aria-hidden="true" />
                    <span>{siteConfig.email}</span>
                  </>
                )}
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-1">
              <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-6 py-4 rounded bg-gradient-to-r from-primary to-primary-container text-on-primary border border-primary font-label text-[13px] leading-[18px] tracking-[0.06em] font-semibold uppercase"
                >
                  Start a Project
                </Link>
              </motion.div>
              <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                <a
                  href={siteConfig.whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-4 rounded bg-surface-container text-on-surface border border-outline hover:border-primary font-label text-[13px] leading-[18px] tracking-[0.06em] font-semibold uppercase transition-colors"
                >
                  <MessageCircle size={15} className="text-tertiary" aria-hidden="true" />
                  WhatsApp Direct
                </a>
              </motion.div>
            </div>
          </Reveal>
        </ScrollParallax>

        <ScrollScaleFrame className="lg:col-span-6">
          <Reveal
            direction="left"
            delay={0.08}
            className="bg-surface-container border border-outline-variant hover:border-outline rounded-lg p-8 transition-colors"
          >
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <label className="flex flex-col gap-1">
                <span className="font-label text-[11px] leading-[16px] tracking-[0.08em] font-medium text-on-surface-variant uppercase">
                  Your Name
                </span>
                <input
                  type="text"
                  name="name"
                  required
                  placeholder="Enter your name"
                  className="w-full rounded bg-surface-container-low border border-outline px-4 py-2 text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none transition-colors"
                />
              </label>
              <label className="flex flex-col gap-1">
                <span className="font-label text-[11px] leading-[16px] tracking-[0.08em] font-medium text-on-surface-variant uppercase">
                  Email Address
                </span>
                <input
                  type="email"
                  name="email"
                  required
                  placeholder="you@company.com"
                  className="w-full rounded bg-surface-container-low border border-outline px-4 py-2 text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none transition-colors"
                />
              </label>
              <label className="flex flex-col gap-1">
                <span className="font-label text-[11px] leading-[16px] tracking-[0.08em] font-medium text-on-surface-variant uppercase">
                  Project Brief
                </span>
                <textarea
                  name="description"
                  rows={3}
                  required
                  placeholder="Briefly describe what we are building and your timeline..."
                  className="w-full rounded bg-surface-container-low border border-outline px-4 py-2 text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none transition-colors"
                />
              </label>
              <motion.button
                type="submit"
                disabled={status === "loading"}
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                className="w-full py-4 rounded bg-primary text-on-primary font-label text-[13px] leading-[18px] tracking-[0.06em] font-semibold uppercase hover:bg-secondary transition-colors disabled:opacity-60"
              >
                {status === "loading" ? "Sending..." : "Send Project Inquiry"}
              </motion.button>
              <AnimatePresence mode="wait">
                {status === "sent" && (
                  <motion.p
                    key="sent"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="font-label text-[11px] tracking-[0.08em] text-success"
                  >
                    Inquiry sent — thank you! I will respond within 24 hours.
                  </motion.p>
                )}
                {status === "error" && (
                  <motion.p
                    key="error"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="font-label text-[11px] tracking-[0.08em] text-primary"
                  >
                    {errorMsg}
                  </motion.p>
                )}
              </AnimatePresence>
            </form>
          </Reveal>
        </ScrollScaleFrame>
      </div>
    </section>
  );
};

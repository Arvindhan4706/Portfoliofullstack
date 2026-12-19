"use client";

import { useState, type FormEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { siteConfig } from "@/data/site";
import {
  Reveal,
  ScrollScaleFrame,
  ScrollBeamDivider,
  STUDIO_EASE,
} from "@/components/motion/MotionPrimitives";
import {
  Mail,
  MessageCircle,
  Send,
  Loader2,
  CheckCircle2,
  ArrowUpRight,
  MapPin,
} from "lucide-react";

type FormState =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "success" }
  | { status: "validation_error"; fields: Record<string, string> }
  | { status: "server_error"; message: string }
  | { status: "network_error" };

export const Contact = () => {
  const [formState, setFormState] = useState<FormState>({ status: "idle" });

  const getFieldError = (field: string): string | null => {
    if (formState.status === "validation_error") {
      return formState.fields[field] || null;
    }
    return null;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormState({ status: "loading" });

    const formData = new FormData(e.currentTarget);
    const rawBudget = ((formData.get("budget") as string) || "").trim();

    const data = {
      name: ((formData.get("name") as string) || "").trim(),
      email: ((formData.get("email") as string) || "").trim(),
      company: ((formData.get("company") as string) || "").trim(),
      projectType: formData.get("projectType") as string,
      budget: rawBudget,
      timeline: formData.get("timeline") as string,
      website: ((formData.get("website") as string) || "").trim(),
      description: ((formData.get("description") as string) || "").trim(),
      honeypot: (formData.get("website_url") as string) || "",
    };

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (!response.ok) {
        if (result.fields) {
          setFormState({ status: "validation_error", fields: result.fields });
        } else {
          setFormState({
            status: "server_error",
            message:
              result.error || "Something went wrong. Please try again.",
          });
        }
        return;
      }

      setFormState({ status: "success" });
    } catch {
      setFormState({ status: "network_error" });
    }
  };

  if (formState.status === "success") {
    return (
      <section id="contact" className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.4, ease: STUDIO_EASE }}
            className="flex flex-col items-center justify-center py-16 text-center space-y-4 max-w-lg mx-auto rounded-lg border border-success/40 bg-surface-container p-8"
          >
            <div className="w-14 h-14 bg-success/15 text-success rounded-full flex items-center justify-center mb-2">
              <CheckCircle2 size={28} />
            </div>
            <h2 className="font-headline text-2xl font-bold text-on-surface">
              Message Sent Successfully
            </h2>
            <p className="font-body text-sm text-on-surface-variant leading-relaxed">
              Thank you for reaching out. Your message has been delivered and I
              will respond shortly.
            </p>
            <button
              type="button"
              onClick={() => setFormState({ status: "idle" })}
              className="mt-4 rounded border border-outline px-5 py-2 font-label text-xs uppercase text-on-surface hover:border-primary transition-colors"
            >
              Send another message
            </button>
          </motion.div>
        </div>
      </section>
    );
  }

  return (
    <section id="contact" className="py-20 lg:py-24 bg-surface">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Contact Information */}
          <Reveal direction="right" className="lg:col-span-5 space-y-8">
            <div>
              <span className="font-label text-[11px] uppercase tracking-[0.08em] text-tertiary block mb-2">
                08 {"//"} CONTACT &amp; COLLABORATION
              </span>
              <h1 className="font-display text-5xl md:text-[64px] md:leading-[64px] tracking-[0.02em] text-on-surface uppercase mb-4">
                INITIATE COLLABORATION
              </h1>
              <p className="font-body text-base text-on-surface-variant leading-relaxed mb-4">
                {siteConfig.availabilityNote}
              </p>
              <p className="inline-flex items-center gap-2 font-label text-xs text-on-surface-variant">
                <MapPin size={13} className="text-primary" />
                {siteConfig.location} · Open to remote &amp; international teams
              </p>
            </div>

            <ScrollBeamDivider />

            <div className="space-y-3">
              <a
                href={`mailto:${siteConfig.email}`}
                className="flex items-center justify-between gap-3 rounded-lg border border-outline-variant bg-surface-container px-5 py-4 hover:border-primary transition-colors"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <Mail size={18} className="text-primary shrink-0" />
                  <div className="min-w-0">
                    <div className="font-label text-[10px] uppercase tracking-[0.1em] text-on-surface-variant">
                      Email
                    </div>
                    <div className="font-body text-sm font-medium text-on-surface truncate">
                      {siteConfig.email}
                    </div>
                  </div>
                </div>
                <ArrowUpRight size={15} className="text-on-surface-variant shrink-0" />
              </a>

              <a
                href={siteConfig.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-3 rounded-lg border border-outline-variant bg-surface-container px-5 py-4 hover:border-primary transition-colors"
              >
                <div>
                  <div className="font-label text-[10px] uppercase tracking-[0.1em] text-on-surface-variant">
                    LinkedIn
                  </div>
                  <div className="font-body text-sm font-medium text-on-surface">
                    linkedin.com/in/arvindhansm
                  </div>
                </div>
                <ArrowUpRight size={15} className="text-on-surface-variant shrink-0" />
              </a>

              <a
                href={siteConfig.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-3 rounded-lg border border-outline-variant bg-surface-container px-5 py-4 hover:border-primary transition-colors"
              >
                <div>
                  <div className="font-label text-[10px] uppercase tracking-[0.1em] text-on-surface-variant">
                    GitHub
                  </div>
                  <div className="font-body text-sm font-medium text-on-surface">
                    github.com/Arvindhan4706
                  </div>
                </div>
                <ArrowUpRight size={15} className="text-on-surface-variant shrink-0" />
              </a>

              <a
                href={siteConfig.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-3 rounded-lg border border-primary/50 bg-primary-container/30 px-5 py-4 text-on-primary-container hover:border-primary transition-colors"
              >
                <div className="flex items-center gap-3">
                  <MessageCircle size={18} className="text-primary shrink-0" />
                  <div>
                    <div className="font-label text-[10px] uppercase tracking-[0.1em] text-tertiary">
                      WhatsApp
                    </div>
                    <div className="font-body text-sm font-medium text-on-surface">
                      {siteConfig.whatsapp}
                    </div>
                  </div>
                </div>
                <ArrowUpRight size={15} className="shrink-0" />
              </a>
            </div>
          </Reveal>

          {/* Contact Form */}
          <ScrollScaleFrame className="lg:col-span-7">
            <Reveal direction="left" delay={0.08}>
              <div className="rounded-lg border border-outline-variant bg-surface-container p-6 sm:p-8">
              <AnimatePresence mode="wait">
                {formState.status === "server_error" && (
                  <motion.div
                    key="server_error"
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    role="alert"
                    className="mb-6 p-4 rounded bg-primary-container/40 border border-primary text-on-primary-container text-sm"
                  >
                    {formState.message}
                  </motion.div>
                )}

                {formState.status === "network_error" && (
                  <motion.div
                    key="network_error"
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    role="alert"
                    className="mb-6 p-4 rounded bg-primary-container/40 border border-primary text-on-primary-container text-sm"
                  >
                    Network error. Please check your connection or email{" "}
                    <a
                      href={`mailto:${siteConfig.email}`}
                      className="underline font-medium"
                    >
                      {siteConfig.email}
                    </a>{" "}
                    directly.
                  </motion.div>
                )}
              </AnimatePresence>

              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                <div className="absolute left-[-9999px]" aria-hidden="true">
                  <label htmlFor="website_url">Do not fill this</label>
                  <input
                    type="text"
                    name="website_url"
                    id="website_url"
                    tabIndex={-1}
                    autoComplete="off"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="name"
                      className="font-label text-[11px] uppercase tracking-[0.08em] text-on-surface-variant"
                    >
                      Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      aria-invalid={!!getFieldError("name")}
                      aria-describedby={
                        getFieldError("name") ? "name-error" : undefined
                      }
                      className="w-full bg-surface-container-low border border-outline rounded px-4 py-3 text-sm text-on-surface placeholder:text-on-surface-variant/60 focus:border-primary focus:outline-none"
                      placeholder="Your name"
                    />
                    {getFieldError("name") && (
                      <p
                        id="name-error"
                        role="alert"
                        className="text-primary text-xs"
                      >
                        {getFieldError("name")}
                      </p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="email"
                      className="font-label text-[11px] uppercase tracking-[0.08em] text-on-surface-variant"
                    >
                      Email *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      aria-invalid={!!getFieldError("email")}
                      aria-describedby={
                        getFieldError("email") ? "email-error" : undefined
                      }
                      className="w-full bg-surface-container-low border border-outline rounded px-4 py-3 text-sm text-on-surface placeholder:text-on-surface-variant/60 focus:border-primary focus:outline-none"
                      placeholder="you@organization.com"
                    />
                    {getFieldError("email") && (
                      <p
                        id="email-error"
                        role="alert"
                        className="text-primary text-xs"
                      >
                        {getFieldError("email")}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="company"
                      className="font-label text-[11px] uppercase tracking-[0.08em] text-on-surface-variant"
                    >
                      Organization / Company
                    </label>
                    <input
                      type="text"
                      id="company"
                      name="company"
                      className="w-full bg-surface-container-low border border-outline rounded px-4 py-3 text-sm text-on-surface placeholder:text-on-surface-variant/60 focus:border-primary focus:outline-none"
                      placeholder="Company, lab, or team"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="projectType"
                      className="font-label text-[11px] uppercase tracking-[0.08em] text-on-surface-variant"
                    >
                      Inquiry Type *
                    </label>
                    <select
                      id="projectType"
                      name="projectType"
                      required
                      aria-invalid={!!getFieldError("projectType")}
                      aria-describedby={
                        getFieldError("projectType")
                          ? "projectType-error"
                          : undefined
                      }
                      className="w-full bg-surface-container-low border border-outline rounded px-4 py-3 text-sm text-on-surface focus:border-primary focus:outline-none"
                    >
                      <option value="">Select inquiry type</option>
                      <option value="ai_system">
                        AI / ML System Engineering
                      </option>
                      <option value="full_stack_product">
                        Full-Stack Product Build
                      </option>
                      <option value="engineering_opportunity">
                        Engineering Role / Internship
                      </option>
                      <option value="research_collaboration">
                        Research Collaboration
                      </option>
                      <option value="web_application">Web Application</option>
                      <option value="business_website">Business Website</option>
                      <option value="ecommerce">E-commerce</option>
                      <option value="redesign">Website Redesign</option>
                      <option value="other">Other</option>
                    </select>
                    {getFieldError("projectType") && (
                      <p
                        id="projectType-error"
                        role="alert"
                        className="text-primary text-xs"
                      >
                        {getFieldError("projectType")}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="budget"
                      className="font-label text-[11px] uppercase tracking-[0.08em] text-on-surface-variant"
                    >
                      Budget / Scope *
                    </label>
                    <input
                      type="text"
                      id="budget"
                      name="budget"
                      required
                      aria-invalid={!!getFieldError("budget")}
                      aria-describedby={
                        getFieldError("budget") ? "budget-error" : undefined
                      }
                      placeholder="e.g. ₹50,000, $1,500, or Internship / Research"
                      className="w-full bg-surface-container-low border border-outline rounded px-4 py-3 text-sm text-on-surface placeholder:text-on-surface-variant/60 focus:border-primary focus:outline-none"
                    />
                    {getFieldError("budget") && (
                      <p
                        id="budget-error"
                        role="alert"
                        className="text-primary text-xs"
                      >
                        {getFieldError("budget")}
                      </p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="timeline"
                      className="font-label text-[11px] uppercase tracking-[0.08em] text-on-surface-variant"
                    >
                      Timeline *
                    </label>
                    <select
                      id="timeline"
                      name="timeline"
                      required
                      aria-invalid={!!getFieldError("timeline")}
                      aria-describedby={
                        getFieldError("timeline") ? "timeline-error" : undefined
                      }
                      className="w-full bg-surface-container-low border border-outline rounded px-4 py-3 text-sm text-on-surface focus:border-primary focus:outline-none"
                    >
                      <option value="">Select timeline</option>
                      <option value="asap">As soon as possible</option>
                      <option value="1_month">Within 1 month</option>
                      <option value="1_3_months">1–3 months</option>
                      <option value="flexible">Flexible</option>
                    </select>
                    {getFieldError("timeline") && (
                      <p
                        id="timeline-error"
                        role="alert"
                        className="text-primary text-xs"
                      >
                        {getFieldError("timeline")}
                      </p>
                    )}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="website"
                    className="font-label text-[11px] uppercase tracking-[0.08em] text-on-surface-variant"
                  >
                    Reference URL / Repository (Optional)
                  </label>
                  <input
                    type="url"
                    id="website"
                    name="website"
                    aria-invalid={!!getFieldError("website")}
                    aria-describedby={
                      getFieldError("website") ? "website-error" : undefined
                    }
                    className="w-full bg-surface-container-low border border-outline rounded px-4 py-3 text-sm text-on-surface placeholder:text-on-surface-variant/60 focus:border-primary focus:outline-none"
                    placeholder="https://"
                  />
                  {getFieldError("website") && (
                    <p
                      id="website-error"
                      role="alert"
                      className="text-primary text-xs"
                    >
                      {getFieldError("website")}
                    </p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="description"
                    className="font-label text-[11px] uppercase tracking-[0.08em] text-on-surface-variant"
                  >
                    Message / Project Brief *
                  </label>
                  <textarea
                    id="description"
                    name="description"
                    required
                    rows={4}
                    maxLength={3000}
                    aria-invalid={!!getFieldError("description")}
                    aria-describedby={
                      getFieldError("description")
                        ? "description-error"
                        : undefined
                    }
                    className="w-full bg-surface-container-low border border-outline rounded px-4 py-3 text-sm text-on-surface placeholder:text-on-surface-variant/60 focus:border-primary focus:outline-none resize-none"
                    placeholder="Share your engineering problem, role details, research topic, or product scope."
                  />
                  {getFieldError("description") && (
                    <p
                      id="description-error"
                      role="alert"
                      className="text-primary text-xs"
                    >
                      {getFieldError("description")}
                    </p>
                  )}
                </div>

                <motion.button
                  type="submit"
                  disabled={formState.status === "loading"}
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                  className="w-full bg-primary text-on-primary py-4 rounded font-label text-[13px] tracking-[0.06em] font-semibold uppercase hover:bg-secondary transition-colors flex items-center justify-center gap-2 disabled:opacity-70"
                >
                  {formState.status === "loading" ? (
                    <>
                      <Loader2 size={16} className="animate-spin" />
                      Sending Inquiry...
                    </>
                  ) : (
                    <>
                      <Send size={15} />
                      Send Message
                    </>
                  )}
                </motion.button>
              </form>
            </div>
            </Reveal>
          </ScrollScaleFrame>
        </div>
      </div>
    </section>
  );
};

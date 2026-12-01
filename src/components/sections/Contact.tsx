"use client";

import { useState, type FormEvent } from "react";
import { siteConfig } from "@/data/site";
import { motion } from "framer-motion";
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
      <section id="contact" className="py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center justify-center py-16 text-center space-y-4 max-w-lg mx-auto rounded-2xl border border-emerald-500/30 bg-surface p-8"
          >
            <div className="w-14 h-14 bg-emerald-500/15 text-emerald-400 rounded-full flex items-center justify-center mb-2">
              <CheckCircle2 size={28} />
            </div>
            <h3 className="font-display text-2xl font-bold tracking-tight">
              Message Sent Successfully
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Thank you for reaching out. Your message has been delivered and I
              will respond shortly.
            </p>
            <button
              type="button"
              onClick={() => setFormState({ status: "idle" })}
              className="mt-4 rounded-full border border-white/15 px-5 py-2 text-xs font-medium hover:border-white/30 transition-colors"
            >
              Send another message
            </button>
          </motion.div>
        </div>
      </section>
    );
  }

  return (
    <section id="contact" className="py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Contact Information */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <div className="font-mono text-xs uppercase tracking-widest text-emerald-400 mb-3">
                07 / Contact &amp; Collaboration
              </div>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-5">
                Let&apos;s Build Something Meaningful
              </h2>
              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed mb-4">
                {siteConfig.availabilityNote}
              </p>
              <p className="inline-flex items-center gap-2 font-mono text-xs text-muted-foreground">
                <MapPin size={13} className="text-emerald-400" />
                {siteConfig.location} · Open to remote &amp; international teams
              </p>
            </div>

            <div className="space-y-3">
              <a
                href={`mailto:${siteConfig.email}`}
                className="flex items-center justify-between gap-3 rounded-xl border border-white/12 bg-surface px-5 py-4 hover:border-emerald-500/40 transition-colors"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <Mail size={18} className="text-emerald-400 shrink-0" />
                  <div className="min-w-0">
                    <div className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                      Email
                    </div>
                    <div className="text-sm font-medium truncate">
                      {siteConfig.email}
                    </div>
                  </div>
                </div>
                <ArrowUpRight size={15} className="text-muted-foreground shrink-0" />
              </a>

              <a
                href={siteConfig.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-3 rounded-xl border border-white/12 bg-surface px-5 py-4 hover:border-emerald-500/40 transition-colors"
              >
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                    LinkedIn
                  </div>
                  <div className="text-sm font-medium">
                    linkedin.com/in/arvindhansm
                  </div>
                </div>
                <ArrowUpRight size={15} className="text-muted-foreground shrink-0" />
              </a>

              <a
                href={siteConfig.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-3 rounded-xl border border-white/12 bg-surface px-5 py-4 hover:border-emerald-500/40 transition-colors"
              >
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                    GitHub
                  </div>
                  <div className="text-sm font-medium">
                    github.com/Arvindhan4706
                  </div>
                </div>
                <ArrowUpRight size={15} className="text-muted-foreground shrink-0" />
              </a>

              <a
                href={siteConfig.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-3 rounded-xl border border-emerald-500/25 bg-emerald-500/10 px-5 py-4 text-emerald-300 hover:bg-emerald-500/15 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <MessageCircle size={18} className="shrink-0" />
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-wider text-emerald-300/80">
                      WhatsApp
                    </div>
                    <div className="text-sm font-medium">
                      {siteConfig.whatsapp}
                    </div>
                  </div>
                </div>
                <ArrowUpRight size={15} className="shrink-0" />
              </a>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-white/12 bg-surface p-6 sm:p-8">
              {formState.status === "server_error" && (
                <div
                  role="alert"
                  className="mb-6 p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-red-300 text-sm"
                >
                  {formState.message}
                </div>
              )}

              {formState.status === "network_error" && (
                <div
                  role="alert"
                  className="mb-6 p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-red-300 text-sm"
                >
                  Network error. Please check your connection or email{" "}
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="underline font-medium"
                  >
                    {siteConfig.email}
                  </a>{" "}
                  directly.
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                {/* Honeypot */}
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
                      className="text-xs font-mono uppercase tracking-wider text-muted-foreground"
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
                      className="w-full bg-[#0b0c10] border border-white/12 rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/60 focus:border-emerald-500/60 focus:outline-none"
                      placeholder="Your name"
                    />
                    {getFieldError("name") && (
                      <p
                        id="name-error"
                        role="alert"
                        className="text-red-400 text-xs"
                      >
                        {getFieldError("name")}
                      </p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="email"
                      className="text-xs font-mono uppercase tracking-wider text-muted-foreground"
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
                      className="w-full bg-[#0b0c10] border border-white/12 rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/60 focus:border-emerald-500/60 focus:outline-none"
                      placeholder="you@organization.com"
                    />
                    {getFieldError("email") && (
                      <p
                        id="email-error"
                        role="alert"
                        className="text-red-400 text-xs"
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
                      className="text-xs font-mono uppercase tracking-wider text-muted-foreground"
                    >
                      Organization / Company
                    </label>
                    <input
                      type="text"
                      id="company"
                      name="company"
                      className="w-full bg-[#0b0c10] border border-white/12 rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/60 focus:border-emerald-500/60 focus:outline-none"
                      placeholder="Company, lab, or team"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="projectType"
                      className="text-xs font-mono uppercase tracking-wider text-muted-foreground"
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
                      className="w-full bg-[#0b0c10] border border-white/12 rounded-xl px-4 py-3 text-sm text-foreground focus:border-emerald-500/60 focus:outline-none"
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
                        className="text-red-400 text-xs"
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
                      className="text-xs font-mono uppercase tracking-wider text-muted-foreground"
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
                      className="w-full bg-[#0b0c10] border border-white/12 rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/60 focus:border-emerald-500/60 focus:outline-none"
                    />
                    {getFieldError("budget") && (
                      <p
                        id="budget-error"
                        role="alert"
                        className="text-red-400 text-xs"
                      >
                        {getFieldError("budget")}
                      </p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="timeline"
                      className="text-xs font-mono uppercase tracking-wider text-muted-foreground"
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
                      className="w-full bg-[#0b0c10] border border-white/12 rounded-xl px-4 py-3 text-sm text-foreground focus:border-emerald-500/60 focus:outline-none"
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
                        className="text-red-400 text-xs"
                      >
                        {getFieldError("timeline")}
                      </p>
                    )}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="website"
                    className="text-xs font-mono uppercase tracking-wider text-muted-foreground"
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
                    className="w-full bg-[#0b0c10] border border-white/12 rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/60 focus:border-emerald-500/60 focus:outline-none"
                    placeholder="https://"
                  />
                  {getFieldError("website") && (
                    <p
                      id="website-error"
                      role="alert"
                      className="text-red-400 text-xs"
                    >
                      {getFieldError("website")}
                    </p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="description"
                    className="text-xs font-mono uppercase tracking-wider text-muted-foreground"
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
                    className="w-full bg-[#0b0c10] border border-white/12 rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/60 focus:border-emerald-500/60 focus:outline-none resize-none"
                    placeholder="Share your engineering problem, role details, research topic, or product scope."
                  />
                  {getFieldError("description") && (
                    <p
                      id="description-error"
                      role="alert"
                      className="text-red-400 text-xs"
                    >
                      {getFieldError("description")}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={formState.status === "loading"}
                  className="w-full bg-emerald-500 text-[#06130e] py-3.5 rounded-full text-sm font-semibold hover:bg-emerald-400 transition-colors flex items-center justify-center gap-2 disabled:opacity-70"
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
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

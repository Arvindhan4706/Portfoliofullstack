"use client";

import { useState, type FormEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight,
  CheckCircle2,
  Loader2,
  Mail,
  MessageCircle,
  Send,
} from "lucide-react";
import { siteConfig } from "@/data/site";
import {
  CornerDots,
  Reveal,
  RollText,
  STUDIO_EASE,
} from "@/components/motion/MotionPrimitives";

const askPrompts = [
  "Have an idea?",
  "A new business?",
  "A website that needs a complete rethink?",
  "A digital product you've been thinking about?",
];

const buildOptions = [
  { label: "Website Design", apiType: "business_website" },
  { label: "Website Development", apiType: "web_application" },
  { label: "E-commerce", apiType: "ecommerce" },
  { label: "Interactive & 3D", apiType: "web_application" },
  { label: "Brand Kits & Identity", apiType: "business_website" },
  { label: "Apps & SaaS", apiType: "full_stack_product" },
  { label: "AI & Automation", apiType: "ai_system" },
  { label: "Digital Strategy", apiType: "other" },
  { label: "Something else", apiType: "other" },
] as const;

const helpOptions = [
  "Website Design",
  "Website Development",
  "E-commerce",
  "Interactive & 3D",
  "Brand Kits & Identity",
  "Apps & SaaS",
  "AI & Automation",
  "Digital Strategy",
];

const budgetPresets = ["Not sure yet", "Let's discuss", "₹25k – ₹75k", "₹75k+"];

type FormState =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "success" }
  | { status: "validation_error"; fields: Record<string, string> }
  | { status: "server_error"; message: string }
  | { status: "network_error" };

export const Contact = () => {
  const [formState, setFormState] = useState<FormState>({ status: "idle" });
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [primaryBuild, setPrimaryBuild] = useState<string>("Website Design");
  const [helpWith, setHelpWith] = useState<string[]>([]);
  const [budget, setBudget] = useState("Not sure yet");
  const [timeline, setTimeline] = useState("flexible");
  const [website, setWebsite] = useState("");
  const [description, setDescription] = useState("");

  const getFieldError = (field: string): string | null => {
    if (formState.status === "validation_error") {
      return formState.fields[field] || null;
    }
    return null;
  };

  const toggleHelp = (item: string) => {
    setHelpWith((prev) =>
      prev.includes(item) ? prev.filter((x) => x !== item) : [...prev, item]
    );
  };

  const clearForm = () => {
    setName("");
    setEmail("");
    setCompany("");
    setPrimaryBuild("Website Design");
    setHelpWith([]);
    setBudget("Not sure yet");
    setTimeline("flexible");
    setWebsite("");
    setDescription("");
    setFormState({ status: "idle" });
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormState({ status: "loading" });

    const matchedBuild =
      buildOptions.find((b) => b.label === primaryBuild)?.apiType || "other";
    const composedDesc = [
      `Looking to build: ${primaryBuild}`,
      helpWith.length > 0 ? `Needs help with: ${helpWith.join(", ")}` : "",
      "",
      description.trim(),
    ]
      .filter((line) => line !== undefined)
      .join("\n")
      .trim();

    const fd = new FormData(e.currentTarget);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          company: company.trim(),
          projectType: matchedBuild,
          budget: budget.trim() || "Let's discuss",
          timeline,
          website: website.trim(),
          description: composedDesc,
          honeypot: (fd.get("website_url") as string) || "",
        }),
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

  return (
    <div className="flex-1">
      {/* S1 — Dark Contact Hero with 4 italic pills + pulsing red dot "Let's talk." (Sheet 10) */}
      <section
        id="contact"
        data-chapter="dark"
        data-tone="dark"
        className="relative bg-transparent text-[var(--ink)] pt-36 pb-16 md:pt-44 md:pb-20 overflow-hidden text-center transition-colors duration-500"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[520px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.06)_0%,transparent_72%)]"
        />
        <div className="relative max-w-4xl mx-auto px-6 flex flex-col items-center gap-6">
          <Reveal>
            <span className="pill-label">Contact</span>
          </Reveal>
          <Reveal delay={0.04}>
            <h1 className="text-[46px] sm:text-[68px] md:text-[88px] font-light leading-[0.96] tracking-[-0.052em]">
              Let&apos;s build something worth remembering.
            </h1>
          </Reveal>
          <Reveal delay={0.08}>
            <ul className="flex flex-wrap justify-center gap-2 max-w-2xl">
              {askPrompts.map((prompt) => (
                <li
                  key={prompt}
                  className="inline-flex items-center min-h-[32px] px-3.5 py-1 rounded-full bg-white/[0.06] border border-white/[0.1] text-[13px] italic font-normal text-[var(--ink)]"
                >
                  {prompt}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.12}>
            <div className="inline-flex items-center gap-3 text-[19px] font-medium tracking-[-0.025em] text-[var(--ink)]">
              <span className="relative flex w-2.5 h-2.5">
                <span className="animate-ts-pulse absolute inset-0 rounded-full bg-[#ff3b3b]" />
                <span className="relative inline-flex w-2.5 h-2.5 rounded-full bg-[#ff3b3b]" />
              </span>
              <span>Let&apos;s talk.</span>
            </div>
          </Reveal>
        </div>
      </section>

      {/* S2 — Adaptive Start a Project Card: Dark top-of-page -> morphs Light while scrolling (Sheet 10) */}
      <section
        id="project-form"
        data-chapter="light"
        data-chapter-at="0.18"
        className="relative bg-transparent text-[var(--ink)] py-10 md:py-24 pb-24 transition-colors duration-500"
      >
        <div className="max-w-[1220px] mx-auto px-6 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          {/* Main Form Card */}
          <div className="relative lg:col-span-8 rounded-[28px] border border-[var(--line)] bg-[var(--surface-1)] p-7 sm:p-10 md:p-12 transition-colors duration-500">
            <CornerDots />
            <div className="relative z-[2]">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--line)] pb-6 mb-8">
                <div>
                  <h2 className="text-[30px] md:text-[38px] font-light tracking-[-0.04em] text-[var(--ink)]">
                    Start a Project
                  </h2>
                  <p className="text-[12.5px] text-[var(--muted-strong)] mt-1">
                    Fields marked <span className="text-[#fb2629]">*</span> are required
                  </p>
                </div>
                <button
                  type="button"
                  onClick={clearForm}
                  className="rounded-full border border-[var(--line-3)] px-4 py-1.5 text-[12px] text-[var(--ink-2)] hover:text-[var(--ink)] hover:border-[var(--ink)] transition-colors"
                >
                  Clear
                </button>
              </div>

              {formState.status === "success" ? (
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, ease: STUDIO_EASE }}
                  className="rounded-[24px] border border-[var(--line)] bg-[var(--surface-2)] p-10 md:p-14 text-center space-y-5"
                >
                  <div className="w-14 h-14 mx-auto rounded-full bg-[var(--ink)] text-[#4ade80] flex items-center justify-center">
                    <CheckCircle2 size={26} />
                  </div>
                  <h3 className="text-[34px] font-light tracking-[-0.03em] text-[var(--ink)]">
                    Thank you.
                  </h3>
                  <p className="text-[15px] font-light text-[var(--ink-2)] max-w-md mx-auto">
                    Your message has been sent directly to {siteConfig.name}. We
                    will review your brief and reply shortly.
                  </p>
                  <button
                    type="button"
                    onClick={clearForm}
                    className="rounded-full bg-[var(--ink)] text-[var(--bg)] px-6 py-3 text-[13px] font-medium hover:opacity-90 transition-opacity"
                  >
                    Send another message
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-7" noValidate>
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

                  <AnimatePresence mode="wait">
                    {formState.status === "server_error" && (
                      <motion.div
                        key="server_error"
                        initial={{ opacity: 0, y: -6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        role="alert"
                        className="rounded-[14px] border border-[#fb2629]/40 bg-[#fb2629]/10 px-5 py-3.5 text-[13px] text-[#fb2629]"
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
                        className="rounded-[14px] border border-[#fb2629]/40 bg-[#fb2629]/10 px-5 py-3.5 text-[13px] text-[#fb2629]"
                      >
                        Network error. Please email{" "}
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

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="space-y-2">
                      <label htmlFor="ct-name" className="block text-[12.5px] font-medium text-[var(--ink)]">
                        Your Name <span className="text-[#fb2629]">*</span>
                      </label>
                      <input
                        id="ct-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your name"
                        className="w-full rounded-[14px] border border-[var(--line-3)] bg-[var(--bg)] px-4 py-3 text-[14.5px] text-[var(--ink)] placeholder:text-[var(--muted)] focus:border-[var(--ink)] focus:outline-none transition-colors"
                      />
                      {getFieldError("name") && (
                        <p role="alert" className="text-[12px] text-[#fb2629]">
                          {getFieldError("name")}
                        </p>
                      )}
                    </div>

                    <div className="space-y-2">
                      <label htmlFor="ct-email" className="block text-[12.5px] font-medium text-[var(--ink)]">
                        Email Address <span className="text-[#fb2629]">*</span>
                      </label>
                      <input
                        id="ct-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@company.com"
                        className="w-full rounded-[14px] border border-[var(--line-3)] bg-[var(--bg)] px-4 py-3 text-[14.5px] text-[var(--ink)] placeholder:text-[var(--muted)] focus:border-[var(--ink)] focus:outline-none transition-colors"
                      />
                      {getFieldError("email") && (
                        <p role="alert" className="text-[12px] text-[#fb2629]">
                          {getFieldError("email")}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="space-y-2">
                      <label htmlFor="ct-company" className="block text-[12.5px] font-medium text-[var(--ink)]">
                        Company / Brand
                      </label>
                      <input
                        id="ct-company"
                        type="text"
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        placeholder="Optional"
                        className="w-full rounded-[14px] border border-[var(--line-3)] bg-[var(--bg)] px-4 py-3 text-[14.5px] text-[var(--ink)] placeholder:text-[var(--muted)] focus:border-[var(--ink)] focus:outline-none transition-colors"
                      />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="ct-website" className="block text-[12.5px] font-medium text-[var(--ink)]">
                        Existing Website / Repo
                      </label>
                      <input
                        id="ct-website"
                        type="url"
                        value={website}
                        onChange={(e) => setWebsite(e.target.value)}
                        placeholder="https:// (optional)"
                        className="w-full rounded-[14px] border border-[var(--line-3)] bg-[var(--bg)] px-4 py-3 text-[14.5px] text-[var(--ink)] placeholder:text-[var(--muted)] focus:border-[var(--ink)] focus:outline-none transition-colors"
                      />
                      {getFieldError("website") && (
                        <p role="alert" className="text-[12px] text-[#fb2629]">
                          {getFieldError("website")}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Single-select pills */}
                  <fieldset className="space-y-2.5">
                    <legend className="text-[12.5px] font-medium text-[var(--ink)]">
                      What are you looking to build?{" "}
                      <span className="font-normal text-[var(--muted-strong)] ml-1">
                        Choose one
                      </span>
                    </legend>
                    <div className="flex flex-wrap gap-2">
                      {buildOptions.map((opt) => {
                        const active = primaryBuild === opt.label;
                        return (
                          <button
                            key={opt.label}
                            type="button"
                            onClick={() => setPrimaryBuild(opt.label)}
                            className={`rounded-full px-3.5 py-2 text-[12.5px] border transition-colors ${
                              active
                                ? "bg-[var(--ink)] text-[var(--bg)] border-[var(--ink)] font-medium"
                                : "bg-[var(--surface-2)] text-[var(--ink-2)] border-[var(--line)] hover:border-[var(--line-3)]"
                            }`}
                          >
                            {opt.label}
                          </button>
                        );
                      })}
                    </div>
                  </fieldset>

                  {/* Multi-select pills */}
                  <fieldset className="space-y-2.5">
                    <legend className="text-[12.5px] font-medium text-[var(--ink)]">
                      What do you need help with?{" "}
                      <span className="font-normal text-[var(--muted-strong)] ml-1">
                        Choose any
                      </span>
                    </legend>
                    <div className="flex flex-wrap gap-2">
                      {helpOptions.map((opt) => {
                        const active = helpWith.includes(opt);
                        return (
                          <button
                            key={opt}
                            type="button"
                            onClick={() => toggleHelp(opt)}
                            className={`rounded-full px-3.5 py-2 text-[12.5px] border transition-colors ${
                              active
                                ? "bg-[#fb2629] text-white border-[#fb2629]"
                                : "bg-transparent text-[var(--ink-2)] border-[var(--line-3)] hover:border-[var(--ink)]"
                            }`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                  </fieldset>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="space-y-2">
                      <label htmlFor="ct-budget" className="block text-[12.5px] font-medium text-[var(--ink)]">
                        Estimated Budget{" "}
                        <span className="font-normal text-[var(--muted-strong)] ml-1">
                          Optional
                        </span>
                      </label>
                      <input
                        id="ct-budget"
                        type="text"
                        value={budget}
                        onChange={(e) => setBudget(e.target.value)}
                        className="w-full rounded-[14px] border border-[var(--line-3)] bg-[var(--bg)] px-4 py-3 text-[14.5px] text-[var(--ink)] focus:border-[var(--ink)] focus:outline-none transition-colors"
                      />
                      <div className="flex flex-wrap gap-1.5">
                        {budgetPresets.map((preset) => (
                          <button
                            key={preset}
                            type="button"
                            onClick={() => setBudget(preset)}
                            className={`rounded-full px-3 py-1 text-[11px] border transition-colors ${
                              budget === preset
                                ? "bg-[var(--ink)] text-[var(--bg)] border-[var(--ink)]"
                                : "border-[var(--line-3)] text-[var(--ink-2)] hover:border-[var(--ink)]"
                            }`}
                          >
                            {preset}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label htmlFor="ct-timeline" className="block text-[12.5px] font-medium text-[var(--ink)]">
                        Timeline
                      </label>
                      <select
                        id="ct-timeline"
                        value={timeline}
                        onChange={(e) => setTimeline(e.target.value)}
                        className="w-full rounded-[14px] border border-[var(--line-3)] bg-[var(--bg)] text-[var(--ink)] px-4 py-3 text-[14.5px] focus:border-[var(--ink)] focus:outline-none transition-colors"
                      >
                        <option value="flexible">Flexible</option>
                        <option value="asap">As soon as possible</option>
                        <option value="1_month">Within 1 month</option>
                        <option value="1_3_months">1–3 months</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="ct-desc" className="block text-[12.5px] font-medium text-[var(--ink)]">
                      Tell us a little about your idea <span className="text-[#fb2629]">*</span>
                    </label>
                    <textarea
                      id="ct-desc"
                      required
                      rows={5}
                      maxLength={2800}
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      placeholder="Share your goals, product vision, timeline, or anything on your mind..."
                      className="w-full rounded-[18px] border border-[var(--line-3)] bg-[var(--bg)] px-4 py-3.5 text-[14.5px] text-[var(--ink)] placeholder:text-[var(--muted)] focus:border-[var(--ink)] focus:outline-none transition-colors resize-none"
                    />
                    {getFieldError("description") && (
                      <p role="alert" className="text-[12px] text-[#fb2629]">
                        {getFieldError("description")}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-col gap-3 pt-1">
                    <button
                      type="submit"
                      disabled={formState.status === "loading"}
                      className="group w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-full bg-[var(--ink)] text-[var(--bg)] px-8 py-4 text-[14.5px] font-medium hover:opacity-90 transition-all disabled:opacity-65"
                    >
                      {formState.status === "loading" ? (
                        <>
                          <Loader2 size={16} className="animate-spin" />
                          <span>Sending...</span>
                        </>
                      ) : (
                        <>
                          <Send size={15} />
                          <RollText>Start the conversation</RollText>
                        </>
                      )}
                    </button>
                    <span className="text-[12px] text-[var(--muted-strong)]">
                      Sends directly via our verified contact API.{" "}
                      <a href="/privacy" className="underline underline-offset-4 hover:text-[var(--ink)]">
                        How we handle your details
                      </a>
                      .
                    </span>
                  </div>
                </form>
              )}
            </div>
          </div>

          {/* Right Sticky "Before You Send" Card matching Sheet 10 */}
          <aside className="lg:col-span-4 flex flex-col gap-4">
            <div className="relative rounded-[28px] border border-[var(--line)] bg-[var(--surface-1)] p-7 sm:p-8 space-y-5 lg:sticky lg:top-28 transition-colors duration-500">
              <CornerDots />
              <div className="relative z-[2] space-y-4">
                <span className="text-[10.5px] uppercase tracking-[0.14em] text-[var(--muted-strong)] block">
                  Before You Send
                </span>
                <h3 className="text-[24px] font-light tracking-[-0.03em] leading-[1.18] text-[var(--ink)]">
                  Don&apos;t have everything figured out? That&apos;s okay.
                </h3>
                <p className="text-[13.5px] font-light leading-[1.6] text-[var(--ink-2)]">
                  That&apos;s okay.
                </p>
                <ul className="space-y-2 text-[13.5px] font-light text-[var(--ink-2)]">
                  <li>✓ You don&apos;t need a perfect brief.</li>
                  <li>✓ You don&apos;t need technical knowledge.</li>
                  <li>✓ You don&apos;t even need to know exactly what you want yet.</li>
                </ul>
                <p className="text-[13.5px] font-light leading-[1.6] text-[var(--ink-2)] pt-1">
                  Tell us what you have in mind. We&apos;ll take it from there.
                </p>

                <div className="space-y-2.5 pt-3 border-t border-[var(--line)]">
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="group flex items-center justify-between gap-3 rounded-[16px] border border-[var(--line-3)] bg-[var(--bg)] hover:border-[var(--ink)] px-4 py-3.5 transition-colors"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <Mail size={15} className="shrink-0 text-[var(--ink)]" />
                      <div className="min-w-0">
                        <div className="text-[10px] uppercase tracking-[0.12em] text-[var(--muted-strong)]">
                          Email us
                        </div>
                        <div className="text-[13px] font-medium truncate text-[var(--ink)]">
                          {siteConfig.email}
                        </div>
                      </div>
                    </div>
                    <ArrowUpRight size={14} className="shrink-0 text-[var(--muted-strong)] group-hover:text-[var(--ink)]" />
                  </a>

                  <a
                    href={siteConfig.whatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-3 rounded-[16px] border border-[var(--line-3)] bg-[var(--bg)] hover:border-[var(--ink)] px-4 py-3.5 transition-colors"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <MessageCircle size={15} className="shrink-0 text-[var(--ink)]" />
                      <div className="min-w-0">
                        <div className="text-[10px] uppercase tracking-[0.12em] text-[var(--muted-strong)]">
                          WhatsApp
                        </div>
                        <div className="text-[13px] font-medium truncate text-[var(--ink)]">
                          {siteConfig.whatsapp}
                        </div>
                      </div>
                    </div>
                    <ArrowUpRight size={14} className="shrink-0 text-[var(--muted-strong)] group-hover:text-[var(--ink)]" />
                  </a>

                  <div className="grid grid-cols-2 gap-2.5">
                    <a
                      href={siteConfig.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between rounded-[14px] border border-[var(--line-3)] bg-[var(--bg)] hover:border-[var(--ink)] px-4 py-2.5 text-[12.5px] font-medium text-[var(--ink)] transition-colors"
                    >
                      <span>LinkedIn</span>
                      <ArrowUpRight size={13} />
                    </a>
                    <a
                      href={siteConfig.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between rounded-[14px] border border-[var(--line-3)] bg-[var(--bg)] hover:border-[var(--ink)] px-4 py-2.5 text-[12.5px] font-medium text-[var(--ink)] transition-colors"
                    >
                      <span>GitHub</span>
                      <ArrowUpRight size={13} />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
};

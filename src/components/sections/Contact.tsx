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
  Reveal,
  RollText,
  STUDIO_EASE,
} from "@/components/motion/MotionPrimitives";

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
      {/* S1 — Dark Contact Hero */}
      <section
        id="contact"
        data-chapter="dark"
        data-tone="dark"
        className="relative bg-black text-[#f4f4f2] pt-36 pb-20 md:pt-44 md:pb-28 overflow-hidden"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[520px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.06)_0%,transparent_72%)]"
        />
        <div className="relative max-w-[1344px] mx-auto px-6 md:px-12 space-y-6">
          <Reveal>
            <span className="pill-label">Contact</span>
          </Reveal>
          <Reveal delay={0.04}>
            <h1 className="text-[48px] sm:text-[72px] md:text-[96px] font-light leading-[0.96] tracking-[-0.052em] max-w-[14ch]">
              Let&apos;s build something worth remembering.
            </h1>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="text-[18px] md:text-[21px] font-light leading-[1.55] text-[#f4f4f2]/65 max-w-2xl">
              Have an idea? A new business? A website that needs a complete
              rethink? A digital product you&apos;ve been thinking about?
              Let&apos;s talk.
            </p>
          </Reveal>
        </div>
      </section>

      {/* S2 — Light Start a Project Form (#project-form) mirroring teseract.in */}
      <section
        id="project-form"
        data-chapter="light"
        data-tone="light"
        className="relative bg-white text-[#0b0b0b] py-20 md:py-32"
      >
        <div className="max-w-[1344px] mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-14 items-start">
          {/* Main Form Column */}
          <div className="lg:col-span-8">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-black/[0.1] pb-6 mb-10">
              <div>
                <h2 className="text-[32px] md:text-[42px] font-light tracking-[-0.04em]">
                  Start a Project
                </h2>
                <p className="text-[13px] text-[#0b0b0b]/55 mt-1">
                  Fields marked * are required
                </p>
              </div>
              <button
                type="button"
                onClick={clearForm}
                className="rounded-full border border-black/[0.14] px-4 py-2 text-[12px] text-[#0b0b0b]/70 hover:bg-black/[0.04] hover:text-[#0b0b0b] transition-colors"
              >
                Clear
              </button>
            </div>

            {formState.status === "success" ? (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, ease: STUDIO_EASE }}
                className="rounded-[28px] border border-black/[0.1] bg-[#f4f4f2] p-10 md:p-14 text-center space-y-5"
              >
                <div className="w-14 h-14 mx-auto rounded-full bg-[#0b0b0b] text-[#4ade80] flex items-center justify-center">
                  <CheckCircle2 size={26} />
                </div>
                <h3 className="text-[36px] font-light tracking-[-0.03em]">
                  Thank you.
                </h3>
                <p className="text-[16px] font-light text-[#0b0b0b]/70 max-w-md mx-auto">
                  Your message has been sent directly to {siteConfig.name}. We
                  will review your brief and reply shortly.
                </p>
                <div className="flex flex-wrap justify-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={clearForm}
                    className="rounded-full bg-[#0b0b0b] text-[#f4f4f2] px-6 py-3 text-[13px] font-medium hover:bg-black transition-colors"
                  >
                    Send another message
                  </button>
                </div>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-8" noValidate>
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
                      className="rounded-[16px] border border-[#fb2629]/40 bg-[#fb2629]/8 px-5 py-4 text-[14px] text-[#970102]"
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
                      className="rounded-[16px] border border-[#fb2629]/40 bg-[#fb2629]/8 px-5 py-4 text-[14px] text-[#970102]"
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

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label
                      htmlFor="ct-name"
                      className="block text-[13px] font-medium text-[#0b0b0b]"
                    >
                      Your Name *
                    </label>
                    <input
                      id="ct-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className="w-full rounded-[14px] border border-black/[0.14] bg-[#fafafa] px-4 py-3.5 text-[15px] text-[#0b0b0b] placeholder:text-[#0b0b0b]/35 focus:border-[#0b0b0b] focus:bg-white focus:outline-none transition-colors"
                    />
                    {getFieldError("name") && (
                      <p role="alert" className="text-[12px] text-[#fb2629]">
                        {getFieldError("name")}
                      </p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <label
                      htmlFor="ct-email"
                      className="block text-[13px] font-medium text-[#0b0b0b]"
                    >
                      Email Address *
                    </label>
                    <input
                      id="ct-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@company.com"
                      className="w-full rounded-[14px] border border-black/[0.14] bg-[#fafafa] px-4 py-3.5 text-[15px] text-[#0b0b0b] placeholder:text-[#0b0b0b]/35 focus:border-[#0b0b0b] focus:bg-white focus:outline-none transition-colors"
                    />
                    {getFieldError("email") && (
                      <p role="alert" className="text-[12px] text-[#fb2629]">
                        {getFieldError("email")}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label
                      htmlFor="ct-company"
                      className="block text-[13px] font-medium text-[#0b0b0b]"
                    >
                      Company / Brand
                    </label>
                    <input
                      id="ct-company"
                      type="text"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="Optional"
                      className="w-full rounded-[14px] border border-black/[0.14] bg-[#fafafa] px-4 py-3.5 text-[15px] text-[#0b0b0b] placeholder:text-[#0b0b0b]/35 focus:border-[#0b0b0b] focus:bg-white focus:outline-none transition-colors"
                    />
                  </div>
                  <div className="space-y-2">
                    <label
                      htmlFor="ct-website"
                      className="block text-[13px] font-medium text-[#0b0b0b]"
                    >
                      Existing Website / Repo
                    </label>
                    <input
                      id="ct-website"
                      type="url"
                      value={website}
                      onChange={(e) => setWebsite(e.target.value)}
                      placeholder="https:// (optional)"
                      className="w-full rounded-[14px] border border-black/[0.14] bg-[#fafafa] px-4 py-3.5 text-[15px] text-[#0b0b0b] placeholder:text-[#0b0b0b]/35 focus:border-[#0b0b0b] focus:bg-white focus:outline-none transition-colors"
                    />
                    {getFieldError("website") && (
                      <p role="alert" className="text-[12px] text-[#fb2629]">
                        {getFieldError("website")}
                      </p>
                    )}
                  </div>
                </div>

                {/* Single-select pills: What are you looking to build? */}
                <fieldset className="space-y-3">
                  <legend className="text-[13px] font-medium text-[#0b0b0b]">
                    What are you looking to build?{" "}
                    <span className="font-normal text-[#0b0b0b]/45 ml-1">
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
                          className={`rounded-full px-4 py-2 text-[13px] border transition-colors ${
                            active
                              ? "bg-[#0b0b0b] text-[#f4f4f2] border-[#0b0b0b]"
                              : "bg-[#f4f4f2] text-[#0b0b0b]/78 border-black/[0.1] hover:border-black/30"
                          }`}
                        >
                          {opt.label}
                        </button>
                      );
                    })}
                  </div>
                </fieldset>

                {/* Multi-select pills: What do you need help with? */}
                <fieldset className="space-y-3">
                  <legend className="text-[13px] font-medium text-[#0b0b0b]">
                    What do you need help with?{" "}
                    <span className="font-normal text-[#0b0b0b]/45 ml-1">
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
                          className={`rounded-full px-4 py-2 text-[13px] border transition-colors ${
                            active
                              ? "bg-[#fb2629] text-white border-[#fb2629]"
                              : "bg-white text-[#0b0b0b]/75 border-black/[0.14] hover:border-black/35"
                          }`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                </fieldset>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2.5">
                    <label
                      htmlFor="ct-budget"
                      className="block text-[13px] font-medium text-[#0b0b0b]"
                    >
                      Estimated Budget{" "}
                      <span className="font-normal text-[#0b0b0b]/45 ml-1">
                        Optional
                      </span>
                    </label>
                    <input
                      id="ct-budget"
                      type="text"
                      value={budget}
                      onChange={(e) => setBudget(e.target.value)}
                      className="w-full rounded-[14px] border border-black/[0.14] bg-[#fafafa] px-4 py-3.5 text-[15px] text-[#0b0b0b] focus:border-[#0b0b0b] focus:bg-white focus:outline-none transition-colors"
                    />
                    <div className="flex flex-wrap gap-1.5">
                      {budgetPresets.map((preset) => (
                        <button
                          key={preset}
                          type="button"
                          onClick={() => setBudget(preset)}
                          className={`rounded-full px-3 py-1 text-[11px] border transition-colors ${
                            budget === preset
                              ? "bg-[#0b0b0b] text-white border-[#0b0b0b]"
                              : "border-black/[0.12] text-[#0b0b0b]/65 hover:border-black/30"
                          }`}
                        >
                          {preset}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-2.5">
                    <label
                      htmlFor="ct-timeline"
                      className="block text-[13px] font-medium text-[#0b0b0b]"
                    >
                      Timeline
                    </label>
                    <select
                      id="ct-timeline"
                      value={timeline}
                      onChange={(e) => setTimeline(e.target.value)}
                      style={{ backgroundColor: "#fafafa", color: "#0b0b0b" }}
                      className="w-full rounded-[14px] border border-black/[0.14] px-4 py-3.5 text-[15px] focus:border-[#0b0b0b] focus:outline-none transition-colors"
                    >
                      <option value="flexible" style={{ backgroundColor: "#fff", color: "#0b0b0b" }}>Flexible</option>
                      <option value="asap" style={{ backgroundColor: "#fff", color: "#0b0b0b" }}>As soon as possible</option>
                      <option value="1_month" style={{ backgroundColor: "#fff", color: "#0b0b0b" }}>Within 1 month</option>
                      <option value="1_3_months" style={{ backgroundColor: "#fff", color: "#0b0b0b" }}>1–3 months</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="ct-desc"
                    className="block text-[13px] font-medium text-[#0b0b0b]"
                  >
                    Tell us a little about your idea *
                  </label>
                  <textarea
                    id="ct-desc"
                    required
                    rows={5}
                    maxLength={2800}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Share your goals, product vision, timeline, or anything on your mind..."
                    className="w-full rounded-[18px] border border-black/[0.14] bg-[#fafafa] px-4 py-3.5 text-[15px] text-[#0b0b0b] placeholder:text-[#0b0b0b]/35 focus:border-[#0b0b0b] focus:bg-white focus:outline-none transition-colors resize-none"
                  />
                  {getFieldError("description") && (
                    <p role="alert" className="text-[12px] text-[#fb2629]">
                      {getFieldError("description")}
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <button
                    type="submit"
                    disabled={formState.status === "loading"}
                    className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-[#0b0b0b] text-[#f4f4f2] px-8 py-4 text-[15px] font-medium hover:bg-black transition-transform hover:scale-[1.02] disabled:opacity-65"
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
                  <span className="text-[12px] text-[#0b0b0b]/50">
                    Sends directly via our verified contact API.{" "}
                    <a href="/privacy" className="underline underline-offset-4 hover:text-[#0b0b0b]">
                      How we handle your details
                    </a>
                    .
                  </span>
                </div>
              </form>
            )}
          </div>

          {/* Right Sticky "Before You Send" Column */}
          <aside className="lg:col-span-4 lg:sticky lg:top-28 space-y-6">
            <div className="rounded-[24px] border border-black/[0.1] bg-[#f4f4f2] p-7 space-y-4">
              <span className="text-[11px] uppercase tracking-[0.14em] text-[#0b0b0b]/50 block">
                Before You Send
              </span>
              <h3 className="text-[24px] font-light tracking-[-0.03em] leading-[1.2]">
                Don&apos;t have everything figured out? That&apos;s okay.
              </h3>
              <p className="text-[14px] font-light leading-[1.65] text-[#0b0b0b]/70">
                You don&apos;t need a perfect brief. You don&apos;t need
                technical knowledge. You don&apos;t even need to know exactly
                what you want yet. Tell us what you have in mind. We&apos;ll
                take it from there.
              </p>
            </div>

            <div className="space-y-3">
              <a
                href={`mailto:${siteConfig.email}`}
                className="group flex items-center justify-between gap-3 rounded-[18px] border border-black/[0.1] bg-white hover:border-black/30 px-5 py-4 transition-colors"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <Mail size={16} className="shrink-0 text-[#0b0b0b]" />
                  <div className="min-w-0">
                    <div className="text-[11px] uppercase tracking-[0.12em] text-[#0b0b0b]/50">
                      Email us
                    </div>
                    <div className="text-[14px] font-medium truncate">
                      {siteConfig.email}
                    </div>
                  </div>
                </div>
                <ArrowUpRight size={15} className="shrink-0 text-[#0b0b0b]/45 group-hover:text-[#0b0b0b]" />
              </a>

              <a
                href={siteConfig.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-3 rounded-[18px] border border-black/[0.1] bg-white hover:border-black/30 px-5 py-4 transition-colors"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <MessageCircle size={16} className="shrink-0 text-[#0b0b0b]" />
                  <div className="min-w-0">
                    <div className="text-[11px] uppercase tracking-[0.12em] text-[#0b0b0b]/50">
                      WhatsApp
                    </div>
                    <div className="text-[14px] font-medium truncate">
                      {siteConfig.whatsapp}
                    </div>
                  </div>
                </div>
                <ArrowUpRight size={15} className="shrink-0 text-[#0b0b0b]/45 group-hover:text-[#0b0b0b]" />
              </a>

              <div className="grid grid-cols-2 gap-3">
                <a
                  href={siteConfig.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-[16px] border border-black/[0.1] bg-white hover:border-black/30 px-4 py-3 text-[13px] font-medium transition-colors"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight size={13} />
                </a>
                <a
                  href={siteConfig.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-[16px] border border-black/[0.1] bg-white hover:border-black/30 px-4 py-3 text-[13px] font-medium transition-colors"
                >
                  <span>GitHub</span>
                  <ArrowUpRight size={13} />
                </a>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
};

"use client";

import { motion } from "framer-motion";
import { Cpu, Code, Globe, Database, Shield, Layers } from "lucide-react";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

const engineeringCapabilities = [
  {
    title: "AI & ML Systems",
    description:
      "Custom ML pipelines, AST/graph analysis, audio DSP, explainable threat scoring, and evaluation harnesses.",
    deliverables: ["Model pipelines", "FastAPI serving", "Evaluation benchmarks"],
    icon: <Cpu className="w-5 h-5" />,
  },
  {
    title: "Full-Stack Web Applications",
    description:
      "End-to-end Next.js and React applications backed by relational databases, authentication, and typed APIs.",
    deliverables: ["Next.js App Router", "Prisma & PostgreSQL", "RBAC Auth"],
    icon: <Code className="w-5 h-5" />,
  },
  {
    title: "Real-Time Streaming & APIs",
    description:
      "Low-latency WebSocket, SSE, and REST services built with FastAPI, Node.js, and schema validation.",
    deliverables: ["WebSockets & SSE", "Zod / Pydantic", "Rate limiting"],
    icon: <Layers className="w-5 h-5" />,
  },
  {
    title: "Data & MLOps Pipelines",
    description:
      "Reproducible training, experiment tracking, data versioning, and statistical drift detection.",
    deliverables: ["DVC & MLflow", "Drift monitoring", "Dockerized services"],
    icon: <Database className="w-5 h-5" />,
  },
  {
    title: "Client & Organizational Platforms",
    description:
      "Production corporate websites, portals, CMS workflows, and commerce integrations tailored to real teams.",
    deliverables: ["Custom UI", "Admin CMS", "SEO & deployment"],
    icon: <Globe className="w-5 h-5" />,
  },
  {
    title: "Testing & Security Hardening",
    description:
      "Automated test coverage, CSP/HSTS headers, input validation, and accessibility audits.",
    deliverables: ["Pytest & Vitest", "Playwright E2E", "Accessibility CI"],
    icon: <Shield className="w-5 h-5" />,
  },
];

export const Services = () => {
  const prefersReduced = usePrefersReducedMotion();

  return (
    <section id="services" className="py-24 md:py-32 bg-surface/30">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="max-w-3xl mb-14">
          <h2 className="font-display text-3xl md:text-5xl font-bold tracking-tight mb-4">
            What I Engineer
          </h2>
          <p className="text-base md:text-lg text-muted-foreground text-balance">
            Capabilities across AI engineering, full-stack product development,
            and production web delivery.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {engineeringCapabilities.map((item, index) => (
            <motion.div
              key={item.title}
              initial={prefersReduced ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="rounded-xl border border-white/12 bg-surface p-6 space-y-4"
            >
              <div className="w-10 h-10 rounded-lg bg-emerald-500/10 border border-emerald-500/25 flex items-center justify-center text-emerald-400">
                {item.icon}
              </div>
              <h3 className="font-display text-lg font-bold tracking-tight">
                {item.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {item.description}
              </p>
              <ul className="space-y-1.5">
                {item.deliverables.map((d) => (
                  <li
                    key={d}
                    className="text-xs font-mono text-foreground/80 flex items-center gap-2"
                  >
                    <span className="w-1 h-1 rounded-full bg-emerald-400 shrink-0" />
                    {d}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

"use client";

import { motion } from "framer-motion";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

const engineeringProcess = [
  {
    step: "01",
    name: "Discover & Scope",
    description:
      "Understand the domain problem, constraints, data availability, and product requirements before writing code.",
  },
  {
    step: "02",
    name: "System Architecture",
    description:
      "Design data schemas, model pipelines, API contracts, and user journeys around measurable outcomes.",
  },
  {
    step: "03",
    name: "Interface & Motion",
    description:
      "Craft accessible, responsive interfaces with deliberate typography and performance-conscious interactions.",
  },
  {
    step: "04",
    name: "Build & Validate",
    description:
      "Implement frontend, backend, ML services, and automated tests to verify edge cases and failure modes.",
  },
  {
    step: "05",
    name: "Ship & Iterate",
    description:
      "Deploy to production with clear documentation, honest limitations, and continuous observability.",
  },
];

export const Process = () => {
  const prefersReduced = usePrefersReducedMotion();

  return (
    <section id="process" className="py-24 md:py-32 bg-surface/40">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="font-display text-3xl md:text-5xl font-bold tracking-tight mb-4">
            Engineering Process
          </h2>
          <p className="text-base md:text-lg text-muted-foreground text-balance">
            A structured approach from problem framing to production delivery.
          </p>
        </div>

        <div className="space-y-8">
          {engineeringProcess.map((step, index) => (
            <motion.div
              key={step.step}
              initial={prefersReduced ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="rounded-xl border border-white/12 bg-surface p-6"
            >
              <span className="font-mono text-xs text-emerald-400 mb-2 block">
                {step.step}
              </span>
              <h3 className="font-display text-xl font-bold tracking-tight mb-2">
                {step.name}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

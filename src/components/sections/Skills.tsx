"use client";

import {
  Reveal,
  ScrollBeamDivider,
  ScrollVelocitySkew,
} from "@/components/motion/MotionPrimitives";

const row1Skills = [
  { cat: "LANGUAGES", name: "Python & TypeScript" },
  { cat: "FRONTEND", name: "React 19 & Next.js" },
  { cat: "BACKEND", name: "Node.js & FastAPI" },
  { cat: "AI & ML", name: "PyTorch, Scikit-learn & LLMs" },
  { cat: "DATABASES", name: "PostgreSQL, Drizzle & Prisma" },
];

const row2Deliverables = [
  { num: "DELIVERABLE // 01", name: "AST & Graph Code Intelligence" },
  { num: "DELIVERABLE // 02", name: "REST, WebSocket & Socket.IO APIs" },
  { num: "DELIVERABLE // 03", name: "MLOps & Drift Pipelines" },
  { num: "DELIVERABLE // 04", name: "Tenant-Isolated Product Systems" },
];

export const Skills = () => {
  return (
    <section
      id="skills"
      className="py-24 bg-surface-container-low border-b border-outline-variant overflow-hidden"
    >
      <Reveal className="max-w-7xl mx-auto px-6 mb-8">
        <span className="font-label text-[11px] tracking-[0.08em] text-on-primary-container uppercase">
          PRODUCTION STACK {"//"} 22S CONTINUOUS LOOP
        </span>
        <h2 className="font-display text-4xl sm:text-5xl md:text-[64px] md:leading-[64px] tracking-[0.02em] text-on-surface uppercase mt-1">
          VERIFIED TECHNICAL SKILLS
        </h2>
        <p className="font-body text-base md:text-lg text-on-surface-variant max-w-prose mt-2">
          Technologies, frameworks and engineering capabilities verified across
          implemented repositories.
        </p>
      </Reveal>

      <Reveal delay={0.1} className="marquee-wrap relative flex flex-col gap-6">
        <div className="max-w-7xl mx-auto px-6 w-full mb-2">
          <ScrollBeamDivider />
        </div>
        <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-surface-container-low to-transparent z-10" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-surface-container-low to-transparent z-10" />

        <ScrollVelocitySkew className="flex flex-col gap-6">
          <div className="flex overflow-hidden">
          <div className="flex gap-4 animate-marquee-right hover:[animation-play-state:paused] shrink-0">
            {[...row1Skills, ...row1Skills, ...row1Skills].map((item, i) => (
              <div
                key={`r1-${i}`}
                className="w-60 bg-surface-container border border-primary/40 hover:border-primary rounded-lg p-4 flex flex-col gap-1 hover:-translate-y-1 transition-all duration-300"
              >
                <span className="font-label text-[10px] tracking-[0.1em] text-on-primary-container uppercase">
                  {item.cat}
                </span>
                <span className="font-headline text-base font-semibold text-on-surface">
                  {item.name}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="flex overflow-hidden">
          <div className="flex gap-4 animate-marquee-left hover:[animation-play-state:paused] shrink-0">
            {[...row2Deliverables, ...row2Deliverables, ...row2Deliverables].map(
              (item, i) => (
                <div
                  key={`r2-${i}`}
                  className="w-72 bg-surface-container border border-tertiary/40 hover:border-tertiary rounded-lg p-4 flex flex-col gap-1 hover:-translate-y-1 transition-all duration-300"
                >
                  <span className="font-label text-[10px] tracking-[0.1em] text-tertiary uppercase">
                    {item.num}
                  </span>
                  <span className="font-headline text-base font-semibold text-on-surface">
                    {item.name}
                  </span>
                </div>
              )
            )}
          </div>
          </div>
        </ScrollVelocitySkew>
      </Reveal>
    </section>
  );
};

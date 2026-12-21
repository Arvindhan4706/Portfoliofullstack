"use client";

import { Reveal, ScrollVelocitySkew } from "@/components/motion/MotionPrimitives";

const row1Skills = [
  { cat: "Languages", name: "Python & TypeScript" },
  { cat: "Frontend", name: "React 19 & Next.js" },
  { cat: "Backend", name: "Node.js & FastAPI" },
  { cat: "AI & ML", name: "PyTorch, Scikit-learn & LLMs" },
  { cat: "Databases", name: "PostgreSQL, Drizzle & Prisma" },
];

const row2Deliverables = [
  { num: "01", name: "AST & Graph Code Intelligence" },
  { num: "02", name: "REST, WebSocket & Socket.IO APIs" },
  { num: "03", name: "MLOps & Drift Pipelines" },
  { num: "04", name: "Tenant-Isolated Product Systems" },
];

export const Skills = () => {
  return (
    <section
      id="skills"
      data-chapter="dark"
      data-tone="dark"
      className="py-24 bg-black text-[#f4f4f2] border-b border-white/[0.08] overflow-hidden"
    >
      <Reveal className="max-w-[1344px] mx-auto px-6 md:px-12 mb-12 space-y-4">
        <span className="pill-label">Production Stack</span>
        <h1 className="text-[48px] sm:text-[68px] md:text-[84px] font-light leading-[0.95] tracking-[-0.05em]">
          Verified Technical Skills
        </h1>
        <p className="text-[16px] md:text-[18px] font-light text-[#f4f4f2]/65 max-w-2xl">
          Technologies, frameworks and engineering capabilities verified across
          implemented repositories.
        </p>
      </Reveal>

      <div className="relative flex flex-col gap-5 ts-marquee-mask">
        <ScrollVelocitySkew className="flex flex-col gap-5">
          <div className="flex overflow-hidden">
            <div className="flex gap-4 animate-marquee-right hover:[animation-play-state:paused] shrink-0">
              {[...row1Skills, ...row1Skills, ...row1Skills].map((item, i) => (
                <div
                  key={`r1-${i}`}
                  className="w-64 bg-[#0b0b0b] border border-white/[0.1] hover:border-white/30 rounded-[20px] p-5 flex flex-col gap-1.5 transition-colors"
                >
                  <span className="text-[10px] tracking-[0.14em] text-[#fb2629] uppercase">
                    {item.cat}
                  </span>
                  <span className="text-[18px] font-light tracking-[-0.02em] text-[#f4f4f2]">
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
                    className="w-72 bg-[#0b0b0b] border border-white/[0.1] hover:border-white/30 rounded-[20px] p-5 flex flex-col gap-1.5 transition-colors"
                  >
                    <span className="text-[10px] tabular-nums tracking-[0.14em] text-[#f4f4f2]/45 uppercase">
                      Deliverable {item.num}
                    </span>
                    <span className="text-[17px] font-light tracking-[-0.02em] text-[#f4f4f2]">
                      {item.name}
                    </span>
                  </div>
                )
              )}
            </div>
          </div>
        </ScrollVelocitySkew>
      </div>
    </section>
  );
};

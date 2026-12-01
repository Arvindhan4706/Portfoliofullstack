"use client";

export const ValueStrip = () => {
  const capabilities = [
    "AST & CODE GRAPH INTELLIGENCE",
    "REAL-TIME AUDIO ANTI-SPOOFING",
    "EXPLAINABLE THREAT DETECTION",
    "REPRODUCIBLE MLOPS (DVC / MLFLOW)",
    "NEXT.JS & TYPESCRIPT SYSTEMS",
    "FASTAPI & WEBSOCKET BACKENDS",
    "PRISMA & POSTGRESQL ARCHITECTURE",
    "PRODUCTION DEPLOYMENT",
  ];

  return (
    <section
      aria-label="Engineering Capabilities"
      className="border-b border-white/10 bg-surface py-4 overflow-hidden"
    >
      <div className="flex w-full whitespace-nowrap">
        <div className="animate-marquee inline-flex items-center">
          {capabilities.map((item, i) => (
            <div key={`first-${i}`} className="flex items-center">
              <span className="font-mono text-[11px] font-medium tracking-[0.2em] text-muted-foreground mx-5 md:mx-8">
                {item}
              </span>
              <span className="text-emerald-500/60 mx-1">/</span>
            </div>
          ))}
        </div>
        <div
          className="animate-marquee inline-flex items-center"
          aria-hidden="true"
        >
          {capabilities.map((item, i) => (
            <div key={`second-${i}`} className="flex items-center">
              <span className="font-mono text-[11px] font-medium tracking-[0.2em] text-muted-foreground mx-5 md:mx-8">
                {item}
              </span>
              <span className="text-emerald-500/60 mx-1">/</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

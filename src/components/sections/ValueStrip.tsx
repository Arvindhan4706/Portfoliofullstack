"use client";

export const ValueStrip = () => {
  const capabilities = [
    "AST & CODE GRAPH INTELLIGENCE",
    "REAL-TIME AUDIO ANTI-SPOOFING",
    "EXPLAINABLE THREAT DETECTION",
    "REPRODUCIBLE MLOPS (DVC / MLFLOW)",
    "NEXT.JS & TYPESCRIPT SYSTEMS",
    "FASTAPI & SOCKET.IO BACKENDS",
    "DRIZZLE & PRISMA POSTGRESQL",
    "Teseract Creative Studios STUDIO",
  ];

  return (
    <section
      aria-label="Engineering Capabilities"
      className="border-b border-outline-variant bg-surface-container-low py-4 overflow-hidden"
    >
      <div className="flex w-full whitespace-nowrap">
        <div className="animate-marquee inline-flex items-center">
          {capabilities.map((item, i) => (
            <div key={`first-${i}`} className="flex items-center">
              <span className="font-label text-[11px] font-medium tracking-[0.2em] text-on-surface-variant mx-5 md:mx-8">
                {item}
              </span>
              <span className="text-primary mx-1">{"//"}</span>
            </div>
          ))}
        </div>
        <div
          className="animate-marquee inline-flex items-center"
          aria-hidden="true"
        >
          {capabilities.map((item, i) => (
            <div key={`second-${i}`} className="flex items-center">
              <span className="font-label text-[11px] font-medium tracking-[0.2em] text-on-surface-variant mx-5 md:mx-8">
                {item}
              </span>
              <span className="text-primary mx-1">{"//"}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

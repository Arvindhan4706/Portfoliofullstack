"use client";

import { Printer } from "lucide-react";

export const PrintResumeButton = () => {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="inline-flex items-center gap-2 rounded bg-primary text-on-primary px-5 py-2.5 font-label text-xs uppercase tracking-[0.06em] font-semibold hover:bg-secondary transition-colors"
    >
      <Printer size={15} />
      Print / Save as PDF
    </button>
  );
};

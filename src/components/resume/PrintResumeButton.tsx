"use client";

import { Printer } from "lucide-react";

export const PrintResumeButton = () => {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="inline-flex items-center gap-2 rounded-full bg-emerald-500 text-[#06130e] px-5 py-2.5 text-xs font-semibold hover:bg-emerald-400 transition-colors"
    >
      <Printer size={15} />
      Print / Save as PDF
    </button>
  );
};

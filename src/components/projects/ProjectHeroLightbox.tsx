"use client";

import { useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Maximize2, X } from "lucide-react";
import { STUDIO_EASE } from "@/components/motion/MotionPrimitives";

export const ProjectHeroLightbox = ({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) => {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        data-cursor="Tap to enlarge"
        aria-label={`Enlarge ${title} preview`}
        className="group relative block w-full text-left rounded-[28px] md:rounded-[36px] overflow-hidden border border-white/[0.12] bg-[#0b0b0b] cursor-zoom-in"
      >
        {children}
        <span className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 rounded-full bg-black/80 backdrop-blur-md border border-white/20 px-3.5 py-2 text-[11px] uppercase tracking-[0.12em] text-[#f4f4f2] opacity-85 group-hover:opacity-100 transition-opacity">
          <Maximize2 size={12} />
          Tap to enlarge
        </span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`${title} enlarged preview`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-[300] bg-black/95 backdrop-blur-xl p-6 md:p-12 flex items-center justify-center"
          >
            <button
              type="button"
              aria-label="Close preview"
              onClick={() => setOpen(false)}
              className="absolute top-6 right-6 w-11 h-11 rounded-full border border-white/20 bg-white/10 text-white flex items-center justify-center hover:bg-white/20 transition-colors"
            >
              <X size={18} />
            </button>
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.26, ease: STUDIO_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-6xl rounded-[24px] overflow-hidden border border-white/15 bg-black shadow-2xl"
            >
              {children}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

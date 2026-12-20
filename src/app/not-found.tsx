import Link from "next/link";
import { Reveal } from "@/components/motion/MotionPrimitives";

export default function NotFound() {
  return (
    <div className="min-h-[80vh] flex items-center justify-center px-6 pt-28 pb-24 bg-black">
      <Reveal className="max-w-2xl text-center flex flex-col items-center gap-6">
        <span className="pill-label">Status · Route Not Found</span>
        <h1 className="text-[64px] sm:text-[96px] font-light leading-[0.95] tracking-[-0.05em] text-[#f4f4f2]">
          404.
        </h1>
        <p className="text-[17px] font-light leading-[1.6] text-[#f4f4f2]/65 max-w-md">
          The page or project route you requested does not exist. Return home or
          explore the work.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Link
            href="/"
            className="px-7 py-3.5 rounded-[16px] bg-[#f4f4f2] text-black text-[14px] font-medium hover:bg-white transition-colors"
          >
            Return Home
          </Link>
          <Link
            href="/projects"
            className="px-7 py-3.5 rounded-[16px] border border-white/[0.16] bg-white/[0.04] text-[#f4f4f2] text-[14px] hover:bg-white/[0.09] transition-colors"
          >
            Explore Our Work
          </Link>
        </div>
      </Reveal>
    </div>
  );
}

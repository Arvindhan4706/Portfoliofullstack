import Link from "next/link";
import { Reveal } from "@/components/motion/MotionPrimitives";

export default function NotFound() {
  return (
    <div className="min-h-[75vh] flex items-center justify-center px-6 py-24 bg-gradient-to-b from-primary-container/20 via-surface to-surface">
      <Reveal className="max-w-2xl text-center flex flex-col items-center gap-6">
        <span className="font-label text-[11px] tracking-[0.08em] text-on-primary-container bg-primary-container border border-primary px-4 py-1 rounded uppercase">
          STATUS // ROUTE NOT FOUND
        </span>
        <h1 className="font-display text-5xl sm:text-7xl md:text-[96px] md:leading-[92px] text-on-surface uppercase">
          404 — LOST IN THE SYSTEM.
        </h1>
        <p className="font-body text-base md:text-lg text-on-surface-variant max-w-md">
          The requested endpoint or project route does not exist in this build.
          Return to the main portfolio to continue exploring.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/"
            className="px-6 py-3.5 rounded bg-primary text-on-primary font-label text-xs tracking-[0.06em] font-semibold uppercase transition-transform hover:scale-[1.02]"
          >
            Return Home
          </Link>
          <Link
            href="/projects"
            className="px-6 py-3.5 rounded bg-surface-container border border-outline text-on-surface hover:border-primary font-label text-xs tracking-[0.06em] font-semibold uppercase transition-colors"
          >
            View Projects
          </Link>
        </div>
      </Reveal>
    </div>
  );
}

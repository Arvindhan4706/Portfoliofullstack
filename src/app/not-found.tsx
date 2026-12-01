import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-[75vh] flex items-center justify-center px-6 pt-24">
      <div className="max-w-md text-center space-y-5">
        <div className="font-mono text-xs uppercase tracking-widest text-emerald-400">
          404 // Route Not Found
        </div>
        <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">
          Page Not Found
        </h1>
        <p className="text-sm text-muted-foreground leading-relaxed">
          The requested page or case study could not be located. Return to the
          portfolio homepage or browse all verified projects.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full bg-emerald-500 text-[#06130e] px-5 py-2.5 text-xs font-semibold hover:bg-emerald-400 transition-colors"
          >
            <ArrowLeft size={14} />
            Back Home
          </Link>
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-2.5 text-xs font-medium hover:border-white/30 transition-colors"
          >
            View All Projects
          </Link>
        </div>
      </div>
    </div>
  );
}

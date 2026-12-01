import Link from "next/link";
import { siteConfig } from "@/data/site";
import { Mail, MessageCircle, ArrowUpRight, MapPin } from "lucide-react";

const GithubIcon = ({ size = 15 }: { size?: number }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const LinkedinIcon = ({ size = 15 }: { size?: number }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-[#08090c] py-16 no-print">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <span className="h-8 w-8 rounded-lg bg-surface-elevated border border-white/15 flex items-center justify-center font-mono text-xs font-semibold text-emerald-400">
                AS
              </span>
              <h3 className="font-display text-lg font-semibold tracking-tight">
                {siteConfig.name}
              </h3>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed max-w-md">
              {siteConfig.positioning.join(" · ")}.{" "}
              {siteConfig.education.degree} at{" "}
              {siteConfig.education.institution}.
            </p>
            <p className="inline-flex items-center gap-1.5 text-xs font-mono text-muted-foreground">
              <MapPin size={13} className="text-emerald-400" />
              {siteConfig.location}
            </p>
          </div>

          <div className="md:col-span-3 space-y-4">
            <h4 className="font-mono text-xs font-semibold tracking-widest uppercase text-foreground/80">
              Explore
            </h4>
            <nav className="flex flex-col gap-2.5 text-sm text-muted-foreground">
              <Link
                href="/#about"
                className="hover:text-foreground transition-colors w-fit"
              >
                About &amp; Philosophy
              </Link>
              <Link
                href="/projects"
                className="hover:text-foreground transition-colors w-fit"
              >
                All Projects
              </Link>
              <Link
                href="/research"
                className="hover:text-foreground transition-colors w-fit"
              >
                Research &amp; Innovation
              </Link>
              <Link
                href="/#skills"
                className="hover:text-foreground transition-colors w-fit"
              >
                Technical Skills
              </Link>
              <Link
                href="/#experience"
                className="hover:text-foreground transition-colors w-fit"
              >
                Experience &amp; Roles
              </Link>
              <Link
                href="/resume"
                className="hover:text-foreground transition-colors w-fit"
              >
                Resume (PDF View)
              </Link>
            </nav>
          </div>

          <div className="md:col-span-4 space-y-4">
            <h4 className="font-mono text-xs font-semibold tracking-widest uppercase text-foreground/80">
              Direct Channels
            </h4>
            <div className="flex flex-col gap-3 text-sm text-muted-foreground">
              <a
                href={`mailto:${siteConfig.email}`}
                className="flex items-center gap-2.5 hover:text-foreground transition-colors w-fit"
              >
                <Mail size={15} className="text-emerald-400" />
                <span>{siteConfig.email}</span>
              </a>
              <a
                href={siteConfig.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 hover:text-foreground transition-colors w-fit"
              >
                <GithubIcon />
                <span>github.com/Arvindhan4706</span>
                <ArrowUpRight size={13} />
              </a>
              <a
                href={siteConfig.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 hover:text-foreground transition-colors w-fit"
              >
                <LinkedinIcon />
                <span>linkedin.com/in/arvindhansm</span>
                <ArrowUpRight size={13} />
              </a>
              <a
                href={siteConfig.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 hover:text-foreground transition-colors w-fit"
              >
                <MessageCircle size={15} className="text-emerald-400" />
                <span>WhatsApp ({siteConfig.whatsapp})</span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-muted-foreground">
          <p>
            &copy; {currentYear} {siteConfig.name}. Built with Next.js,
            TypeScript &amp; Tailwind CSS.
          </p>
          <p className="font-mono text-[11px] text-muted-foreground/80">
            &ldquo;{siteConfig.philosophy}&rdquo;
          </p>
        </div>
      </div>
    </footer>
  );
};

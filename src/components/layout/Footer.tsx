import Link from "next/link";
import { siteConfig } from "@/data/site";
import { Reveal } from "@/components/motion/MotionPrimitives";

export const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-surface-container-low border-t border-outline-variant py-12 no-print">
      <Reveal className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-12 gap-8">
        <div className="md:col-span-5 flex flex-col gap-2">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-5 bg-primary rounded-sm" />
            <span className="font-headline text-[18px] leading-[24px] font-semibold text-on-surface uppercase">
              {siteConfig.name}
            </span>
          </div>
          <p className="font-body text-[13px] leading-[20px] text-on-surface-variant max-w-sm">
            AI &amp; ML Engineer &amp; Full-Stack Developer. Founder of NEXORA
            DIGITAL. Based in Chennai, Tamil Nadu, India.
          </p>
        </div>

        <div className="md:col-span-4 flex flex-col gap-1">
          <span className="font-label text-[10px] leading-[14px] tracking-[0.1em] font-medium text-tertiary uppercase mb-1">
            NAVIGATION
          </span>
          <div className="grid grid-cols-2 gap-1.5">
            <Link
              href="/"
              className="font-body text-[13px] leading-[20px] text-on-surface-variant hover:text-on-surface transition-colors"
            >
              Home
            </Link>
            <Link
              href="/about"
              className="font-body text-[13px] leading-[20px] text-on-surface-variant hover:text-on-surface transition-colors"
            >
              About
            </Link>
            <Link
              href="/services"
              className="font-body text-[13px] leading-[20px] text-on-surface-variant hover:text-on-surface transition-colors"
            >
              Services
            </Link>
            <Link
              href="/projects"
              className="font-body text-[13px] leading-[20px] text-on-surface-variant hover:text-on-surface transition-colors"
            >
              Projects
            </Link>
            <Link
              href="/tech-stack"
              className="font-body text-[13px] leading-[20px] text-on-surface-variant hover:text-on-surface transition-colors"
            >
              Tech Stack
            </Link>
            <Link
              href="/experience"
              className="font-body text-[13px] leading-[20px] text-on-surface-variant hover:text-on-surface transition-colors"
            >
              Experience
            </Link>
            <Link
              href="/nexora"
              className="font-body text-[13px] leading-[20px] text-on-surface-variant hover:text-on-surface transition-colors"
            >
              NEXORA DIGITAL
            </Link>
            <Link
              href="/contact"
              className="font-body text-[13px] leading-[20px] text-on-surface-variant hover:text-on-surface transition-colors"
            >
              Contact
            </Link>
            <Link
              href="/research"
              className="font-body text-[13px] leading-[20px] text-on-surface-variant hover:text-on-surface transition-colors"
            >
              Research
            </Link>
            <Link
              href="/resume"
              className="font-body text-[13px] leading-[20px] text-on-surface-variant hover:text-on-surface transition-colors"
            >
              Resume
            </Link>
          </div>
        </div>

        <div className="md:col-span-3 flex flex-col gap-1.5">
          <span className="font-label text-[10px] leading-[14px] tracking-[0.1em] font-medium text-on-primary-container uppercase mb-1">
            CONNECT
          </span>
          <a
            href={siteConfig.github}
            target="_blank"
            rel="noopener noreferrer"
            className="font-body text-[13px] leading-[20px] text-on-surface-variant hover:text-on-surface transition-colors"
          >
            GitHub: @Arvindhan4706
          </a>
          <a
            href={siteConfig.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="font-body text-[13px] leading-[20px] text-on-surface-variant hover:text-on-surface transition-colors"
          >
            LinkedIn: /in/arvindhansm
          </a>
          <a
            href={`mailto:${siteConfig.email}`}
            className="font-body text-[13px] leading-[20px] text-on-surface-variant hover:text-on-surface transition-colors"
          >
            {siteConfig.email}
          </a>
          <span className="font-body text-[13px] leading-[20px] text-on-surface-variant">
            Chennai, Tamil Nadu, India
          </span>
          <span className="font-label text-[10px] leading-[14px] tracking-[0.1em] text-on-surface-variant mt-2">
            © {year} ARVINDHAN SM
          </span>
        </div>
      </Reveal>
    </footer>
  );
};

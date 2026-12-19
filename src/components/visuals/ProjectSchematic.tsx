import Image from "next/image";
import {
  Activity,
  AudioWaveform,
  FileText,
  GitBranch,
  Lock,
  ShoppingBag,
} from "lucide-react";
import { Project, SchematicVariant } from "@/data/projects";

const fallbackScreenshotByVariant: Partial<Record<SchematicVariant, string>> = {
  cybershield: "/projects/cybershield.png",
  voyage: "/projects/voyage.png",
  mecelfab: "/projects/sterling-industrial.png",
  nrityalaya: "/projects/nritya-laya.png",
  atmosyn: "/projects/atmosyn.png",
  smartcare: "/projects/tamilnadu-smartcare.png",
  youthfest: "/projects/youthfest.png",
  citportal: "/projects/cit-portal.png",
  snapbooth: "/projects/snap-booth.png",
  resqverse: "/projects/resqverse.png",
  aegisos: "/projects/aegisos.png",
  yazh: "/projects/yazh.png",
  andzee: "/projects/andzee.png",
  ledgeros: "/projects/ledgeros.png",
};

interface ProjectSchematicProps {
  project: Project;
  priority?: boolean;
  compact?: boolean;
  heightClass?: string;
}

export const ProjectSchematic = ({
  project,
  priority = false,
  compact = false,
  heightClass,
}: ProjectSchematicProps) => {
  const imageSrc =
    project.image || fallbackScreenshotByVariant[project.schematic];

  const containerSizeClass = heightClass
    ? heightClass
    : compact
    ? "h-56"
    : "aspect-[16/10]";

  if (imageSrc) {
    return (
      <div
        className={`relative w-full overflow-hidden bg-surface-container-low ${containerSizeClass}`}
      >
        <Image
          src={imageSrc}
          alt={`${project.title} live application preview`}
          fill
          priority={priority}
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
        />
      </div>
    );
  }

  // Bespoke Dark-UI previews for local/offline & private codebases without hosted demos
  return (
    <div
      className={`relative w-full overflow-hidden bg-[#09090b] bg-grid-subtle border-b border-outline-variant p-5 flex flex-col justify-between transition-transform duration-700 ease-out group-hover:scale-[1.015] ${containerSizeClass}`}
    >
      {project.schematic === "codemind" && (
        <>
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <div className="relative w-7 h-7 rounded bg-surface-container border border-outline overflow-hidden shrink-0">
                <Image
                  src="/projects/codemind-icon.png"
                  alt="CodeMind workspace icon"
                  fill
                  sizes="28px"
                  className="object-contain p-0.5"
                />
              </div>
              <span className="font-label text-[11px] tracking-[0.08em] text-on-surface uppercase font-semibold">
                CODEMIND WORKSPACE // LOCAL-FIRST ENGINE
              </span>
            </div>
            <span className="font-label text-[10px] px-2 py-0.5 rounded bg-primary-container border border-primary/50 text-on-primary-container uppercase">
              8 MILESTONES
            </span>
          </div>

          <div className="grid grid-cols-3 gap-2.5 my-auto py-3">
            <div className="rounded bg-surface-container/90 border border-outline-variant p-3">
              <div className="font-label text-[10px] text-tertiary uppercase flex items-center gap-1">
                <GitBranch size={11} /> M2–M3 AST
              </div>
              <div className="font-headline text-xs font-semibold text-on-surface mt-1">
                Tree-sitter &amp; CodeGraph
              </div>
            </div>
            <div className="rounded bg-surface-container/90 border border-outline-variant p-3">
              <div className="font-label text-[10px] text-on-primary-container uppercase">
                M4–M5 RAG
              </div>
              <div className="font-headline text-xs font-semibold text-on-surface mt-1">
                Hybrid Search + Ollama
              </div>
            </div>
            <div className="rounded bg-surface-container/90 border border-outline-variant p-3">
              <div className="font-label text-[10px] text-tertiary uppercase">
                M6–M8 AUDIT
              </div>
              <div className="font-headline text-xs font-semibold text-on-surface mt-1">
                10 Rules &amp; Blast Radius
              </div>
            </div>
          </div>

          <div className="font-label text-[10px] text-on-surface-variant flex items-center justify-between border-t border-outline-variant/60 pt-2">
            <span>CITATION VALIDATOR: ACTIVE</span>
            <span>github.com/Arvindhan4706/CodeMind</span>
          </div>
        </>
      )}

      {project.schematic === "voiceguard" && (
        <>
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 font-label text-[11px] text-tertiary uppercase">
              <AudioWaveform size={14} /> VOICEGUARD AI // 16 KHZ DSP STREAM
            </span>
            <span className="font-label text-[10px] px-2 py-0.5 rounded border border-primary/50 bg-primary-container text-on-primary-container uppercase">
              SIH26104
            </span>
          </div>
          <div className="flex items-end gap-1.5 h-16 my-auto px-2">
            {[28, 52, 74, 44, 88, 62, 95, 48, 70, 84, 38, 66, 90, 56, 42, 76, 50, 34].map(
              (h, idx) => (
                <div
                  key={idx}
                  style={{ height: `${h}%` }}
                  className={`flex-1 rounded-t ${
                    idx % 3 === 0 ? "bg-primary/80" : "bg-tertiary/70"
                  }`}
                />
              )
            )}
          </div>
          <div className="font-label text-[10px] text-on-surface-variant flex items-center justify-between border-t border-outline-variant/60 pt-2">
            <span>PYTORCH AASIST GRAPH ATTENTION</span>
            <span>WEBSOCKET FRAME INSPECTOR</span>
          </div>
        </>
      )}

      {project.schematic === "astrohealth" && (
        <>
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 font-label text-[11px] text-cyan-400 uppercase">
              <Activity size={14} /> ASTROHEALTH // ORBITAL BIO-HUD
            </span>
            <span className="font-label text-[10px] px-2 py-0.5 rounded border border-cyan-500/40 bg-cyan-500/10 text-cyan-300 uppercase">
              SIMULATOR
            </span>
          </div>
          <div className="grid grid-cols-3 gap-2 my-auto">
            <div className="rounded bg-surface-container border border-cyan-500/30 p-2.5">
              <div className="font-label text-[9px] text-cyan-300 uppercase">BIOMARKERS</div>
              <div className="font-headline text-sm font-bold text-on-surface mt-0.5">15 Signals</div>
            </div>
            <div className="rounded bg-surface-container border border-cyan-500/30 p-2.5">
              <div className="font-label text-[9px] text-tertiary uppercase">EVA ADVISOR</div>
              <div className="font-headline text-sm font-bold text-on-surface mt-0.5">Go / No-Go</div>
            </div>
            <div className="rounded bg-surface-container border border-cyan-500/30 p-2.5">
              <div className="font-label text-[9px] text-primary uppercase">ML ANOMALY</div>
              <div className="font-headline text-sm font-bold text-on-surface mt-0.5">IsolationForest</div>
            </div>
          </div>
          <div className="font-label text-[10px] text-on-surface-variant flex items-center justify-between border-t border-outline-variant/60 pt-2">
            <span>SOFTWARE BIO-TELEMETRY SIMULATION</span>
            <span>FASTAPI + UVICORN</span>
          </div>
        </>
      )}

      {project.schematic === "vedaaura" && (
        <>
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 font-label text-[11px] text-tertiary uppercase">
              <ShoppingBag size={14} /> VEDA AURA // SKINCARE COMMERCE
            </span>
            <span className="font-label text-[10px] px-2 py-0.5 rounded border border-outline bg-surface-container text-on-surface-variant uppercase">
              REACT + ZUSTAND
            </span>
          </div>
          <div className="grid grid-cols-2 gap-3 my-auto">
            <div className="rounded bg-surface-container border border-outline-variant p-3">
              <div className="font-label text-[9px] text-tertiary uppercase">STOREFRONT</div>
              <div className="font-headline text-xs font-semibold text-on-surface mt-1">
                Product Variants &amp; Persistent Cart
              </div>
            </div>
            <div className="rounded bg-surface-container border border-outline-variant p-3">
              <div className="font-label text-[9px] text-on-primary-container uppercase">CHECKOUT</div>
              <div className="font-headline text-xs font-semibold text-on-surface mt-1">
                Razorpay + Twilio OTP + PDFKit
              </div>
            </div>
          </div>
          <div className="font-label text-[10px] text-on-surface-variant flex items-center justify-between border-t border-outline-variant/60 pt-2">
            <span>CLOUDINARY MEDIA + EXPRESS API</span>
            <span>SOURCE AVAILABLE</span>
          </div>
        </>
      )}

      {project.schematic === "orgi" && (
        <>
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 font-label text-[11px] text-tertiary uppercase">
              <Lock size={13} /> ORGI INSTRUMENTS // PRIVATE CLIENT PORTAL
            </span>
            <span className="font-label text-[10px] px-2 py-0.5 rounded border border-tertiary/40 bg-tertiary/10 text-tertiary uppercase">
              PRIVATE REPO
            </span>
          </div>
          <div className="grid grid-cols-3 gap-2 my-auto">
            <div className="rounded bg-surface-container border border-outline-variant p-2.5">
              <div className="font-label text-[9px] text-on-surface-variant uppercase">CATALOGUE</div>
              <div className="font-headline text-xs font-semibold text-on-surface mt-0.5">Sensors &amp; Specs</div>
            </div>
            <div className="rounded bg-surface-container border border-outline-variant p-2.5">
              <div className="font-label text-[9px] text-tertiary uppercase">ROLES</div>
              <div className="font-headline text-xs font-semibold text-on-surface mt-0.5">QM / CEO / MD</div>
            </div>
            <div className="rounded bg-surface-container border border-outline-variant p-2.5">
              <div className="font-label text-[9px] text-primary uppercase">STORAGE</div>
              <div className="font-headline text-xs font-semibold text-on-surface mt-0.5">GitHub Workflows</div>
            </div>
          </div>
          <div className="font-label text-[10px] text-on-surface-variant border-t border-outline-variant/60 pt-2">
            CONFIDENTIAL CLIENT DETAILS OMITTED
          </div>
        </>
      )}

      {project.schematic === "margin" && (
        <>
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 font-label text-[11px] text-on-primary-container uppercase">
              <FileText size={13} /> MARGIN // RESUME &amp; ATS ANALYZER
            </span>
            <span className="font-label text-[10px] px-2 py-0.5 rounded border border-outline bg-surface-container text-on-surface-variant uppercase">
              SOURCE AVAILABLE
            </span>
          </div>
          <div className="rounded bg-surface-container border border-outline-variant p-3 my-auto">
            <div className="font-headline text-xs font-semibold text-on-surface">
              Deterministic ATS Parsing, Keyword Matching &amp; Score Diagnostics
            </div>
          </div>
          <div className="font-label text-[10px] text-on-surface-variant border-t border-outline-variant/60 pt-2">
            github.com/Arvindhan4706/Resume
          </div>
        </>
      )}
    </div>
  );
};

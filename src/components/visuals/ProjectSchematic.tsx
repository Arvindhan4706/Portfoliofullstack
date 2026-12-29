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
  cybershield: "/assets/projects/cybershield.png",
  voyage: "/assets/projects/voyage.png",
  mecelfab: "/assets/projects/sterling-industrial.png",
  nrityalaya: "/assets/projects/nritya-laya.png",
  atmosyn: "/assets/projects/atmosyn.png",
  smartcare: "/assets/projects/tamilnadu-smartcare.png",
  youthfest: "/assets/projects/youthfest.png",
  citportal: "/assets/projects/cit-portal.png",
  snapbooth: "/assets/projects/snap-booth.png",
  resqverse: "/assets/projects/resqverse.png",
  aegisos: "/assets/projects/aegisos.png",
  yazh: "/assets/projects/yazh.png",
  andzee: "/assets/projects/andzee.png",
  ledgeros: "/assets/projects/ledgeros.png",
};

interface ProjectSchematicProps {
  project: Project;
  priority?: boolean;
  eager?: boolean;
  compact?: boolean;
  heightClass?: string;
}

export const ProjectSchematic = ({
  project,
  priority = false,
  eager = false,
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
        className={`relative w-full overflow-hidden bg-[#111111] ${containerSizeClass}`}
      >
        <Image
          src={imageSrc}
          alt={`${project.title} live application preview`}
          fill
          priority={priority}
          loading={priority ? undefined : eager ? "eager" : undefined}
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
        />
      </div>
    );
  }

  return (
    <div
      className={`relative w-full overflow-hidden bg-[#0b0b0b] bg-grid-subtle p-5 flex flex-col justify-between transition-transform duration-700 ease-out group-hover:scale-[1.015] ${containerSizeClass}`}
    >
      {project.schematic === "codemind" && (
        <>
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <div className="relative w-7 h-7 rounded bg-[#141414] border border-white/[0.12] overflow-hidden shrink-0">
                <Image
                  src="/assets/projects/codemind-icon.png"
                  alt="CodeMind workspace icon"
                  fill
                  sizes="28px"
                  className="object-contain p-0.5"
                />
              </div>
              <span className="text-[11px] tracking-[0.08em] text-[#f4f4f2] uppercase font-medium">
                CodeMind Workspace
              </span>
            </div>
            <span className="text-[10px] px-2.5 py-0.5 rounded-full bg-white/[0.06] border border-white/[0.14] text-[#f4f4f2]/80 uppercase tracking-[0.08em]">
              8 Milestones
            </span>
          </div>

          <div className="grid grid-cols-3 gap-2 my-auto py-2">
            <div className="rounded-[12px] bg-black/80 border border-white/[0.09] p-3">
              <div className="text-[9px] text-[#fb2629] uppercase flex items-center gap-1 tracking-[0.08em]">
                <GitBranch size={11} /> M2–M3 AST
              </div>
              <div className="text-[12px] font-light text-[#f4f4f2] mt-1">
                Tree-sitter Graph
              </div>
            </div>
            <div className="rounded-[12px] bg-black/80 border border-white/[0.09] p-3">
              <div className="text-[9px] text-[#f4f4f2]/55 uppercase tracking-[0.08em]">
                M4–M5 RAG
              </div>
              <div className="text-[12px] font-light text-[#f4f4f2] mt-1">
                Hybrid + Ollama
              </div>
            </div>
            <div className="rounded-[12px] bg-black/80 border border-white/[0.09] p-3">
              <div className="text-[9px] text-[#f4f4f2]/55 uppercase tracking-[0.08em]">
                M6–M8 Audit
              </div>
              <div className="text-[12px] font-light text-[#f4f4f2] mt-1">
                Blast Radius
              </div>
            </div>
          </div>

          <div className="text-[10px] text-[#f4f4f2]/45 flex items-center justify-between border-t border-white/[0.08] pt-2 font-mono">
            <span>CITATION VALIDATOR: ACTIVE</span>
            <span>Local-First</span>
          </div>
        </>
      )}

      {project.schematic === "voiceguard" && (
        <>
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 text-[11px] text-[#f4f4f2] uppercase tracking-[0.08em]">
              <AudioWaveform size={14} className="text-[#fb2629]" /> VoiceGuard AI
            </span>
            <span className="text-[10px] px-2.5 py-0.5 rounded-full border border-[#fb2629]/40 bg-[#fb2629]/10 text-[#fb2629] uppercase tracking-[0.08em]">
              SIH26104
            </span>
          </div>
          <div className="flex items-end gap-1.5 h-16 my-auto px-1">
            {[28, 52, 74, 44, 88, 62, 95, 48, 70, 84, 38, 66, 90, 56, 42, 76, 50, 34].map(
              (h, idx) => (
                <div
                  key={idx}
                  style={{ height: `${h}%` }}
                  className={`flex-1 rounded-t ${
                    idx % 3 === 0 ? "bg-[#fb2629]/85" : "bg-[#f4f4f2]/65"
                  }`}
                />
              )
            )}
          </div>
          <div className="text-[10px] text-[#f4f4f2]/45 flex items-center justify-between border-t border-white/[0.08] pt-2 font-mono">
            <span>PYTORCH AASIST</span>
            <span>16 kHz DSP Stream</span>
          </div>
        </>
      )}

      {project.schematic === "astrohealth" && (
        <>
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 text-[11px] text-[#f4f4f2] uppercase tracking-[0.08em]">
              <Activity size={14} className="text-[#fb2629]" /> AstroHealth
            </span>
            <span className="text-[10px] px-2.5 py-0.5 rounded-full border border-white/[0.16] bg-white/[0.05] text-[#f4f4f2]/80 uppercase tracking-[0.08em]">
              Simulator
            </span>
          </div>
          <div className="grid grid-cols-3 gap-2 my-auto">
            <div className="rounded-[12px] bg-black/80 border border-white/[0.09] p-2.5">
              <div className="text-[9px] text-[#f4f4f2]/50 uppercase">Biomarkers</div>
              <div className="text-[13px] font-light text-[#f4f4f2] mt-0.5">15 Signals</div>
            </div>
            <div className="rounded-[12px] bg-black/80 border border-white/[0.09] p-2.5">
              <div className="text-[9px] text-[#fb2629] uppercase">EVA Advisor</div>
              <div className="text-[13px] font-light text-[#f4f4f2] mt-0.5">Go / No-Go</div>
            </div>
            <div className="rounded-[12px] bg-black/80 border border-white/[0.09] p-2.5">
              <div className="text-[9px] text-[#f4f4f2]/50 uppercase">ML Anomaly</div>
              <div className="text-[13px] font-light text-[#f4f4f2] mt-0.5">IsolationForest</div>
            </div>
          </div>
          <div className="text-[10px] text-[#f4f4f2]/45 flex items-center justify-between border-t border-white/[0.08] pt-2 font-mono">
            <span>ORBITAL BIO-TELEMETRY</span>
            <span>FastAPI + Uvicorn</span>
          </div>
        </>
      )}

      {project.schematic === "vedaaura" && (
        <>
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 text-[11px] text-[#f4f4f2] uppercase tracking-[0.08em]">
              <ShoppingBag size={14} className="text-[#fb2629]" /> Veda Aura
            </span>
            <span className="text-[10px] px-2.5 py-0.5 rounded-full border border-white/[0.14] bg-white/[0.05] text-[#f4f4f2]/75 uppercase">
              E-commerce
            </span>
          </div>
          <div className="grid grid-cols-2 gap-2.5 my-auto">
            <div className="rounded-[12px] bg-black/80 border border-white/[0.09] p-3">
              <div className="text-[9px] text-[#f4f4f2]/50 uppercase">Storefront</div>
              <div className="text-[12px] font-light text-[#f4f4f2] mt-1">
                React + Zustand Cart
              </div>
            </div>
            <div className="rounded-[12px] bg-black/80 border border-white/[0.09] p-3">
              <div className="text-[9px] text-[#fb2629] uppercase">Checkout</div>
              <div className="text-[12px] font-light text-[#f4f4f2] mt-1">
                Razorpay + Twilio OTP
              </div>
            </div>
          </div>
          <div className="text-[10px] text-[#f4f4f2]/45 flex items-center justify-between border-t border-white/[0.08] pt-2 font-mono">
            <span>CLOUDINARY + EXPRESS</span>
            <span>Source Available</span>
          </div>
        </>
      )}

      {project.schematic === "orgi" && (
        <>
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 text-[11px] text-[#f4f4f2] uppercase tracking-[0.08em]">
              <Lock size={13} className="text-[#f75817]" /> ORGI Instruments
            </span>
            <span className="text-[10px] px-2.5 py-0.5 rounded-full border border-[#f75817]/40 bg-[#f75817]/10 text-[#f75817] uppercase">
              Private Repo
            </span>
          </div>
          <div className="grid grid-cols-3 gap-2 my-auto">
            <div className="rounded-[12px] bg-black/80 border border-white/[0.09] p-2.5">
              <div className="text-[9px] text-[#f4f4f2]/50 uppercase">Catalogue</div>
              <div className="text-[12px] font-light text-[#f4f4f2] mt-0.5">Sensors</div>
            </div>
            <div className="rounded-[12px] bg-black/80 border border-white/[0.09] p-2.5">
              <div className="text-[9px] text-[#f75817] uppercase">Roles</div>
              <div className="text-[12px] font-light text-[#f4f4f2] mt-0.5">QM / CEO / MD</div>
            </div>
            <div className="rounded-[12px] bg-black/80 border border-white/[0.09] p-2.5">
              <div className="text-[9px] text-[#f4f4f2]/50 uppercase">Storage</div>
              <div className="text-[12px] font-light text-[#f4f4f2] mt-0.5">GitHub Flow</div>
            </div>
          </div>
          <div className="text-[10px] text-[#f4f4f2]/45 border-t border-white/[0.08] pt-2 font-mono">
            CONFIDENTIAL CLIENT DETAILS OMITTED
          </div>
        </>
      )}

      {project.schematic === "margin" && (
        <>
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 text-[11px] text-[#f4f4f2] uppercase tracking-[0.08em]">
              <FileText size={13} className="text-[#fb2629]" /> Margin
            </span>
            <span className="text-[10px] px-2.5 py-0.5 rounded-full border border-white/[0.14] bg-white/[0.05] text-[#f4f4f2]/75 uppercase">
              ATS Analyzer
            </span>
          </div>
          <div className="rounded-[12px] bg-black/80 border border-white/[0.09] p-3.5 my-auto">
            <div className="text-[13px] font-light text-[#f4f4f2]">
              Deterministic ATS Parsing, Keyword Matching &amp; Score Diagnostics
            </div>
          </div>
          <div className="text-[10px] text-[#f4f4f2]/45 border-t border-white/[0.08] pt-2 font-mono">
            github.com/Arvindhan4706/Resume
          </div>
        </>
      )}
    </div>
  );
};

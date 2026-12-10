import {
  Activity,
  FileScan,
  Globe,
  Layers,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

interface ProductPreviewMockupProps {
  type: "scanner" | "ai" | "web" | "software";
}

export function ProductPreviewMockup({ type }: ProductPreviewMockupProps) {
  if (type === "scanner") {
    return (
      <div className="relative flex h-56 w-full items-center justify-center overflow-hidden rounded-xl border border-border bg-gradient-to-br from-[#080D1A] via-[#0E1629] to-[#13203D] p-5 text-white">
        <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-[#00D4FF]/15 blur-2xl" />
        <div className="relative w-44 rounded-2xl border border-white/15 bg-[#080D1A]/90 p-3.5 shadow-2xl">
          <div className="flex items-center justify-between text-[10px] text-slate-400">
            <span className="font-mono uppercase tracking-wider text-[#00D4FF]">
              Scan Ready
            </span>
            <FileScan className="h-3.5 w-3.5 text-[#00D4FF]" />
          </div>
          <div className="mt-3 flex h-24 flex-col justify-between rounded-lg border border-dashed border-[#4263EB]/60 bg-[#4263EB]/10 p-2.5">
            <div className="h-1.5 w-20 rounded bg-white/30" />
            <div className="space-y-1.5">
              <div className="h-1.5 w-full rounded bg-white/20" />
              <div className="h-1.5 w-4/5 rounded bg-white/20" />
              <div className="h-1.5 w-2/3 rounded bg-white/15" />
            </div>
          </div>
          <div className="mt-3 flex items-center justify-between">
            <span className="h-2 w-12 rounded-full bg-[#4263EB]" />
            <span className="text-[10px] text-slate-300">PDF / Organized</span>
          </div>
        </div>
      </div>
    );
  }

  if (type === "ai") {
    return (
      <div className="relative flex h-56 w-full flex-col justify-between overflow-hidden rounded-xl border border-border bg-gradient-to-br from-[#080D1A] via-[#0D152B] to-[#081C2E] p-5 text-white">
        <div className="absolute -left-10 -bottom-10 h-36 w-36 rounded-full bg-[#4263EB]/25 blur-2xl" />
        <div className="relative flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-[#00D4FF]" />
            <span className="font-mono text-xs text-slate-200">
              GlobalPulse AI Engine
            </span>
          </div>
          <span className="rounded-full border border-[#00D4FF]/30 bg-[#00D4FF]/10 px-2 py-0.5 text-[10px] font-medium text-[#00D4FF]">
            Market Intelligence
          </span>
        </div>

        {/* Stylized analytical signal bars */}
        <div className="relative my-3 flex h-24 items-end gap-2 rounded-lg border border-white/10 bg-white/[0.03] p-3">
          {[38, 56, 44, 72, 65, 88, 76, 94, 82].map((height, idx) => (
            <div
              key={idx}
              style={{ height: `${height}%` }}
              className="flex-1 rounded-t bg-gradient-to-t from-[#4263EB] to-[#00D4FF] opacity-85"
            />
          ))}
        </div>

        <div className="relative flex items-center justify-between text-[11px] text-slate-300">
          <span className="inline-flex items-center gap-1.5">
            <Activity className="h-3.5 w-3.5 text-[#00D4FF]" />
            Structured Signal Analysis
          </span>
          <span className="font-mono text-slate-400">FinTech</span>
        </div>
      </div>
    );
  }

  if (type === "web") {
    return (
      <div className="relative flex h-56 w-full flex-col justify-between overflow-hidden rounded-xl border border-border bg-gradient-to-br from-[#080D1A] via-[#101A33] to-[#0A1326] p-5 text-white">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
          <span className="ml-2 rounded bg-white/10 px-2 py-0.5 font-mono text-[10px] text-slate-300">
            globalpulsetechnology.com
          </span>
        </div>
        <div className="my-3 space-y-2 rounded-lg border border-white/10 bg-white/[0.04] p-4">
          <div className="flex items-center gap-2">
            <Globe className="h-4 w-4 text-[#00D4FF]" />
            <div className="h-2.5 w-36 rounded bg-white/80" />
          </div>
          <div className="h-2 w-4/5 rounded bg-white/25" />
          <div className="h-2 w-3/5 rounded bg-white/20" />
          <div className="pt-2 flex gap-2">
            <div className="h-6 w-20 rounded-full bg-[#4263EB]" />
            <div className="h-6 w-20 rounded-full border border-white/20" />
          </div>
        </div>
        <div className="flex items-center justify-between text-[11px] text-slate-400">
          <span>Next.js · TypeScript · Tailwind</span>
          <span className="text-[#00D4FF]">Responsive &amp; SEO</span>
        </div>
      </div>
    );
  }

  return (
    <div className="relative flex h-56 w-full flex-col justify-between overflow-hidden rounded-xl border border-border bg-gradient-to-br from-[#080D1A] via-[#0F172A] to-[#16213E] p-5 text-white">
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-200">
          <Layers className="h-4 w-4 text-[#4263EB]" />
          Modular System Core
        </span>
        <ShieldCheck className="h-4 w-4 text-[#00D4FF]" />
      </div>
      <div className="grid grid-cols-3 gap-2.5 my-3">
        {["API Layer", "Auth & RBAC", "Data Store"].map((layer) => (
          <div
            key={layer}
            className="rounded-lg border border-white/10 bg-white/[0.04] p-3 text-center"
          >
            <div className="mx-auto mb-2 h-2 w-8 rounded-full bg-gradient-to-r from-[#4263EB] to-[#00D4FF]" />
            <span className="text-[10px] font-medium text-slate-200">
              {layer}
            </span>
          </div>
        ))}
      </div>
      <div className="flex items-center justify-between text-[11px] text-slate-400">
        <span>Scalable SaaS &amp; Desktop Systems</span>
        <span className="text-[#00D4FF]">Type-Safe</span>
      </div>
    </div>
  );
}

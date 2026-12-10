import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { FadeIn } from "@/components/MotionPrimitives";
import { PortfolioGrid } from "@/components/PortfolioGrid";

export const metadata: Metadata = {
  title: "Portfolio",
  description:
    "Explore GlobalPulse Technology's work across mobile applications, websites, AI projects, and software platforms.",
};

export default function PortfolioPage() {
  return (
    <div className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <div className="max-w-3xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#4263EB] dark:text-[#00D4FF]">
              Portfolio
            </p>
            <h1 className="mt-4 text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
              Selected Products &amp; Engineering Architecture
            </h1>
            <p className="mt-6 text-base leading-relaxed text-muted sm:text-lg">
              A focused look at our in-house products and core engineering
              capabilities across mobile applications, modern web platforms, AI
              systems, and custom software.
            </p>
          </div>
        </FadeIn>

        <div className="mt-12">
          <PortfolioGrid />
        </div>

        <FadeIn delay={0.1}>
          <div className="mt-16 flex flex-col items-start justify-between gap-6 rounded-3xl border border-border bg-surface/60 p-8 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-xl font-semibold text-foreground">
                Want to build a custom solution with GlobalPulse Technology?
              </h2>
              <p className="mt-1.5 text-sm text-muted">
                Share your requirements and we&apos;ll outline a clear technical
                path forward.
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#4263EB] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#3653d3]"
            >
              Start a Project
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </FadeIn>
      </div>
    </div>
  );
}

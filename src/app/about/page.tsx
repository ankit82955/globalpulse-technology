import {
  Compass,
  Eye,
  HeartHandshake,
  Lightbulb,
  ShieldCheck,
  Sparkles,
  Target,
  Workflow,
} from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "GlobalPulse Technology is an independent technology brand focused on creating useful, reliable, and innovative digital products.",
};

const pillars = [
  {
    title: "Our Vision",
    icon: Eye,
    content:
      "To build technology that simplifies complexity, empowers individuals and businesses, and stands as a trusted benchmark for thoughtful software engineering.",
  },
  {
    title: "Our Mission",
    icon: Target,
    content:
      "To design and engineer reliable web platforms, mobile applications, custom software, and AI-powered financial tools that deliver measurable everyday utility.",
  },
  {
    title: "Our Philosophy",
    icon: Lightbulb,
    content:
      "Great technology feels effortless. We believe in clarity over clutter, substance over hype, and software that respects the user's time, privacy, and goals.",
  },
  {
    title: "Our Approach",
    icon: Workflow,
    content:
      "Every product begins with disciplined architecture: understanding real-world workflows, choosing resilient technologies, validating edge cases, and iterating with precision.",
  },
];

const values = [
  {
    title: "Craftsmanship",
    icon: Sparkles,
    desc: "Attention to typography, responsiveness, clean code structure, and enduring software quality.",
  },
  {
    title: "Reliability & Trust",
    icon: ShieldCheck,
    desc: "Predictable performance, secure input handling, and transparent communication in every engagement.",
  },
  {
    title: "Purposeful Innovation",
    icon: Compass,
    desc: "Adopting AI and modern frameworks where they genuinely solve problems—never as superficial decoration.",
  },
  {
    title: "User-Centered Clarity",
    icon: HeartHandshake,
    desc: "Designing intuitive interfaces that serve individuals, startups, and international teams alike.",
  },
];

export default function AboutPage() {
  return (
    <div className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <FadeIn>
          <div className="max-w-3xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#4263EB] dark:text-[#00D4FF]">
              About GlobalPulse Technology
            </p>
            <h1 className="mt-4 text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
              Technology With Purpose. Innovation Without Limits.
            </h1>
            <p className="mt-6 text-base leading-relaxed text-muted sm:text-lg">
              GlobalPulse Technology is an independent technology brand focused
              on creating useful, reliable, and innovative digital products.
              From everyday productivity apps to intelligent financial software
              and custom web platforms, we build solutions designed for clarity,
              performance, and long-term dependability.
            </p>
          </div>
        </FadeIn>

        {/* Vision, Mission, Philosophy, Approach */}
        <StaggerContainer className="mt-16 grid gap-6 md:grid-cols-2">
          {pillars.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <StaggerItem key={pillar.title}>
                <div className="h-full rounded-3xl border border-border bg-surface/60 p-8 transition-colors hover:border-[#4263EB]/40">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-border bg-background text-[#4263EB] dark:text-[#00D4FF]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h2 className="mt-6 text-xl font-semibold text-foreground">
                    {pillar.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
                    {pillar.content}
                  </p>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerContainer>

        {/* Company Values */}
        <section className="mt-20 border-t border-border pt-16">
          <FadeIn>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#4263EB] dark:text-[#00D4FF]">
              Core Principles
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              Company Values
            </h2>
          </FadeIn>

          <StaggerContainer className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((val) => {
              const Icon = val.icon;
              return (
                <StaggerItem key={val.title}>
                  <div className="h-full rounded-2xl border border-border bg-surface-elevated p-6">
                    <Icon className="h-5 w-5 text-[#4263EB] dark:text-[#00D4FF]" />
                    <h3 className="mt-4 text-base font-semibold text-foreground">
                      {val.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {val.desc}
                    </p>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </section>

        {/* CTA */}
        <FadeIn delay={0.1}>
          <div className="mt-20 flex flex-col items-start justify-between gap-6 rounded-3xl border border-border bg-surface/70 p-8 sm:flex-row sm:items-center sm:p-10">
            <div>
              <h2 className="text-2xl font-semibold text-foreground">
                Have a project or product idea in mind?
              </h2>
              <p className="mt-2 text-sm text-muted">
                Explore our services or reach out directly to start a
                conversation.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/services"
                className="rounded-full border border-border bg-background px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-[#4263EB]/50"
              >
                Our Services
              </Link>
              <Link
                href="/contact"
                className="rounded-full bg-[#4263EB] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#3653d3]"
              >
                Let&apos;s Talk
              </Link>
            </div>
          </div>
        </FadeIn>
      </div>
    </div>
  );
}

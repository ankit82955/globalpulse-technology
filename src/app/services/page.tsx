import {
  ArrowRight,
  CheckCircle2,
  Cpu,
  Globe,
  LineChart,
  Smartphone,
} from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/MotionPrimitives";
import { servicesData } from "@/config/site";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Web Development, Mobile App Development, Custom Software Development, and Financial Technology solutions by GlobalPulse Technology.",
};

const iconMap = {
  Globe,
  Smartphone,
  Cpu,
  LineChart,
};

export default function ServicesPage() {
  return (
    <div className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <div className="max-w-3xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#4263EB] dark:text-[#00D4FF]">
              Our Services
            </p>
            <h1 className="mt-4 text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
              Engineering Digital Solutions Built to Scale
            </h1>
            <p className="mt-6 text-base leading-relaxed text-muted sm:text-lg">
              We partner with individuals, startups, small businesses, and
              international clients to deliver software across web, mobile,
              enterprise systems, and financial technology.
            </p>
          </div>
        </FadeIn>

        <div className="mt-16 space-y-10">
          {servicesData.map((service, index) => {
            const Icon = iconMap[service.iconName];
            return (
              <FadeIn key={service.id} delay={index * 0.05}>
                <section
                  id={service.id}
                  className="scroll-mt-24 rounded-3xl border border-border bg-surface/50 p-7 sm:p-10 transition-colors hover:border-[#4263EB]/40"
                >
                  <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
                    <div className="lg:col-span-5">
                      <div className="flex items-center gap-3">
                        <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-border bg-background text-[#4263EB] dark:text-[#00D4FF]">
                          <Icon className="h-5 w-5" />
                        </div>
                        <span className="font-mono text-xs text-muted">
                          0{index + 1}
                        </span>
                      </div>
                      <h2 className="mt-5 text-2xl font-semibold text-foreground sm:text-3xl">
                        {service.title}
                      </h2>
                      <p className="mt-1 text-sm font-medium text-[#4263EB] dark:text-[#00D4FF]">
                        {service.subtitle}
                      </p>
                      <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
                        {service.description}
                      </p>
                    </div>

                    <div className="grid gap-6 sm:grid-cols-2 lg:col-span-7">
                      <div className="rounded-2xl border border-border bg-background/70 p-6">
                        <h3 className="text-xs font-semibold uppercase tracking-wider text-foreground">
                          What We Build
                        </h3>
                        <ul className="mt-4 space-y-3">
                          {service.capabilities.map((cap) => (
                            <li
                              key={cap}
                              className="flex items-start gap-2.5 text-sm text-foreground"
                            >
                              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#4263EB] dark:text-[#00D4FF]" />
                              <span>{cap}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="rounded-2xl border border-border bg-background/70 p-6">
                        <h3 className="text-xs font-semibold uppercase tracking-wider text-foreground">
                          Engineering Standards
                        </h3>
                        <ul className="mt-4 space-y-3">
                          {service.deliverables.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2.5 text-sm text-muted"
                            >
                              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#00D4FF]" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </section>
              </FadeIn>
            );
          })}
        </div>

        {/* Process */}
        <section className="mt-20 border-t border-border pt-16">
          <FadeIn>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#4263EB] dark:text-[#00D4FF]">
              How We Work
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-foreground">
              From Concept to Production
            </h2>
          </FadeIn>

          <StaggerContainer className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                step: "01",
                title: "Discovery & Scope",
                desc: "Clarifying business goals, user workflows, and technical requirements.",
              },
              {
                step: "02",
                title: "Architecture & UI",
                desc: "Designing clean interfaces, data models, and secure API contracts.",
              },
              {
                step: "03",
                title: "Build & Validate",
                desc: "Iterative engineering with type safety, responsive testing, and security checks.",
              },
              {
                step: "04",
                title: "Launch & Support",
                desc: "Production deployment, performance tuning, and ongoing evolution.",
              },
            ].map((phase) => (
              <StaggerItem key={phase.step}>
                <div className="h-full rounded-2xl border border-border bg-surface-elevated p-6">
                  <span className="font-mono text-xs font-semibold text-[#4263EB] dark:text-[#00D4FF]">
                    Step {phase.step}
                  </span>
                  <h3 className="mt-3 text-base font-semibold text-foreground">
                    {phase.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {phase.desc}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>

          <FadeIn delay={0.1}>
            <div className="mt-12 text-center">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-[#4263EB] px-7 py-3.5 text-sm font-medium text-white transition-all hover:bg-[#3653d3]"
              >
                Discuss Your Project
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </FadeIn>
        </section>
      </div>
    </div>
  );
}

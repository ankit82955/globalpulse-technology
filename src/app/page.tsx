import {
  ArrowRight,
  ArrowUpRight,
  Cpu,
  Globe,
  Layers,
  LineChart,
  ShieldCheck,
  Smartphone,
  Sparkles,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { DigitalNetworkBackground } from "@/components/DigitalNetworkBackground";
import {
  FadeIn,
  StaggerContainer,
  StaggerItem,
} from "@/components/MotionPrimitives";
import { ProductPreviewMockup } from "@/components/ProductPreviewMockup";
import { productsData, servicesData, siteConfig } from "@/config/site";

const serviceIcons = {
  Globe,
  Smartphone,
  Cpu,
  LineChart,
};

export default function HomePage() {
  return (
    <div className="flex flex-col">
      {/* HERO SECTION */}
      <section className="relative overflow-hidden border-b border-border py-20 sm:py-28 lg:py-36">
        <DigitalNetworkBackground />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-4xl text-center">
            <FadeIn delay={0.05}>
              <div className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/80 px-4 py-1.5 text-xs font-medium text-muted backdrop-blur-md">
                <span className="h-2 w-2 rounded-full bg-[#00D4FF] shadow-[0_0_8px_#00D4FF]" />
                <span>{siteConfig.tagline}</span>
              </div>
            </FadeIn>

            <FadeIn delay={0.12}>
              <h1 className="mt-8 text-4xl font-semibold tracking-tight text-foreground sm:text-6xl lg:text-[4.25rem] lg:leading-[1.08]">
                Building Technology That{" "}
                <span className="bg-gradient-to-r from-[#4263EB] via-[#2589F5] to-[#00D4FF] bg-clip-text text-transparent">
                  Moves the World Forward.
                </span>
              </h1>
            </FadeIn>

            <FadeIn delay={0.2}>
              <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
                From intelligent software and AI-powered applications to modern
                digital experiences, GlobalPulse Technology transforms ideas
                into powerful products.
              </p>
            </FadeIn>

            <FadeIn delay={0.28}>
              <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
                <Link
                  href="/portfolio"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#4263EB] px-7 py-3.5 text-sm font-medium text-white shadow-lg shadow-[#4263EB]/25 transition-all hover:bg-[#3653d3] hover:shadow-[#4263EB]/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D4FF] sm:w-auto"
                >
                  Explore Our Work
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-border bg-surface/80 px-7 py-3.5 text-sm font-medium text-foreground backdrop-blur-md transition-colors hover:border-[#4263EB]/50 hover:bg-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4263EB] sm:w-auto"
                >
                  Let&apos;s Talk
                  <ArrowUpRight className="h-4 w-4 text-muted" />
                </Link>
              </div>
            </FadeIn>
          </div>

          {/* Subtle Floating Brand & Capability Strip */}
          <FadeIn delay={0.36}>
            <div className="mx-auto mt-16 grid max-w-4xl grid-cols-2 gap-3 sm:grid-cols-4">
              {[
                { label: "Web Platforms", icon: Globe },
                { label: "Mobile Apps", icon: Smartphone },
                { label: "Custom Software", icon: Layers },
                { label: "FinTech & AI", icon: Sparkles },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    className="flex items-center justify-center gap-2.5 rounded-2xl border border-border bg-surface/70 px-4 py-3 text-xs font-medium text-foreground backdrop-blur-md transition-colors hover:border-[#4263EB]/40"
                  >
                    <Icon className="h-4 w-4 text-[#4263EB] dark:text-[#00D4FF]" />
                    <span>{item.label}</span>
                  </div>
                );
              })}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* COMPANY INTRODUCTION */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <FadeIn>
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#4263EB] dark:text-[#00D4FF]">
                  Who We Are
                </p>
                <h2 className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                  Technology With Purpose. Innovation Without Limits.
                </h2>
                <p className="mt-5 text-base leading-relaxed text-muted sm:text-lg">
                  GlobalPulse Technology is an independent software development
                  and technology solutions company focused on creating useful,
                  reliable, and innovative digital products for individuals,
                  startups, small businesses, and international clients.
                </p>
                <div className="mt-8 grid gap-4 sm:grid-cols-3">
                  {[
                    {
                      title: "Precision Engineering",
                      desc: "Clean, modular architectures built for longevity and speed.",
                    },
                    {
                      title: "Security First",
                      desc: "Strict validation, safe data handling, and resilient APIs.",
                    },
                    {
                      title: "Global Mindset",
                      desc: "Accessible, modern experiences crafted for users everywhere.",
                    },
                  ].map((pillar) => (
                    <div
                      key={pillar.title}
                      className="rounded-2xl border border-border bg-surface/60 p-4"
                    >
                      <h3 className="text-sm font-semibold text-foreground">
                        {pillar.title}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-muted">
                        {pillar.desc}
                      </p>
                    </div>
                  ))}
                </div>
                <div className="mt-8">
                  <Link
                    href="/about"
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-[#4263EB] transition-colors hover:text-[#3653d3] dark:text-[#00D4FF]"
                  >
                    Learn more about our vision and values
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </FadeIn>
            </div>

            <div className="lg:col-span-5">
              <FadeIn delay={0.15}>
                <div className="relative overflow-hidden rounded-3xl border border-border bg-surface-elevated p-2.5 shadow-xl">
                  <div className="relative aspect-[3/2] w-full overflow-hidden rounded-2xl bg-[#080D1A]">
                    <Image
                      src="/images/globalpulse-brand.jpg"
                      alt="GlobalPulse Technology — Smarter Technology. A Stronger Tomorrow."
                      fill
                      sizes="(max-width: 1024px) 100vw, 42vw"
                      className="object-cover"
                      priority
                    />
                  </div>
                </div>
              </FadeIn>
            </div>
          </div>
        </div>
      </section>

      {/* CORE SERVICES OVERVIEW */}
      <section className="border-y border-border bg-surface/40 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#4263EB] dark:text-[#00D4FF]">
                  Capabilities
                </p>
                <h2 className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                  Software &amp; Digital Solutions
                </h2>
              </div>
              <Link
                href="/services"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground transition-colors hover:text-[#4263EB] dark:hover:text-[#00D4FF]"
              >
                View all services
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </FadeIn>

          <StaggerContainer className="mt-12 grid gap-6 md:grid-cols-2">
            {servicesData.map((service) => {
              const Icon = serviceIcons[service.iconName];
              return (
                <StaggerItem key={service.id}>
                  <Link
                    href={`/services#${service.id}`}
                    className="group flex h-full flex-col justify-between rounded-3xl border border-border bg-surface-elevated p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#4263EB]/50 hover:shadow-xl hover:shadow-[#4263EB]/5"
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-border bg-surface text-[#4263EB] transition-colors group-hover:border-[#4263EB]/40 group-hover:bg-[#4263EB]/10 dark:text-[#00D4FF]">
                          <Icon className="h-5 w-5" />
                        </div>
                        <ArrowUpRight className="h-5 w-5 text-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground" />
                      </div>
                      <h3 className="mt-6 text-xl font-semibold text-foreground">
                        {service.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted">
                        {service.description}
                      </p>
                    </div>

                    <div className="mt-6 flex flex-wrap gap-2">
                      {service.capabilities.map((cap) => (
                        <span
                          key={cap}
                          className="rounded-full border border-border bg-surface px-3 py-1 text-xs text-muted"
                        >
                          {cap}
                        </span>
                      ))}
                    </div>
                  </Link>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </div>
      </section>

      {/* FEATURED PRODUCTS */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#4263EB] dark:text-[#00D4FF]">
                  Our Products
                </p>
                <h2 className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                  Built In-House by GlobalPulse
                </h2>
              </div>
              <Link
                href="/products"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground transition-colors hover:text-[#4263EB] dark:hover:text-[#00D4FF]"
              >
                Explore product portfolio
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </FadeIn>

          <div className="mt-12 grid gap-8 lg:grid-cols-2">
            {productsData.map((product, idx) => (
              <FadeIn key={product.id} delay={idx * 0.1}>
                <div className="flex h-full flex-col justify-between rounded-3xl border border-border bg-surface/50 p-6 sm:p-8 transition-colors hover:border-[#4263EB]/40">
                  <div>
                    <ProductPreviewMockup
                      type={product.id === "document-scanner" ? "scanner" : "ai"}
                    />
                    <div className="mt-6 flex items-center justify-between gap-3">
                      <span className="rounded-full border border-[#4263EB]/30 bg-[#4263EB]/10 px-3 py-1 text-xs font-medium text-[#4263EB] dark:border-[#00D4FF]/30 dark:bg-[#00D4FF]/10 dark:text-[#00D4FF]">
                        {product.category}
                      </span>
                    </div>
                    <h3 className="mt-4 text-2xl font-semibold text-foreground">
                      {product.name}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {product.description}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between gap-3 border-t border-border pt-5">
                    {product.officialLinkHref ? (
                      <a
                        href={product.officialLinkHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-[#4263EB] hover:underline dark:text-[#00D4FF]"
                      >
                        {product.officialLinkHref.includes("play.google.com")
                          ? "Get on Google Play"
                          : "Open Product"}
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    ) : (
                      <span className="text-xs text-muted">
                        {product.officialLinkLabel}
                      </span>
                    )}
                    <Link
                      href={`/products#${product.id}`}
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground hover:text-[#4263EB] dark:hover:text-[#00D4FF]"
                    >
                      Details
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* CTA BANNER */}
      <section className="border-t border-border py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#080D1A] px-6 py-14 text-center text-white sm:px-12 sm:py-20">
              <div className="pointer-events-none absolute -top-24 left-1/2 h-64 w-96 -translate-x-1/2 rounded-full bg-gradient-to-r from-[#4263EB]/35 to-[#00D4FF]/30 blur-3xl" />
              <div className="relative mx-auto max-w-2xl">
                <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1 text-xs text-[#00D4FF]">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  <span>Ready to build something remarkable?</span>
                </div>
                <h2 className="mt-6 text-3xl font-semibold tracking-tight sm:text-4xl">
                  Turn Your Idea Into a Reliable Digital Product
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
                  Whether you are launching a startup product, modernizing
                  business software, or building a data-driven platform, let&apos;s
                  discuss your goals.
                </p>
                <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                  <Link
                    href="/contact"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#4263EB] px-7 py-3.5 text-sm font-medium text-white transition-all hover:bg-[#3653d3] sm:w-auto"
                  >
                    Let&apos;s Talk
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    href="/services"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/20 bg-white/5 px-7 py-3.5 text-sm font-medium text-white transition-colors hover:bg-white/10 sm:w-auto"
                  >
                    Explore Services
                  </Link>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}

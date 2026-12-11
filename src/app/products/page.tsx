import { ArrowRight, CheckCircle2, Clock, ExternalLink } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { FadeIn } from "@/components/MotionPrimitives";
import { ProductPreviewMockup } from "@/components/ProductPreviewMockup";
import { productsData } from "@/config/site";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Explore GlobalPulse Technology's product portfolio, including Document Scanner and GlobalPulse AI.",
};

export default function ProductsPage() {
  return (
    <div className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <div className="max-w-3xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#4263EB] dark:text-[#00D4FF]">
              Product Portfolio
            </p>
            <h1 className="mt-4 text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
              Digital Products Crafted by GlobalPulse
            </h1>
            <p className="mt-6 text-base leading-relaxed text-muted sm:text-lg">
              Alongside client software engineering, GlobalPulse Technology
              develops dedicated products in productivity and financial
              intelligence.
            </p>
          </div>
        </FadeIn>

        <div className="mt-16 grid gap-10 lg:grid-cols-2">
          {productsData.map((product, index) => (
            <FadeIn key={product.id} delay={index * 0.08}>
              <article
                id={product.id}
                className="scroll-mt-24 flex h-full flex-col justify-between rounded-3xl border border-border bg-surface/50 p-7 sm:p-9"
              >
                <div>
                  <ProductPreviewMockup
                    type={product.id === "document-scanner" ? "scanner" : "ai"}
                  />

                  <div className="mt-7 flex flex-wrap items-center justify-between gap-3">
                    <span className="rounded-full border border-[#4263EB]/30 bg-[#4263EB]/10 px-3.5 py-1 text-xs font-medium text-[#4263EB] dark:border-[#00D4FF]/30 dark:bg-[#00D4FF]/10 dark:text-[#00D4FF]">
                      {product.category}
                    </span>
                  </div>

                  <h2 className="mt-4 text-2xl font-semibold text-foreground sm:text-3xl">
                    {product.name}
                  </h2>
                  <p className="mt-1 text-sm font-medium text-muted">
                    {product.tagline}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
                    {product.description}
                  </p>

                  <ul className="mt-6 space-y-2.5 border-t border-border pt-6">
                    {product.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-foreground"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#4263EB] dark:text-[#00D4FF]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Official Link Slot — configurable via env vars, never faked */}
                <div className="mt-8 rounded-2xl border border-border bg-background/80 p-4">
                  {product.officialLinkHref ? (
                    <a
                      href={product.officialLinkHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#4263EB] px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-[#3653d3]"
                    >
                      {product.officialLinkHref.includes("play.google.com")
                        ? "Get on Google Play"
                        : "Access Official Product"}
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  ) : (
                    <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                      <div className="flex items-center gap-2 text-xs font-medium text-foreground">
                        <Clock className="h-4 w-4 text-[#4263EB] dark:text-[#00D4FF]" />
                        <span>{product.officialLinkLabel}</span>
                      </div>
                      <Link
                        href="/contact"
                        className="inline-flex items-center gap-1 text-xs font-medium text-[#4263EB] hover:underline dark:text-[#00D4FF]"
                      >
                        Request product update
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  )}
                  {!product.officialLinkHref && (
                    <p className="mt-2 text-xs text-muted">
                      {product.statusNote}
                    </p>
                  )}
                </div>
              </article>
            </FadeIn>
          ))}
        </div>
      </div>
    </div>
  );
}

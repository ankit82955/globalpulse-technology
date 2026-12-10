import type { Metadata } from "next";
import Link from "next/link";
import { FadeIn } from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "Terms and Conditions governing the use of the GlobalPulse Technology website.",
};

export default function TermsPage() {
  return (
    <div className="py-16 sm:py-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#4263EB] dark:text-[#00D4FF]">
            Legal
          </p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Terms &amp; Conditions
          </h1>
          <p className="mt-3 text-xs text-muted">
            Effective Date: 2026 · GlobalPulse Technology
          </p>

          <div className="mt-10 space-y-8 text-sm leading-relaxed text-muted sm:text-base">
            <section>
              <h2 className="text-lg font-semibold text-foreground">
                1. Acceptance of Terms
              </h2>
              <p className="mt-2">
                By accessing and using this website, you agree to comply with
                these Terms &amp; Conditions and all applicable laws.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-foreground">
                2. Intellectual Property
              </h2>
              <p className="mt-2">
                All branding, visual assets, original copy, software designs,
                and product names—including GlobalPulse Technology, Document
                Scanner, and GlobalPulse AI—are the intellectual property of
                GlobalPulse Technology unless otherwise stated.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-foreground">
                3. Informational Purpose
              </h2>
              <p className="mt-2">
                Content on this website is provided for general informational
                purposes regarding our software development services and
                products. Specific project engagements are governed by separate
                written agreements.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-foreground">
                4. Contact
              </h2>
              <p className="mt-2">
                Questions regarding these terms may be submitted through our{" "}
                <Link href="/contact" className="text-[#4263EB] hover:underline dark:text-[#00D4FF]">
                  Contact page
                </Link>
                .
              </p>
            </section>
          </div>
        </FadeIn>
      </div>
    </div>
  );
}

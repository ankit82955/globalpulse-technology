import type { Metadata } from "next";
import Link from "next/link";
import { FadeIn } from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Privacy Policy for GlobalPulse Technology regarding website usage and contact form submissions.",
};

export default function PrivacyPage() {
  return (
    <div className="py-16 sm:py-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#4263EB] dark:text-[#00D4FF]">
            Legal
          </p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Privacy Policy
          </h1>
          <p className="mt-3 text-xs text-muted">
            Effective Date: 2026 · GlobalPulse Technology
          </p>

          <div className="mt-10 space-y-8 text-sm leading-relaxed text-muted sm:text-base">
            <section>
              <h2 className="text-lg font-semibold text-foreground">
                1. Information We Collect
              </h2>
              <p className="mt-2">
                When you submit an inquiry through our{" "}
                <Link href="/contact" className="text-[#4263EB] hover:underline dark:text-[#00D4FF]">
                  Contact Us
                </Link>{" "}
                page, we collect only the details you voluntarily provide: your
                name, email address, company name (if provided), project type,
                budget range, and project description.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-foreground">
                2. How We Use Your Information
              </h2>
              <p className="mt-2">
                Submitted inquiry details are used strictly to evaluate and
                respond to your project or product request. We do not sell, rent,
                or trade your personal information to third parties.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-foreground">
                3. Data Security &amp; Retention
              </h2>
              <p className="mt-2">
                We apply server-side input validation, spam protection, and
                transport security best practices to protect submitted data.
                Information is retained only as long as necessary to fulfill
                communication or legal obligations.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-foreground">
                4. Your Rights &amp; Contact
              </h2>
              <p className="mt-2">
                You may request access to, correction of, or deletion of your
                submitted inquiry data at any time by reaching out via our{" "}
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

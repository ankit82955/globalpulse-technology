import {
  ArrowUpRight,
  Mail,
  MessageCircle,
  Share2,
  ShieldCheck,
} from "lucide-react";
import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { FadeIn } from "@/components/MotionPrimitives";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Start a conversation with GlobalPulse Technology about web development, mobile apps, custom software, or financial technology.",
};

export default function ContactPage() {
  const { email, whatsappUrl, linkedinUrl, githubUrl, instagramUrl, xUrl } =
    siteConfig.contactChannels;

  const socialChannels = [
    { label: "LinkedIn", href: linkedinUrl },
    { label: "GitHub", href: githubUrl },
    { label: "Instagram", href: instagramUrl },
    { label: "X (Twitter)", href: xUrl },
  ];

  return (
    <div className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <div className="max-w-3xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#4263EB] dark:text-[#00D4FF]">
              Contact Us
            </p>
            <h1 className="mt-4 text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
              Let&apos;s Build Something Meaningful Together
            </h1>
            <p className="mt-6 text-base leading-relaxed text-muted sm:text-lg">
              Share your project goals, product inquiry, or technical
              requirements below. Every submission is validated and stored
              securely.
            </p>
          </div>
        </FadeIn>

        <div className="mt-14 grid gap-10 lg:grid-cols-12">
          {/* Contact Form */}
          <div className="lg:col-span-7">
            <FadeIn delay={0.08}>
              <ContactForm />
            </FadeIn>
          </div>

          {/* Direct Channels Sidebar */}
          <div className="space-y-6 lg:col-span-5">
            <FadeIn delay={0.14}>
              <div className="rounded-3xl border border-border bg-surface/50 p-7">
                <h2 className="text-lg font-semibold text-foreground">
                  Direct Channels
                </h2>
                <p className="mt-2 text-sm text-muted">
                  Official communication channels for GlobalPulse Technology.
                </p>

                <div className="mt-6 space-y-4">
                  {/* Email Channel */}
                  <div className="rounded-2xl border border-border bg-background/80 p-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#4263EB]/10 text-[#4263EB] dark:text-[#00D4FF]">
                        <Mail className="h-4 w-4" />
                      </div>
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-muted">
                          Email Contact
                        </p>
                        {email ? (
                          <a
                            href={`mailto:${email}`}
                            className="text-sm font-medium text-foreground hover:text-[#4263EB] dark:hover:text-[#00D4FF]"
                          >
                            {email}
                          </a>
                        ) : (
                          <p className="text-xs text-muted">
                            Available via the inquiry form — replies are sent
                            directly to your email.
                          </p>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* WhatsApp Channel */}
                  <div className="rounded-2xl border border-border bg-background/80 p-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#4263EB]/10 text-[#4263EB] dark:text-[#00D4FF]">
                        <MessageCircle className="h-4 w-4" />
                      </div>
                      <div className="flex-1">
                        <p className="text-xs font-semibold uppercase tracking-wider text-muted">
                          WhatsApp
                        </p>
                        {whatsappUrl ? (
                          <a
                            href={whatsappUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-sm font-medium text-foreground hover:text-[#4263EB] dark:hover:text-[#00D4FF]"
                          >
                            Message on WhatsApp
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </a>
                        ) : (
                          <p className="text-xs text-muted">
                            Direct WhatsApp Business channel launching soon.
                          </p>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Social Channels */}
                  <div className="rounded-2xl border border-border bg-background/80 p-4">
                    <div className="flex items-start gap-3">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#4263EB]/10 text-[#4263EB] dark:text-[#00D4FF]">
                        <Share2 className="h-4 w-4" />
                      </div>
                      <div className="flex-1">
                        <p className="text-xs font-semibold uppercase tracking-wider text-muted">
                          Social Channels
                        </p>
                        <div className="mt-2.5 flex flex-wrap gap-2">
                          {socialChannels.some((c) => Boolean(c.href)) ? (
                            socialChannels.map((channel) =>
                              channel.href ? (
                                <a
                                  key={channel.label}
                                  href={channel.href}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1 rounded-full border border-border bg-surface px-3 py-1 text-xs font-medium text-foreground hover:border-[#4263EB]/50"
                                >
                                  {channel.label}
                                  <ArrowUpRight className="h-3 w-3" />
                                </a>
                              ) : null
                            )
                          ) : (
                            <p className="text-xs text-muted">
                              Official Instagram, LinkedIn, GitHub, and X
                              profiles launching soon.
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </FadeIn>

            <FadeIn delay={0.2}>
              <div className="rounded-3xl border border-border bg-surface/50 p-6">
                <div className="flex items-start gap-3">
                  <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#4263EB] dark:text-[#00D4FF]" />
                  <div>
                    <h3 className="text-sm font-semibold text-foreground">
                      Secure Submission
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-muted">
                      Your inquiry is protected with server-side schema
                      validation, rate limiting, and anti-spam checks.
                    </p>
                  </div>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </div>
    </div>
  );
}

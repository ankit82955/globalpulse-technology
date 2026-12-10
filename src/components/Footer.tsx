import { ArrowUpRight, Mail, MessageSquare } from "lucide-react";
import Link from "next/link";
import { productsData, servicesData, siteConfig } from "@/config/site";
import { BrandLogo } from "./BrandLogo";

export function Footer() {
  const { email, whatsappUrl } = siteConfig.contactChannels;

  return (
    <footer className="border-t border-border bg-surface/60">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Summary */}
          <div className="lg:col-span-4">
            <BrandLogo />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">
              {siteConfig.tagline} An independent software development and
              technology solutions company building reliable digital products,
              applications, and AI-powered platforms.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link
                href="/contact"
                className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background px-4 py-2 text-xs font-medium text-foreground transition-colors hover:border-[#4263EB]/60"
              >
                <MessageSquare className="h-3.5 w-3.5 text-[#4263EB] dark:text-[#00D4FF]" />
                Contact Form
                <ArrowUpRight className="h-3 w-3 text-muted" />
              </Link>
              {email && (
                <a
                  href={`mailto:${email}`}
                  className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background px-4 py-2 text-xs font-medium text-foreground transition-colors hover:border-[#4263EB]/60"
                >
                  <Mail className="h-3.5 w-3.5 text-[#4263EB] dark:text-[#00D4FF]" />
                  {email}
                </a>
              )}
              {whatsappUrl && (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background px-4 py-2 text-xs font-medium text-foreground transition-colors hover:border-[#4263EB]/60"
                >
                  WhatsApp
                  <ArrowUpRight className="h-3 w-3 text-muted" />
                </a>
              )}
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-foreground">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {siteConfig.navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-muted transition-colors hover:text-foreground"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-foreground">
              Services
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {servicesData.map((service) => (
                <li key={service.id}>
                  <Link
                    href={`/services#${service.id}`}
                    className="text-muted transition-colors hover:text-foreground"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Products & Legal */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-foreground">
              Products &amp; Legal
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {productsData.map((product) => (
                <li key={product.id}>
                  <Link
                    href={`/products#${product.id}`}
                    className="text-muted transition-colors hover:text-foreground"
                  >
                    {product.name}
                  </Link>
                </li>
              ))}
              <li className="pt-2 border-t border-border/60">
                <Link
                  href="/privacy"
                  className="text-muted transition-colors hover:text-foreground"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/terms"
                  className="text-muted transition-colors hover:text-foreground"
                >
                  Terms &amp; Conditions
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-border pt-8 text-xs text-muted sm:flex-row sm:items-center">
          <p>{siteConfig.copyright}</p>
          <p className="font-mono text-[11px] tracking-wide">
            {siteConfig.tagline}
          </p>
        </div>
      </div>
    </footer>
  );
}

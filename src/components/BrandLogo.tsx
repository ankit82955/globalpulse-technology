import Image from "next/image";
import Link from "next/link";

interface BrandLogoProps {
  className?: string;
  showSubtext?: boolean;
}

export function BrandLogo({
  className = "",
  showSubtext = true,
}: BrandLogoProps) {
  return (
    <Link
      href="/"
      className={`group inline-flex items-center gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4263EB] rounded-lg ${className}`}
      aria-label="GlobalPulse Technology Home"
    >
      <div className="relative flex h-10 w-[60px] shrink-0 items-center justify-center overflow-hidden rounded-xl bg-[#080D1A] ring-1 ring-[#080D1A]/15 shadow-sm transition-transform duration-300 group-hover:scale-105 dark:ring-white/15">
        <Image
          src="/images/globalpulse-brand.jpg"
          alt="GlobalPulse Technology Logo"
          width={60}
          height={40}
          className="h-full w-full object-cover"
          priority
        />
      </div>

      <div className="flex flex-col leading-none">
        <span className="text-base font-semibold tracking-tight text-foreground sm:text-lg">
          Global<span className="text-[#4263EB] dark:text-[#00D4FF]">Pulse</span>
        </span>
        {showSubtext && (
          <span className="mt-0.5 text-[10px] font-medium uppercase tracking-[0.22em] text-muted">
            Technology
          </span>
        )}
      </div>
    </Link>
  );
}

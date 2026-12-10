"use client";

import { Check, Moon, Palette, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { LIGHT_PALETTES, useLightPalette } from "./ThemeProvider";

const emptySubscribe = () => () => {};

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const { palette, setPalette } = useLightPalette();
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    const onPointerDown = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("mousedown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("mousedown", onPointerDown);
    };
  }, [open]);

  if (!mounted) {
    return (
      <div
        className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-surface/80 text-muted"
        aria-hidden="true"
      >
        <Sun className="h-4 w-4 opacity-60" />
      </div>
    );
  }

  const isDark = resolvedTheme === "dark";

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label="Choose theme and background style"
        aria-expanded={open}
        title="Choose theme and background style"
        className="inline-flex h-9 items-center gap-1.5 rounded-full border border-border bg-surface/80 px-2.5 text-xs font-medium text-foreground transition-colors hover:border-[#4263EB]/50 hover:bg-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4263EB]"
      >
        {isDark ? (
          <Moon className="h-4 w-4 text-[#00D4FF]" />
        ) : (
          <Palette className="h-4 w-4 text-[#4263EB]" />
        )}
        <span className="hidden lg:inline">
          {isDark ? "Dark" : "Theme"}
        </span>
      </button>

      {open && (
        <div
          role="dialog"
          aria-label="Theme selector"
          className="absolute right-0 mt-2 w-60 rounded-2xl border border-border bg-surface-elevated p-2.5 shadow-xl backdrop-blur-xl z-50"
        >
          <p className="px-2 py-1 text-[11px] font-semibold uppercase tracking-wider text-muted">
            Appearance
          </p>

          {/* Dark Mode Option */}
          <button
            type="button"
            onClick={() => {
              setTheme("dark");
              setOpen(false);
            }}
            className={`mt-1 flex w-full items-center justify-between rounded-xl px-2.5 py-2 text-xs font-medium transition-colors ${
              isDark
                ? "bg-[#4263EB]/15 text-foreground"
                : "text-muted hover:bg-surface hover:text-foreground"
            }`}
          >
            <span className="flex items-center gap-2.5">
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#080D1A] ring-1 ring-white/20">
                <Moon className="h-3 w-3 text-[#00D4FF]" />
              </span>
              Midnight Navy (Dark)
            </span>
            {isDark && <Check className="h-3.5 w-3.5 text-[#00D4FF]" />}
          </button>

          <div className="my-2 border-t border-border" />

          <p className="px-2 py-1 text-[11px] font-semibold uppercase tracking-wider text-muted">
            Colorful Light Modes
          </p>

          <div className="mt-1 space-y-1">
            {LIGHT_PALETTES.map((item) => {
              const active = !isDark && palette === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setPalette(item.id);
                    setTheme("light");
                    setOpen(false);
                  }}
                  className={`flex w-full items-center justify-between rounded-xl px-2.5 py-2 text-xs font-medium transition-colors ${
                    active
                      ? "bg-[#4263EB]/15 text-foreground"
                      : "text-muted hover:bg-surface hover:text-foreground"
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <span
                      className="h-5 w-5 rounded-full ring-1 ring-black/10 dark:ring-white/20"
                      style={{ background: item.swatch }}
                    />
                    {item.label}
                  </span>
                  {active && <Check className="h-3.5 w-3.5 text-[#4263EB]" />}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

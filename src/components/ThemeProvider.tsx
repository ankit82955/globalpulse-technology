"use client";

import { ThemeProvider as NextThemesProvider } from "next-themes";
import {
  createContext,
  useContext,
  useEffect,
  useSyncExternalStore,
  type ReactNode,
} from "react";

export type LightPalette = "aurora" | "sunset" | "tropical" | "spectrum";

export const LIGHT_PALETTES: Array<{
  id: LightPalette;
  label: string;
  swatch: string;
}> = [
  {
    id: "aurora",
    label: "Aurora Mesh",
    swatch: "linear-gradient(135deg, #00D4FF 0%, #4263EB 50%, #A855F7 100%)",
  },
  {
    id: "sunset",
    label: "Sunset Prism",
    swatch: "linear-gradient(135deg, #FB923C 0%, #EC4899 55%, #4263EB 100%)",
  },
  {
    id: "tropical",
    label: "Cyber Tropical",
    swatch: "linear-gradient(135deg, #10B981 0%, #00D4FF 55%, #4263EB 100%)",
  },
  {
    id: "spectrum",
    label: "Full Spectrum",
    swatch:
      "linear-gradient(135deg, #4263EB 0%, #00D4FF 35%, #FACC15 70%, #F43F5E 100%)",
  },
];

const STORAGE_KEY = "gp-light-palette";
const PALETTE_EVENT = "gp-palette-change";

function isValidPalette(value: string | null): value is LightPalette {
  return (
    value === "aurora" ||
    value === "sunset" ||
    value === "tropical" ||
    value === "spectrum"
  );
}

function subscribePalette(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(PALETTE_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(PALETTE_EVENT, callback);
  };
}

function getPaletteSnapshot(): LightPalette {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return isValidPalette(saved) ? saved : "aurora";
  } catch {
    return "aurora";
  }
}

function getServerPaletteSnapshot(): LightPalette {
  return "aurora";
}

interface LightPaletteContextValue {
  palette: LightPalette;
  setPalette: (palette: LightPalette) => void;
}

const LightPaletteContext = createContext<LightPaletteContextValue>({
  palette: "aurora",
  setPalette: () => {},
});

export function useLightPalette() {
  return useContext(LightPaletteContext);
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const palette = useSyncExternalStore(
    subscribePalette,
    getPaletteSnapshot,
    getServerPaletteSnapshot
  );

  useEffect(() => {
    document.documentElement.setAttribute("data-light-palette", palette);
  }, [palette]);

  const setPalette = (next: LightPalette) => {
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore storage restrictions
    }
    document.documentElement.setAttribute("data-light-palette", next);
    window.dispatchEvent(new Event(PALETTE_EVENT));
  };

  return (
    <LightPaletteContext.Provider value={{ palette, setPalette }}>
      <NextThemesProvider
        attribute="class"
        defaultTheme="dark"
        enableSystem
        disableTransitionOnChange
      >
        {children}
      </NextThemesProvider>
    </LightPaletteContext.Provider>
  );
}

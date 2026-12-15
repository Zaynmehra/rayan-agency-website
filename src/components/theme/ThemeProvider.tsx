"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import type { ThemeMode, ThemeName } from "@/types";
import { DEFAULT_THEME, MODE_STORAGE_KEY, THEME_STORAGE_KEY, themes } from "@/lib/theme";

interface ThemeContextValue {
  theme: ThemeName;
  mode: ThemeMode;
  setTheme: (theme: ThemeName) => void;
  setMode: (mode: ThemeMode) => void;
  toggleMode: () => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

function readInitial(): { theme: ThemeName; mode: ThemeMode } {
  if (typeof document === "undefined") return { theme: DEFAULT_THEME, mode: "dark" };
  const d = document.documentElement.dataset;
  return {
    theme: (d.theme as ThemeName) || DEFAULT_THEME,
    mode: (d.mode as ThemeMode) || "dark",
  };
}

function withTransition(apply: () => void) {
  const root = document.documentElement;
  root.classList.add("theme-transition");
  apply();
  window.setTimeout(() => root.classList.remove("theme-transition"), 650);
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState(readInitial);

  useEffect(() => {
    const root = document.documentElement;
    root.dataset.theme = state.theme;
    root.dataset.mode = state.mode;
    root.style.colorScheme = state.mode;
    try {
      localStorage.setItem(THEME_STORAGE_KEY, state.theme);
      localStorage.setItem(MODE_STORAGE_KEY, state.mode);
    } catch {}
  }, [state]);

  const setTheme = useCallback((theme: ThemeName) => {
    const defaultMode = themes.find((t) => t.id === theme)?.defaultMode ?? "dark";
    withTransition(() => setState({ theme, mode: defaultMode }));
  }, []);

  const setMode = useCallback((mode: ThemeMode) => {
    withTransition(() => setState((s) => ({ ...s, mode })));
  }, []);

  const toggleMode = useCallback(() => {
    withTransition(() => setState((s) => ({ ...s, mode: s.mode === "dark" ? "light" : "dark" })));
  }, []);

  const value = useMemo(
    () => ({ theme: state.theme, mode: state.mode, setTheme, setMode, toggleMode }),
    [state, setTheme, setMode, toggleMode]
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used within ThemeProvider");
  return ctx;
}

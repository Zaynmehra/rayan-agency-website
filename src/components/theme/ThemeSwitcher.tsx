"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check, Moon, Palette, Sun } from "lucide-react";
import { themes } from "@/lib/theme";
import { cn } from "@/lib/utils";
import { useTheme } from "./ThemeProvider";

const subscribe = () => () => {};

export function useMounted() {
  return useSyncExternalStore(subscribe, () => true, () => false);
}

export function ModeToggle({ className }: { className?: string }) {
  const { mode, toggleMode } = useTheme();
  const mounted = useMounted();
  const isDark = mounted && mode === "dark";
  return (
    <button
      type="button"
      onClick={toggleMode}
      className={cn(
        "inline-flex size-10 items-center justify-center rounded-full border border-line text-fg transition-colors duration-500 hover:border-fg/40",
        className
      )}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
    >
      {isDark ? <Sun className="size-4" aria-hidden /> : <Moon className="size-4" aria-hidden />}
    </button>
  );
}

export function ThemeOptions({ onSelect }: { onSelect?: () => void }) {
  const { theme, mode, setTheme, setMode } = useTheme();
  const mounted = useMounted();
  return (
    <div className="flex flex-col gap-1">
      <div role="radiogroup" aria-label="Colour theme" className="flex flex-col gap-1">
        {themes.map((t) => {
          const active = mounted && t.id === theme;
          return (
            <button
              key={t.id}
              type="button"
              role="radio"
              aria-checked={active}
              onClick={() => {
                setTheme(t.id);
                onSelect?.();
              }}
              className={cn(
                "flex w-full items-center gap-4 rounded-xl px-3 py-3 text-left transition-colors duration-300 hover:bg-surface",
                active && "bg-surface"
              )}
            >
              <span className="flex -space-x-1.5" aria-hidden>
                {t.swatches.map((s) => (
                  <span key={s} className="size-5 rounded-full border border-black/10 ring-1 ring-white/10" style={{ background: s }} />
                ))}
              </span>
              <span className="flex-1">
                <span className="block text-[13px] font-medium text-fg">{t.label}</span>
                <span className="block text-[11px] text-muted">{t.description}</span>
              </span>
              {active && <Check className="size-4 text-fg" aria-hidden />}
            </button>
          );
        })}
      </div>
      <div className="mt-2 grid grid-cols-2 gap-1 rounded-xl bg-surface p-1" role="radiogroup" aria-label="Brightness">
        {(["light", "dark"] as const).map((m) => {
          const active = mounted && mode === m;
          return (
            <button
              key={m}
              type="button"
              role="radio"
              aria-checked={active}
              onClick={() => setMode(m)}
              className={cn(
                "flex items-center justify-center gap-2 rounded-lg py-2.5 text-[11px] font-medium uppercase tracking-[0.2em] transition-colors duration-300",
                active ? "bg-bg text-fg shadow-sm" : "text-muted hover:text-fg"
              )}
            >
              {m === "light" ? <Sun className="size-3.5" aria-hidden /> : <Moon className="size-3.5" aria-hidden />}
              {m}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function ThemeSwitcher({ onOpenChange }: { onOpenChange?: (open: boolean) => void }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    onOpenChange?.(open);
  }, [open, onOpenChange]);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-haspopup="dialog"
        aria-label="Choose theme"
        className="inline-flex size-10 items-center justify-center rounded-full border border-line text-fg transition-colors duration-500 hover:border-fg/40"
      >
        <Palette className="size-4" aria-hidden />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            role="dialog"
            aria-label="Theme settings"
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.98 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="absolute right-0 top-[calc(100%+12px)] z-50 w-[300px] origin-top-right glass-strong rounded-[1.5rem] p-3"
          >
            <p className="eyebrow px-3 pb-2 pt-1">Theme</p>
            <ThemeOptions />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

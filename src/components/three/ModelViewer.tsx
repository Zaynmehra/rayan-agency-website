"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { Component, useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Hand, Minus, Plus, RotateCcw } from "lucide-react";
import { useViewerController, useViewerInput, handleViewerKey, type AngleKey } from "./controller";
import { useWebGLSupport } from "@/hooks/useWebGL";
import { useInView } from "@/hooks/useScrolled";
import { usePrefersReducedMotion } from "@/hooks/useMediaQuery";
import { asset, cn } from "@/lib/utils";

const GarmentScene = dynamic(() => import("./GarmentScene"), { ssr: false });

class SceneBoundary extends Component<{ fallback: ReactNode; onError?: () => void; children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch() {
    this.props.onError?.();
  }
  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

function Loader({ visible, progress }: { visible: boolean; progress: number }) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
          className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-4"
          role="status"
          aria-live="polite"
        >
          <div className="relative size-14">
            <svg viewBox="0 0 56 56" className="size-14 -rotate-90" aria-hidden>
              <circle cx="28" cy="28" r="26" fill="none" stroke="currentColor" strokeOpacity="0.15" strokeWidth="1.5" />
              <circle
                cx="28"
                cy="28"
                r="26"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeDasharray={2 * Math.PI * 26}
                strokeDashoffset={2 * Math.PI * 26 * (1 - Math.max(progress, 4) / 100)}
                className="transition-[stroke-dashoffset] duration-300"
              />
            </svg>
          </div>
          <p className="text-[10px] uppercase tracking-[0.35em] text-muted">Loading 3D · {Math.round(progress)}%</p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export interface ModelViewerProps {
  src?: string;
  fallbackSrc: string;
  fallbackAlt: string;
  variant?: "hero" | "product";
  className?: string;
  angles?: { key: AngleKey; label: string }[];
  priorityFallback?: boolean;
}

const defaultAngles: { key: AngleKey; label: string }[] = [
  { key: "front", label: "Front" },
  { key: "threeQuarter", label: "3/4" },
  { key: "side", label: "Side" },
  { key: "back", label: "Back" },
  { key: "detail", label: "Detail" },
];

export function ModelViewer({
  src,
  fallbackSrc,
  fallbackAlt,
  variant = "product",
  className,
  angles = defaultAngles,
  priorityFallback = false,
}: ModelViewerProps) {
  const webgl = useWebGLSupport();
  const reduce = usePrefersReducedMotion();
  const wrapRef = useRef<HTMLDivElement>(null);
  const inView = useInView(wrapRef, "100px");
  const isHero = variant === "hero";
  const api = useViewerController({ autoRotate: true, minZoom: 0.75, maxZoom: isHero ? 1.9 : 2.6, targetYaw: isHero ? -0.45 : 0, yaw: isHero ? -0.45 : 0 });
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const [progress, setProgress] = useState(0);
  const [activeAngle, setActiveAngle] = useState<AngleKey | null>("front");

  useViewerInput(wrapRef, api.ctrlRef, { wheelZoom: "ctrl", parallax: isHero });

  const onReady = useCallback(() => setReady(true), []);
  const onError = useCallback(() => setFailed(true), []);

  const [checked, setChecked] = useState<string | null>(null);

  useEffect(() => {
    if (!src || webgl !== true) return;
    let cancelled = false;
    fetch(asset(src), { method: "HEAD" })
      .then((r) => {
        if (cancelled) return;
        if (r.ok) setChecked(src);
        else setFailed(true);
      })
      .catch(() => !cancelled && setFailed(true));
    return () => {
      cancelled = true;
    };
  }, [src, webgl]);

  const use3D = !!src && webgl === true && !failed && checked === src;
  const showFallbackImage = !use3D || !ready;

  const fallbackImage = (
    <Image
      src={asset(fallbackSrc)}
      alt={fallbackAlt}
      fill
      priority={priorityFallback}
      sizes={isHero ? "(min-width: 1024px) 55vw, 100vw" : "(min-width: 1024px) 50vw, 100vw"}
      className={cn("object-contain transition-opacity duration-700", use3D && ready ? "opacity-0" : "opacity-100", isHero ? "p-[6%]" : "p-[4%]")}
    />
  );

  return (
    <div className={cn("relative h-full w-full", className)}>
      <div
        ref={wrapRef}
        tabIndex={use3D ? 0 : -1}
        role={use3D ? "application" : undefined}
        aria-label={use3D ? `${fallbackAlt}. Interactive 3D view: drag or use arrow keys to rotate, plus and minus to zoom, 0 to reset.` : undefined}
        onKeyDown={use3D ? (e) => handleViewerKey(e, api) : undefined}
        data-cursor={use3D ? "drag" : undefined}
        className={cn("absolute inset-0 rounded-[inherit] outline-none", use3D && "cursor-grab active:cursor-grabbing")}
        style={{ touchAction: "pan-y" }}
      >
        {showFallbackImage && fallbackImage}
        {use3D && (
          <SceneBoundary fallback={null} onError={onError}>
            <div className={cn("absolute inset-0 transition-opacity duration-1000", ready ? "opacity-100" : "opacity-0")}>
              <GarmentScene
                url={asset(src)}
                ctrlRef={api.ctrlRef}
                active={inView}
                float={isHero}
                parallax={isHero}
                reducedMotion={reduce}
                autoRotateSpeed={isHero ? 0.22 : 0.18}
                shadowOpacity={isHero ? 0.5 : 0.4}
                onReady={onReady}
                onProgress={setProgress}
                onError={onError}
              />
            </div>
          </SceneBoundary>
        )}
        {use3D && <Loader visible={!ready} progress={progress} />}
      </div>

      {webgl === false && (
        <p className="absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full bg-bg/80 px-4 py-2 text-[10px] uppercase tracking-[0.25em] text-muted backdrop-blur">
          3D unavailable on this device — showing photography
        </p>
      )}

      {use3D && ready && (
        <div className={cn("pointer-events-none absolute inset-x-0 flex items-end gap-3 px-4", isHero ? "bottom-6 hidden justify-center sm:flex" : "bottom-4 justify-between md:px-5")}>
          {isHero && (
            <p className="pointer-events-none mr-3 hidden items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-muted lg:flex">
              <Hand className="size-3.5" aria-hidden /> Drag to rotate · Double-click to zoom
            </p>
          )}
          <div className={cn("pointer-events-auto flex items-center gap-1 rounded-full border border-line bg-bg/70 p-1 backdrop-blur-md", !isHero && "ml-auto")}>
            <button type="button" onClick={() => api.zoomBy(1 / 1.25)} aria-label="Zoom out" className="inline-flex size-9 items-center justify-center rounded-full text-fg transition-colors hover:bg-fg hover:text-bg">
              <Minus className="size-4" aria-hidden />
            </button>
            <button type="button" onClick={() => api.zoomBy(1.25)} aria-label="Zoom in" className="inline-flex size-9 items-center justify-center rounded-full text-fg transition-colors hover:bg-fg hover:text-bg">
              <Plus className="size-4" aria-hidden />
            </button>
            <button
              type="button"
              onClick={() => {
                api.reset();
                setActiveAngle("front");
              }}
              aria-label="Reset view"
              className="inline-flex size-9 items-center justify-center rounded-full text-fg transition-colors hover:bg-fg hover:text-bg"
            >
              <RotateCcw className="size-4" aria-hidden />
            </button>
          </div>
        </div>
      )}

      {use3D && ready && !isHero && angles.length > 0 && (
        <div className="absolute left-1/2 top-4 flex -translate-x-1/2 gap-1 rounded-full border border-line bg-bg/70 p-1 backdrop-blur-md" role="group" aria-label="Camera angles">
          {angles.map((a) => (
            <button
              key={a.key}
              type="button"
              aria-pressed={activeAngle === a.key}
              onClick={() => {
                api.goTo(a.key);
                setActiveAngle(a.key);
              }}
              className={cn(
                "rounded-full px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.18em] transition-colors md:px-4",
                activeAngle === a.key ? "bg-fg text-bg" : "text-fg/70 hover:text-fg"
              )}
            >
              {a.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

"use client";

import { useCallback, useEffect, useRef } from "react";

export interface ViewerController {
  yaw: number;
  pitch: number;
  targetYaw: number;
  targetPitch: number;
  zoom: number;
  targetZoom: number;
  velocity: number;
  dragging: boolean;
  parallaxX: number;
  parallaxY: number;
  autoRotate: boolean;
  idleSince: number;
  minZoom: number;
  maxZoom: number;
  invalidate?: () => void;
}

export const ANGLES = {
  front: { yaw: 0, pitch: 0, zoom: 1 },
  threeQuarter: { yaw: -0.7, pitch: 0.05, zoom: 1 },
  side: { yaw: -Math.PI / 2, pitch: 0, zoom: 1 },
  back: { yaw: Math.PI, pitch: 0, zoom: 1 },
  detail: { yaw: -0.25, pitch: 0.12, zoom: 2.1 },
} as const;

export type AngleKey = keyof typeof ANGLES;

export function createController(init?: Partial<ViewerController>): ViewerController {
  return {
    yaw: 0,
    pitch: 0,
    targetYaw: 0,
    targetPitch: 0,
    zoom: 1,
    targetZoom: 1,
    velocity: 0,
    dragging: false,
    parallaxX: 0,
    parallaxY: 0,
    autoRotate: false,
    idleSince: 0,
    minZoom: 0.75,
    maxZoom: 2.4,
    ...init,
  };
}

const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));

function nearestYaw(current: number, target: number) {
  const twoPi = Math.PI * 2;
  const diff = ((((target - current) % twoPi) + twoPi * 1.5) % twoPi) - Math.PI;
  return current + diff;
}

export function useViewerController(init?: Partial<ViewerController>) {
  const ctrlRef = useRef<ViewerController>(createController(init));

  const setZoom = useCallback((z: number) => {
    const ctrl = ctrlRef.current;
    ctrl.targetZoom = clamp(z, ctrl.minZoom, ctrl.maxZoom);
    ctrl.idleSince = performance.now();
    ctrl.invalidate?.();
  }, []);

  const zoomBy = useCallback((factor: number) => setZoom(ctrlRef.current.targetZoom * factor), [setZoom]);

  const goTo = useCallback((key: AngleKey) => {
    const ctrl = ctrlRef.current;
    const a = ANGLES[key];
    ctrl.targetYaw = nearestYaw(ctrl.yaw, a.yaw);
    ctrl.targetPitch = a.pitch;
    ctrl.targetZoom = clamp(a.zoom, ctrl.minZoom, ctrl.maxZoom);
    ctrl.velocity = 0;
    ctrl.idleSince = performance.now();
    ctrl.invalidate?.();
  }, []);

  const reset = useCallback(() => goTo("front"), [goTo]);

  return { ctrlRef, setZoom, zoomBy, goTo, reset };
}

export function useViewerInput(
  target: React.RefObject<HTMLElement | null>,
  ctrlRef: React.RefObject<ViewerController>,
  opts: { wheelZoom?: "ctrl" | "always" | "never"; parallax?: boolean } = {}
) {
  const { wheelZoom = "ctrl", parallax = true } = opts;

  useEffect(() => {
    const el = target.current;
    const ctrl = ctrlRef.current;
    if (!el || !ctrl) return;
    const pointers = new Map<number, { x: number; y: number }>();
    let lastX = 0;
    let lastY = 0;
    let lastT = 0;
    let pinchStart = 0;
    let zoomStart = 1;

    const down = (e: PointerEvent) => {
      if (e.button !== 0 && e.pointerType === "mouse") return;
      pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (pointers.size === 2) {
        const [a, b] = [...pointers.values()];
        pinchStart = Math.hypot(a.x - b.x, a.y - b.y);
        zoomStart = ctrl.targetZoom;
      }
      lastX = e.clientX;
      lastY = e.clientY;
      lastT = performance.now();
      ctrl.dragging = true;
      ctrl.velocity = 0;
      ctrl.idleSince = performance.now();
      if (e.pointerType === "mouse") el.setPointerCapture(e.pointerId);
    };

    const move = (e: PointerEvent) => {
      if (parallax) {
        const r = el.getBoundingClientRect();
        ctrl.parallaxX = clamp(((e.clientX - r.left) / r.width) * 2 - 1, -1, 1);
        ctrl.parallaxY = clamp(((e.clientY - r.top) / r.height) * 2 - 1, -1, 1);
        ctrl.invalidate?.();
      }
      if (!pointers.has(e.pointerId)) return;
      pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (pointers.size >= 2) {
        const [a, b] = [...pointers.values()];
        const d = Math.hypot(a.x - b.x, a.y - b.y);
        if (pinchStart > 0) ctrl.targetZoom = clamp(zoomStart * (d / pinchStart), ctrl.minZoom, ctrl.maxZoom);
        ctrl.invalidate?.();
        return;
      }
      const now = performance.now();
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      const w = el.clientWidth || 1;
      const dYaw = (dx / w) * Math.PI * 1.6;
      ctrl.targetYaw += dYaw;
      ctrl.targetPitch = clamp(ctrl.targetPitch + (dy / w) * 1.2, -0.35, 0.45);
      const dt = Math.max(now - lastT, 1);
      ctrl.velocity = (dYaw / dt) * 16;
      lastX = e.clientX;
      lastY = e.clientY;
      lastT = now;
      ctrl.idleSince = now;
      ctrl.invalidate?.();
    };

    const up = (e: PointerEvent) => {
      pointers.delete(e.pointerId);
      if (pointers.size < 2) pinchStart = 0;
      if (pointers.size === 0) {
        ctrl.dragging = false;
        ctrl.idleSince = performance.now();
      }
      ctrl.invalidate?.();
    };

    const leave = () => {
      if (parallax) {
        ctrl.parallaxX = 0;
        ctrl.parallaxY = 0;
        ctrl.invalidate?.();
      }
    };

    const wheel = (e: WheelEvent) => {
      if (wheelZoom === "never") return;
      if (wheelZoom === "ctrl" && !e.ctrlKey && !e.metaKey) return;
      e.preventDefault();
      ctrl.targetZoom = clamp(ctrl.targetZoom * Math.exp(-e.deltaY * 0.0025), ctrl.minZoom, ctrl.maxZoom);
      ctrl.idleSince = performance.now();
      ctrl.invalidate?.();
    };

    const dbl = () => {
      ctrl.targetZoom = ctrl.targetZoom > 1.3 ? 1 : 1.8;
      ctrl.idleSince = performance.now();
      ctrl.invalidate?.();
    };

    el.addEventListener("pointerdown", down);
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerup", up);
    el.addEventListener("pointercancel", up);
    el.addEventListener("pointerleave", leave);
    el.addEventListener("wheel", wheel, { passive: false });
    el.addEventListener("dblclick", dbl);
    return () => {
      el.removeEventListener("pointerdown", down);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerup", up);
      el.removeEventListener("pointercancel", up);
      el.removeEventListener("pointerleave", leave);
      el.removeEventListener("wheel", wheel);
      el.removeEventListener("dblclick", dbl);
    };
  }, [target, ctrlRef, wheelZoom, parallax]);
}

export function handleViewerKey(e: React.KeyboardEvent, api: ReturnType<typeof useViewerController>) {
  const ctrl = api.ctrlRef.current;
  const step = Math.PI / 12;
  switch (e.key) {
    case "ArrowLeft":
      ctrl.targetYaw -= step;
      break;
    case "ArrowRight":
      ctrl.targetYaw += step;
      break;
    case "ArrowUp":
      ctrl.targetPitch = clamp(ctrl.targetPitch - 0.08, -0.35, 0.45);
      break;
    case "ArrowDown":
      ctrl.targetPitch = clamp(ctrl.targetPitch + 0.08, -0.35, 0.45);
      break;
    case "+":
    case "=":
      api.zoomBy(1.2);
      break;
    case "-":
    case "_":
      api.zoomBy(1 / 1.2);
      break;
    case "0":
    case "Home":
      api.reset();
      break;
    default:
      return;
  }
  e.preventDefault();
  ctrl.idleSince = performance.now();
  ctrl.invalidate?.();
}

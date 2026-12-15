"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";
import { useIsFinePointer, usePrefersReducedMotion } from "@/hooks/useMediaQuery";
import { siteConfig } from "@/config/site";

export function CustomCursor() {
  const fine = useIsFinePointer();
  const reduce = usePrefersReducedMotion();
  const enabled = siteConfig.features.customCursor && fine && !reduce;
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 500, damping: 40, mass: 0.3 });
  const sy = useSpring(y, { stiffness: 500, damping: 40, mass: 0.3 });
  const [hover, setHover] = useState<"none" | "link" | "drag">("none");
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!enabled) return;
    const move = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      setVisible(true);
      const t = e.target as HTMLElement | null;
      if (t?.closest("[data-cursor='drag']")) setHover("drag");
      else if (t?.closest("a, button, [role='button'], input, select, textarea, label")) setHover("link");
      else setHover("none");
    };
    const leave = () => setVisible(false);
    window.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    return () => {
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", leave);
    };
  }, [enabled, x, y]);

  if (!enabled) return null;

  const size = hover === "drag" ? 84 : hover === "link" ? 44 : 14;

  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-[150] hidden items-center justify-center rounded-full border border-white mix-blend-difference md:flex"
      style={{ x: sx, y: sy, translateX: "-50%", translateY: "-50%" }}
      animate={{ width: size, height: size, opacity: visible ? 1 : 0, backgroundColor: hover === "none" ? "rgba(255,255,255,1)" : "rgba(255,255,255,0)" }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
    >
      {hover === "drag" && <span className="text-[9px] font-medium uppercase tracking-[0.25em] text-white">Drag</span>}
    </motion.div>
  );
}

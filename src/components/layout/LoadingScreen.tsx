"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { siteConfig } from "@/config/site";

const KEY = "rayan-intro-seen";

export function LoadingScreen() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem(KEY) === "1";
      sessionStorage.setItem(KEY, "1");
    } catch {}
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const t = window.setTimeout(() => setVisible(false), seen || reduce ? 0 : 1500);
    return () => window.clearTimeout(t);
  }, []);

  if (!siteConfig.features.loadingScreen) return null;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="loader"
          aria-hidden
          className="intro-loader fixed inset-0 z-[200] flex items-center justify-center bg-bg"
          exit={{ clipPath: "inset(0 0 100% 0)" }}
          initial={{ clipPath: "inset(0 0 0% 0)" }}
          transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
        >
          <div className="flex flex-col items-center">
            <div className="flex overflow-hidden font-display text-5xl font-extrabold tracking-[0.3em] md:text-7xl">
              {"RAYAN".split("").map((l, i) => (
                <motion.span
                  key={i}
                  className="inline-block"
                  initial={{ y: "110%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.9, delay: 0.1 + i * 0.07, ease: [0.22, 1, 0.36, 1] }}
                >
                  {l}
                </motion.span>
              ))}
            </div>
            <motion.div
              className="mt-6 h-px w-40 origin-left bg-fg/70"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1.2, delay: 0.2, ease: [0.65, 0, 0.35, 1] }}
            />
            <motion.p
              className="mt-4 text-[10px] uppercase tracking-[0.6em] text-muted"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
            >
              {siteConfig.currentCollection}
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

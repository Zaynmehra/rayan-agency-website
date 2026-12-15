"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

const LETTERS = "RAYAN".split("");

export function Logo({ className, compact = false, onClick }: { className?: string; compact?: boolean; onClick?: () => void }) {
  const reduce = useReducedMotion();
  return (
    <Link
      href="/"
      onClick={onClick}
      aria-label="RAYAN AGENCY — home"
      className={cn("group inline-flex flex-col items-start leading-none", className)}
    >
      <span className="flex font-display text-[1.3rem] font-extrabold tracking-[0.26em] md:text-[1.45rem]" aria-hidden>
        {LETTERS.map((l, i) => (
          <motion.span
            key={i}
            className="inline-block transition-transform duration-500 ease-luxe group-hover:-translate-y-[3px]"
            style={{ transitionDelay: `${i * 35}ms` }}
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.15 + i * 0.06, ease: [0.22, 1, 0.36, 1] }}
          >
            {l}
          </motion.span>
        ))}
      </span>
      {!compact && (
        <motion.span
          aria-hidden
          className="mt-1 text-[8.5px] font-medium tracking-[0.62em] text-muted"
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.6 }}
        >
          AGENCY
        </motion.span>
      )}
    </Link>
  );
}

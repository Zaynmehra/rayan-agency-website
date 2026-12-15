"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Feather, Gem, Play, Send, Snowflake } from "lucide-react";
import { showcase } from "@/data/showcase";
import { getProduct } from "@/data/products";
import { ModelViewer } from "@/components/three/ModelViewer";
import { MaskLines, SplitChars, VerticalType } from "@/components/animations/AnimatedText";
import { Magnetic } from "@/components/animations/Magnetic";
import { SocialLinks } from "@/components/ui/SocialIcons";
import { siteConfig } from "@/config/site";
import { asset, cn } from "@/lib/utils";
import type { Product } from "@/types";

const EASE = [0.22, 1, 0.36, 1] as const;
const AUTOPLAY_MS = 8000;

const items = showcase.map((s) => ({ ...s, product: getProduct(s.slug) as Product }));

const features = [
  { icon: Feather, label: ["Premium", "Fabric"] },
  { icon: Snowflake, label: ["All-weather", "Warmth"] },
  { icon: Gem, label: ["Crafted", "Detail"] },
];

const blurIn = {
  initial: { opacity: 0, y: 16, filter: "blur(12px)" },
  animate: { opacity: 1, y: 0, filter: "blur(0px)" },
  exit: { opacity: 0, y: -8, filter: "blur(12px)" },
};

export function Hero() {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [size, setSize] = useState("M");
  const [autoplay, setAutoplay] = useState(true);
  const sectionRef = useRef<HTMLElement>(null);
  const item = items[index];
  const p = item.product;

  const go = useCallback((next: number, manual = true) => {
    setIndex((next + items.length) % items.length);
    if (manual) setAutoplay(false);
  }, []);

  useEffect(() => {
    if (!autoplay || reduce) return;
    let elapsed = 0;
    const t = window.setInterval(() => {
      if (document.visibilityState !== "visible" || window.scrollY > window.innerHeight * 0.6) return;
      elapsed += 500;
      if (elapsed >= AUTOPLAY_MS) go(index + 1, false);
    }, 500);
    return () => window.clearInterval(t);
  }, [autoplay, reduce, index, go]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const el = document.activeElement;
      if (!sectionRef.current?.contains(el) || (el instanceof HTMLElement && el.getAttribute("role") === "application")) return;
      if (e.key === "ArrowRight") go(index + 1);
      if (e.key === "ArrowLeft") go(index - 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index, go]);

  const sizes = p.sizes.includes(size) ? size : p.sizes[Math.min(2, p.sizes.length - 1)];
  const nextTwo = [items[(index + 1) % items.length], items[(index + 2) % items.length]];

  return (
    <section
      ref={sectionRef}
      data-on-image
      aria-labelledby="hero-title"
      aria-roledescription="carousel"
      className="brand-gradient relative isolate overflow-hidden px-3 pb-6 pt-[92px] text-fg sm:px-5 md:pt-[104px] lg:h-[100svh] lg:min-h-[760px] lg:pb-8"
    >
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[var(--hero-shade,rgb(0_0_0/0.7))] to-transparent" />
        <div className="absolute left-[10%] top-[8%] h-[40vh] w-[40vw] rounded-full bg-brand-2/40 blur-[110px]" />
      </div>

      <div className="glass-dark relative mx-auto flex h-full max-w-[1560px] flex-col overflow-hidden rounded-[1.75rem] md:rounded-[2.25rem]">
        <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
          <AnimatePresence mode="sync">
            <motion.span
              key={item.word}
              initial={reduce ? false : { opacity: 0, x: 60 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -60 }}
              transition={{ duration: 1, ease: EASE }}
              className="absolute -bottom-[6%] left-[18%] select-none whitespace-nowrap font-display text-[30vw] font-black leading-none tracking-tighter text-white/[0.045] lg:text-[22vw]"
            >
              {item.word}
            </motion.span>
          </AnimatePresence>
          <div className="absolute left-1/2 top-1/2 h-[70%] w-[46%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand/30 blur-[90px]" />
        </div>

        <div className="relative grid flex-1 grid-cols-1 gap-6 p-5 md:p-8 lg:grid-cols-[76px_100px_minmax(0,1.15fr)_minmax(0,1.05fr)_minmax(290px,0.85fr)] lg:gap-0 lg:px-9 lg:py-7 xl:grid-cols-[88px_130px_minmax(0,1.15fr)_minmax(0,1.15fr)_minmax(320px,0.85fr)]">
          <div className="order-3 flex items-center gap-3 lg:order-none lg:flex-col lg:items-start lg:justify-between lg:gap-0">
            <div className="flex gap-3 lg:flex-col lg:gap-4" role="tablist" aria-label="Featured jackets">
              {items.map((it, i) => (
                <button
                  key={it.slug}
                  type="button"
                  role="tab"
                  aria-selected={i === index}
                  aria-label={`Show ${it.product.name}`}
                  onClick={() => go(i)}
                  className="group flex flex-col items-start gap-1.5"
                >
                  <span className={cn("text-[11px] font-semibold tabular-nums transition-colors", i === index ? "text-white" : "text-white/45")}>
                    0{i + 1}
                  </span>
                  <span
                    className={cn(
                      "relative block size-14 overflow-hidden rounded-xl border transition-all duration-500 [@media(min-height:860px)]:lg:size-16",
                      i === index ? "border-white/80 bg-white/15 shadow-[0_0_0_4px_rgb(255_255_255/0.08)]" : "border-white/10 bg-white/5 opacity-60 group-hover:opacity-100"
                    )}
                  >
                    <Image src={asset(it.product.images[0].src)} alt="" fill sizes="64px" className="object-contain p-1" />
                  </span>
                </button>
              ))}
            </div>
            <div className="hidden lg:block">
              <p className="text-[10px] font-semibold uppercase leading-relaxed tracking-[0.18em] text-white/70">
                Winter
                <br />
                2026
                <br />
                Edit
              </p>
              <span className="mt-5 block h-px w-12 bg-white/30" />
            </div>
            <SocialLinks className="hidden flex-col [@media(min-height:880px)]:lg:flex" itemClassName="size-9 border-white/15 bg-white/5" />
          </div>

          <div className="pointer-events-none hidden select-none items-center justify-center lg:flex" aria-hidden>
            <AnimatePresence mode="wait">
              <motion.div key={item.word} exit={{ opacity: 0, filter: "blur(10px)" }} transition={{ duration: 0.35 }}>
                <VerticalType
                  text={item.word}
                  delay={0.15}
                  className="font-display text-[clamp(5rem,8.4vh,7.6rem)] font-black leading-[0.82] tracking-[-0.02em] text-white"
                />
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="order-2 flex flex-col justify-center lg:order-none lg:pr-6">
            <motion.p
              initial={reduce ? false : { opacity: 0, letterSpacing: "0.9em" }}
              animate={{ opacity: 1, letterSpacing: "0.5em" }}
              transition={{ duration: 1.4, delay: 0.4, ease: EASE }}
              className="mb-5 text-[10px] font-medium uppercase text-white/75"
            >
              {siteConfig.currentCollection}
            </motion.p>
            <h1 id="hero-title" className="font-display text-[clamp(2.5rem,4.1vw,4.6rem)] font-black uppercase leading-[0.9] tracking-[-0.02em]">
              <MaskLines lines={["Winter,", "Redefined."]} delay={0.5} lineClassName="[&:last-child]:text-white" />
            </h1>
            <motion.p
              initial={reduce ? false : { opacity: 0, y: 12, filter: "blur(8px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 1, delay: 0.9, ease: EASE }}
              className="mt-5 max-w-xs text-[15px] leading-relaxed text-white/75"
            >
              Discover the art of modern winter fashion.
            </motion.p>
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 1.1, ease: EASE }}
              className="mt-8 flex flex-col items-start gap-5"
            >
              <Magnetic>
                <Link
                  href="/collections/winter/"
                  className="group inline-flex h-13 items-center gap-3 rounded-full bg-white px-7 py-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-brand-deep shadow-[0_14px_40px_-12px_rgb(255_255_255/0.6)] transition-transform duration-500 hover:-translate-y-0.5"
                >
                  Explore Collection
                  <ArrowUpRight className="size-4 transition-transform duration-500 group-hover:rotate-45" aria-hidden />
                </Link>
              </Magnetic>
              <Link href="/about/" className="group inline-flex items-center gap-4">
                <span className="relative inline-flex size-14 items-center justify-center rounded-full border-2 border-brand bg-black/20 text-white shadow-[0_0_30px_-4px_var(--brand)] transition-transform duration-500 group-hover:scale-110">
                  <Play className="size-4 translate-x-[1px] fill-current" aria-hidden />
                </span>
                <span className="text-[12px] font-semibold uppercase leading-tight tracking-[0.12em]">
                  Discover
                  <br />
                  Our Story
                </span>
              </Link>
            </motion.div>
          </div>

          <div className="relative order-1 -mx-2 h-[46svh] min-h-[340px] lg:order-none lg:mx-0 lg:h-auto">
            <AnimatePresence mode="sync">
              <motion.div
                key={item.slug}
                className="absolute inset-0"
                initial={reduce ? false : { opacity: 0, y: 60, scale: 0.92, filter: "blur(18px)" }}
                animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: -30, scale: 1.04, filter: "blur(18px)" }}
                transition={{ duration: 0.9, ease: EASE }}
              >
                <ModelViewer
                  variant="hero"
                  src={p.model}
                  fallbackSrc={item.fallback}
                  fallbackAlt={`${p.name} in ${p.colour.name} on a wooden hanger`}
                  priorityFallback={index === 0}
                />
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="order-4 flex flex-col justify-center gap-4 lg:order-none lg:pl-6">
            <AnimatePresence mode="wait">
              <motion.div key={item.slug} className="flex flex-col gap-4 [@media(min-height:900px)]:gap-5" initial="initial" animate="animate" exit="exit" transition={{ staggerChildren: 0.06 }}>
                <motion.div variants={blurIn} transition={{ duration: 0.6, ease: EASE }} className="flex items-center justify-between gap-4">
                  <span className="rounded-full border border-brand-2/70 bg-brand/15 px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-white">
                    {p.isNew ? "New Arrival" : p.bestSeller ? "Best Seller" : "Winter 2026"}
                  </span>
                  <span className="text-[10px] uppercase tracking-[0.22em] text-white/60">0{index + 1} / 0{items.length}</span>
                </motion.div>
                <div>
                  <p className="mb-2 text-[10px] font-medium uppercase tracking-[0.4em] text-white/60">{item.eyebrow}</p>
                  <h2 className="font-display text-[clamp(1.9rem,2.6vw,2.6rem)] font-extrabold uppercase leading-[0.95] tracking-tight">
                    <SplitChars text={item.headline[0]} stagger={0.03} />
                    <br />
                    <SplitChars text={item.headline[1]} delay={0.15} stagger={0.03} />
                  </h2>
                  <motion.p variants={blurIn} transition={{ duration: 0.6, ease: EASE }} className="mt-3 text-sm leading-relaxed text-white/70">
                    {item.blurb}
                  </motion.p>
                </div>
                <motion.div variants={blurIn} transition={{ duration: 0.6, ease: EASE }}>
                  <p className="mb-3 text-xs text-white/80">
                    Colour: <span className="font-semibold text-white">{p.colour.name}</span>
                  </p>
                  <div className="flex gap-3" role="group" aria-label="Choose colourway">
                    {items.map((it, i) => (
                      <button
                        key={it.slug}
                        type="button"
                        onClick={() => go(i)}
                        aria-label={`${it.product.colour.name} — ${it.product.name}`}
                        aria-pressed={i === index}
                        className={cn(
                          "size-8 rounded-full border-2 transition-all duration-300",
                          i === index ? "scale-110 border-white ring-2 ring-white/30 ring-offset-2 ring-offset-transparent" : "border-white/20 hover:border-white/60"
                        )}
                        style={{ background: it.product.colour.hex }}
                      />
                    ))}
                  </div>
                </motion.div>
                <motion.div variants={blurIn} transition={{ duration: 0.6, ease: EASE }}>
                  <p className="mb-3 text-xs text-white/80">Size:</p>
                  <div className="flex gap-1.5" role="radiogroup" aria-label="Size">
                    {p.sizes.map((s) => (
                      <button
                        key={s}
                        type="button"
                        role="radio"
                        aria-checked={sizes === s}
                        onClick={() => setSize(s)}
                        className={cn(
                          "h-9 min-w-0 flex-1 rounded-lg border px-1 text-xs font-semibold transition-colors",
                          sizes === s ? "border-white bg-white/15 text-white" : "border-white/20 text-white/75 hover:border-white/50"
                        )}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </motion.div>
                <motion.div variants={blurIn} transition={{ duration: 0.6, ease: EASE }} className="flex items-center gap-3">
                  <Link
                    href={`/contact/?product=${p.slug}`}
                    className="group inline-flex h-13 flex-1 items-center justify-center gap-3 rounded-full bg-brand py-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-brand-fg shadow-[0_12px_40px_-12px_var(--brand)] transition-transform duration-500 hover:-translate-y-0.5"
                  >
                    <Send className="size-4" aria-hidden />
                    Enquire · {sizes}
                  </Link>
                  <Link
                    href={`/products/${p.slug}/`}
                    aria-label={`View ${p.name} details`}
                    className="inline-flex size-13 shrink-0 items-center justify-center rounded-full border border-white/25 bg-white/5 p-4 text-white transition-colors hover:bg-white hover:text-black"
                  >
                    <ArrowUpRight className="size-5" aria-hidden />
                  </Link>
                </motion.div>
                <motion.ul variants={blurIn} transition={{ duration: 0.6, ease: EASE }} className="grid grid-cols-3 gap-3 lg:hidden [@media(min-height:860px)]:lg:grid">
                  {features.map(({ icon: Icon, label }) => (
                    <li key={label[0]} className="text-[11px] leading-tight text-white/75">
                      <Icon className="mb-2 size-6 stroke-[1.25] text-white/90" aria-hidden />
                      {label[0]}
                      <br />
                      {label[1]}
                    </li>
                  ))}
                </motion.ul>
                <motion.div variants={blurIn} transition={{ duration: 0.6, ease: EASE }} className="hidden grid-cols-2 gap-3 [@media(min-height:1000px)]:xl:grid">
                  {nextTwo.map((n, i) => (
                    <button
                      key={n.slug}
                      type="button"
                      onClick={() => go(items.indexOf(n))}
                      aria-label={`Show ${n.product.name}`}
                      className="group relative aspect-[5/4] overflow-hidden rounded-2xl border border-white/10 bg-white/[0.06] transition-colors hover:bg-white/10"
                    >
                      <Image src={asset(n.product.images[1].src)} alt="" fill sizes="160px" className="object-contain p-2 transition-transform duration-700 group-hover:scale-110" />
                      {i === 0 && (
                        <span className="absolute bottom-2.5 right-2.5 inline-flex size-8 items-center justify-center rounded-full bg-white text-black">
                          <ArrowRight className="size-4" aria-hidden />
                        </span>
                      )}
                    </button>
                  ))}
                </motion.div>
              </motion.div>
            </AnimatePresence>

            <div className="flex items-center gap-4 pt-1">
              <span className="text-xs text-white/75">Next item</span>
              <span className="relative h-px flex-1 overflow-hidden bg-white/20">
                <motion.span
                  key={`${index}-${autoplay}`}
                  className="absolute inset-y-0 left-0 bg-white"
                  initial={{ width: autoplay && !reduce ? "0%" : "100%" }}
                  animate={{ width: "100%" }}
                  transition={{ duration: autoplay && !reduce ? AUTOPLAY_MS / 1000 : 0, ease: "linear" }}
                />
              </span>
              <span className="text-xs tabular-nums text-white">
                0{index + 1}
                <span className="text-white/45"> / 0{items.length}</span>
              </span>
              <button type="button" onClick={() => go(index - 1)} aria-label="Previous jacket" className="inline-flex size-11 items-center justify-center rounded-full border border-white/30 transition-colors hover:bg-white hover:text-black">
                <ArrowLeft className="size-4" aria-hidden />
              </button>
              <button type="button" onClick={() => go(index + 1)} aria-label="Next jacket" className="inline-flex size-11 items-center justify-center rounded-full border border-white/30 transition-colors hover:bg-white hover:text-black">
                <ArrowRight className="size-4" aria-hidden />
              </button>
            </div>
          </div>
        </div>
        <p className="sr-only" aria-live="polite">
          Showing {p.name}, item {index + 1} of {items.length}
        </p>
      </div>
    </section>
  );
}

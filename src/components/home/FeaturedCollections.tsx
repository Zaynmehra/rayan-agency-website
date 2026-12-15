"use client";

import Link from "next/link";
import Image from "next/image";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { collections } from "@/data/collections";
import { getProductsBySeason } from "@/data/products";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { asset, cn } from "@/lib/utils";

function Panel({ season, index }: { season: "winter" | "summer"; index: number }) {
  const c = collections[season];
  const ref = useRef<HTMLAnchorElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : ["-8%", "8%"]);
  const count = getProductsBySeason(season).length;

  return (
    <Link
      ref={ref}
      href={`/collections/${season}/`}
      className={cn("group relative block overflow-hidden rounded-[2rem] md:rounded-[2.5rem]", index === 1 && "md:mt-24")}
      aria-label={`Explore the ${c.name}`}
    >
      <div className="relative aspect-[4/5] overflow-hidden md:aspect-[3/4]">
        <motion.div style={{ y }} className="absolute -inset-y-[10%] inset-x-0">
          <Image
            src={asset(c.editorial[0].src)}
            alt={c.editorial[0].alt}
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover transition-transform duration-[1.6s] ease-luxe group-hover:scale-[1.05]"
          />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-6 p-6 text-white md:p-10">
          <div>
            <p className="mb-3 text-[10px] uppercase tracking-[0.35em] text-white/70">
              {c.eyebrow} · {count} pieces
            </p>
            <h3 className="display text-[clamp(2.6rem,5vw,4.6rem)]">{c.title}</h3>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-white/75">{c.description}</p>
          </div>
          <span className="inline-flex size-14 shrink-0 items-center justify-center rounded-full border border-white/40 transition-all duration-700 ease-luxe group-hover:rotate-45 group-hover:bg-white group-hover:text-black">
            <ArrowUpRight className="size-5" aria-hidden />
          </span>
        </div>
      </div>
    </Link>
  );
}

export function FeaturedCollections() {
  return (
    <section aria-labelledby="collections-heading" className="container-x py-24 md:py-36">
      <SectionHeading
        eyebrow="Featured collections"
        title={
          <span id="collections-heading">
            Two seasons. <span className="italic">One point of view.</span>
          </span>
        }
        description="From sculpted down outerwear to sun-washed linen — every RAYAN piece is designed with the same obsession for proportion, material and longevity."
      />
      <div className="mt-14 grid gap-6 md:mt-20 md:grid-cols-2 md:gap-8">
        <Panel season="winter" index={0} />
        <Panel season="summer" index={1} />
      </div>
    </section>
  );
}

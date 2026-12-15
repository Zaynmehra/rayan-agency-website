"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { ButtonLink } from "@/components/ui/Button";
import { asset } from "@/lib/utils";

export function FeaturedCampaign() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 0.5], reduce ? [1, 1] : [0.88, 1]);
  const radius = useTransform(scrollYProgress, [0, 0.5], reduce ? ["0px", "0px"] : ["48px", "0px"]);
  const imgY = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : ["-10%", "10%"]);

  return (
    <section ref={ref} aria-labelledby="campaign-heading" className="relative">
      <motion.div style={{ scale, borderRadius: radius }} className="relative h-[92svh] min-h-[560px] overflow-hidden bg-neutral-950">
        <motion.div style={{ y: imgY }} className="absolute -inset-y-[12%] inset-x-0">
          <Image
            src={asset("/images/campaigns/campaign-winter-2026.webp")}
            alt="RAYAN Winter 2026 campaign — three mannequins in hooded and quilted jackets under falling snow"
            fill
            sizes="100vw"
            className="object-cover"
          />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/30" />
        <div className="container-x relative flex h-full flex-col justify-between py-12 text-white md:py-16">
          <div className="flex items-start justify-between text-[10px] uppercase tracking-[0.35em] text-white/70">
            <span>Campaign</span>
            <span>Winter 2026 — Chapter I</span>
          </div>
          <div className="grid items-end gap-8 md:grid-cols-12">
            <div className="md:col-span-8">
              <p className="mb-5 text-[10px] uppercase tracking-[0.35em] text-white/70">Featured campaign</p>
              <h2 id="campaign-heading" className="display text-[clamp(3rem,8vw,8rem)] leading-[0.88]">
                Into the <span className="italic">white silence.</span>
              </h2>
            </div>
            <div className="md:col-span-4">
              <p className="text-sm leading-relaxed text-white/80 md:text-base">
                Shot in a single snowfall, Chapter I explores the meeting point of protection and poise — sculpted hoods, quiet tones and the stillness of a winter night.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <ButtonLink href="/collections/winter/" variant="light" icon>
                  Explore the campaign
                </ButtonLink>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

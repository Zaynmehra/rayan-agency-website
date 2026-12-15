"use client";

import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Box, ImageIcon } from "lucide-react";
import type { Product } from "@/types";
import { ModelViewer } from "@/components/three/ModelViewer";
import { asset, cn } from "@/lib/utils";

export function ProductGallery({ product }: { product: Product }) {
  const [view, setView] = useState<"3d" | number>(0);
  const [zoom, setZoom] = useState<{ x: number; y: number } | null>(null);
  const has3D = !!product.model;
  const summer = product.season === "summer";
  const stageClass = summer ? "summer-stage" : "stage";

  return (
    <div className="flex flex-col-reverse gap-4 lg:flex-row lg:gap-5">
      <div className="no-scrollbar flex gap-3 overflow-x-auto lg:w-24 lg:flex-col lg:overflow-visible" role="tablist" aria-label="Product views">
        {product.images.map((img, i) => (
          <button
            key={img.src}
            type="button"
            role="tab"
            aria-selected={view === i}
            aria-label={`${img.label} view`}
            onClick={() => setView(i)}
            className={cn(
              "relative aspect-[4/5] w-20 shrink-0 overflow-hidden rounded-xl border transition-colors lg:w-full",
              stageClass,
              view === i ? "border-fg" : "border-transparent opacity-70 hover:opacity-100"
            )}
          >
            <Image src={asset(img.src)} alt="" fill sizes="96px" className="object-contain p-1.5" />
          </button>
        ))}
        {has3D && (
          <button
            type="button"
            role="tab"
            aria-selected={view === "3d"}
            onClick={() => setView("3d")}
            className={cn(
              "flex aspect-[4/5] w-20 shrink-0 flex-col items-center justify-center gap-1.5 rounded-xl border text-[10px] uppercase tracking-[0.2em] transition-colors lg:w-full",
              view === "3d" ? "border-fg bg-fg text-bg" : "border-line text-fg/75 hover:text-fg"
            )}
          >
            <Box className="size-5" aria-hidden />
            3D
          </button>
        )}
      </div>

      <div className={cn("relative aspect-[4/5] flex-1 overflow-hidden rounded-[2rem]", stageClass)}>
        <AnimatePresence mode="wait">
          {view === "3d" && has3D ? (
            <motion.div key="3d" className="absolute inset-0" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.5 }}>
              <ModelViewer src={product.model} fallbackSrc={product.images[0].src} fallbackAlt={product.images[0].alt} variant="product" />
            </motion.div>
          ) : (
            <motion.div
              key={String(view)}
              className="absolute inset-0 cursor-zoom-in"
              initial={{ opacity: 0, scale: 1.02 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              onPointerMove={(e) => {
                if (e.pointerType !== "mouse") return;
                const r = e.currentTarget.getBoundingClientRect();
                setZoom({ x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100 });
              }}
              onPointerLeave={() => setZoom(null)}
            >
              <Image
                src={asset(product.images[typeof view === "number" ? view : 0].src)}
                alt={product.images[typeof view === "number" ? view : 0].alt}
                fill
                priority
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-contain p-[5%] transition-transform duration-500 ease-out"
                style={zoom ? { transform: "scale(1.8)", transformOrigin: `${zoom.x}% ${zoom.y}%` } : undefined}
              />
            </motion.div>
          )}
        </AnimatePresence>
        {view !== "3d" && has3D && (
          <button
            type="button"
            onClick={() => setView("3d")}
            className="absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-full border border-line bg-bg/70 px-4 py-2.5 text-[10px] font-medium uppercase tracking-[0.22em] text-fg backdrop-blur-md transition-colors hover:bg-fg hover:text-bg"
          >
            <Box className="size-4" aria-hidden /> View in 3D
          </button>
        )}
        {view === "3d" && (
          <button
            type="button"
            onClick={() => setView(0)}
            className="absolute bottom-4 left-4 z-10 inline-flex items-center gap-2 rounded-full border border-line bg-bg/70 px-4 py-2.5 text-[10px] font-medium uppercase tracking-[0.22em] text-fg backdrop-blur-md transition-colors hover:bg-fg hover:text-bg"
          >
            <ImageIcon className="size-4" aria-hidden /> Photos
          </button>
        )}
      </div>
    </div>
  );
}

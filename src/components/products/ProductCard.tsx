import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import type { Product } from "@/types";
import { categoryLabels } from "@/data/products";
import { asset, cn } from "@/lib/utils";

export function ProductCard({ product, priority = false, className, tone = "auto" }: { product: Product; priority?: boolean; className?: string; tone?: "auto" | "summer" }) {
  const [primary, secondary] = product.images;
  return (
    <Link
      href={`/products/${product.slug}/`}
      className={cn("group block focus-visible:outline-offset-8", className)}
      aria-label={`${product.name} — ${product.colour.name}`}
    >
      <div
        className={cn(
          "relative aspect-[4/5] overflow-hidden rounded-[1.75rem] transition-[border-radius] duration-700 ease-luxe group-hover:rounded-[1rem]",
          tone === "summer" ? "summer-stage" : "stage"
        )}
      >
        <Image
          src={asset(primary.src)}
          alt={primary.alt}
          fill
          priority={priority}
          sizes="(min-width: 1280px) 25vw, (min-width: 768px) 33vw, 50vw"
          className="object-contain p-[6%] transition-[transform,opacity] duration-[1.1s] ease-luxe group-hover:scale-[1.06] group-hover:opacity-0"
        />
        {secondary && (
          <Image
            src={asset(secondary.src)}
            alt=""
            aria-hidden
            fill
            sizes="(min-width: 1280px) 25vw, (min-width: 768px) 33vw, 50vw"
            className="scale-[0.98] object-contain p-[6%] opacity-0 transition-[transform,opacity] duration-[1.1s] ease-luxe group-hover:scale-[1.08] group-hover:opacity-100"
          />
        )}
        <div className="absolute left-4 top-4 flex flex-wrap gap-1.5">
          {product.isNew && (
            <span className="rounded-full bg-brand px-3 py-1 text-[9px] font-semibold uppercase tracking-[0.22em] text-brand-fg">New</span>
          )}
          {product.bestSeller && (
            <span className="glass rounded-full px-3 py-1 text-[9px] font-medium uppercase tracking-[0.22em] text-fg">
              Best seller
            </span>
          )}
        </div>
        <span className="absolute bottom-4 right-4 inline-flex size-11 translate-y-3 items-center justify-center glass-strong rounded-full text-fg opacity-0 transition-all duration-700 ease-luxe group-hover:translate-y-0 group-hover:opacity-100">
          <ArrowUpRight className="size-4" aria-hidden />
        </span>
      </div>
      <div className="mt-5 flex items-start justify-between gap-4 px-1">
        <div>
          <h3 className="font-display text-[1.05rem] font-semibold leading-tight tracking-tight md:text-[1.2rem]">{product.name}</h3>
          <p className="mt-1 text-xs uppercase tracking-[0.18em] text-muted">{categoryLabels[product.category]}</p>
        </div>
        <span className="mt-2 flex shrink-0 items-center gap-2 text-xs text-muted">
          <span className="size-3 rounded-full border border-line" style={{ background: product.colour.hex }} aria-hidden />
          <span className="hidden sm:inline">{product.colour.name}</span>
        </span>
      </div>
    </Link>
  );
}

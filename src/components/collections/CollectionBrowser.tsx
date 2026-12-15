"use client";

import { useMemo, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import type { Category, Season } from "@/types";
import { categoryLabels, getCategories, products } from "@/data/products";
import { ProductCard } from "@/components/products/ProductCard";
import { cn } from "@/lib/utils";

type SeasonFilter = Season | "all";

const seasonTabs: { id: SeasonFilter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "winter", label: "Winter" },
  { id: "summer", label: "Summer" },
];

function isCategory(v: string | null): v is Category {
  return !!v && v in categoryLabels;
}

export function CollectionBrowser({ lockedSeason }: { lockedSeason?: Season }) {
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const initialCategory = params.get("category");
  const initialSeason = params.get("season");
  const [season, setSeason] = useState<SeasonFilter>(
    lockedSeason ?? (initialSeason === "winter" || initialSeason === "summer" ? initialSeason : "all")
  );
  const [category, setCategory] = useState<Category | "all">(isCategory(initialCategory) ? initialCategory : "all");

  const categories = useMemo(() => getCategories(season === "all" ? undefined : season), [season]);
  const effectiveCategory = category !== "all" && categories.includes(category) ? category : "all";

  const filtered = useMemo(
    () =>
      products.filter(
        (p) => (season === "all" || p.season === season) && (effectiveCategory === "all" || p.category === effectiveCategory)
      ),
    [season, effectiveCategory]
  );

  const syncUrl = (s: SeasonFilter, c: Category | "all") => {
    const q = new URLSearchParams();
    if (!lockedSeason && s !== "all") q.set("season", s);
    if (c !== "all") q.set("category", c);
    const qs = q.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  };

  return (
    <div>
      <div className="glass-strong sticky top-[84px] z-30 mb-10 rounded-[1.75rem] px-4 py-3 md:mb-14 md:rounded-full md:px-5">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          {!lockedSeason && (
            <div role="tablist" aria-label="Season" className="inline-flex w-fit rounded-full border border-line p-1">
              {seasonTabs.map((t) => (
                <button
                  key={t.id}
                  role="tab"
                  type="button"
                  aria-selected={season === t.id}
                  onClick={() => {
                    setSeason(t.id);
                    syncUrl(t.id, effectiveCategory);
                  }}
                  className={cn(
                    "relative rounded-full px-5 py-2 text-[11px] font-medium uppercase tracking-[0.22em] transition-colors",
                    season === t.id ? "text-bg" : "text-fg/70 hover:text-fg"
                  )}
                >
                  {season === t.id && (
                    <motion.span layoutId="season-pill" className="absolute inset-0 rounded-full bg-fg" transition={{ type: "spring", stiffness: 380, damping: 32 }} />
                  )}
                  <span className="relative">{t.label}</span>
                </button>
              ))}
            </div>
          )}
          <div className="no-scrollbar -mx-1 flex min-w-0 gap-2 overflow-x-auto px-1" role="group" aria-label="Filter by category">
            {(["all", ...categories] as const).map((c) => (
              <button
                key={c}
                type="button"
                aria-pressed={effectiveCategory === c}
                onClick={() => {
                  setCategory(c);
                  syncUrl(season, c);
                }}
                className={cn(
                  "shrink-0 rounded-full border px-4 py-2 text-[11px] uppercase tracking-[0.18em] transition-colors duration-300",
                  effectiveCategory === c ? "border-fg bg-fg text-bg" : "border-line text-fg/75 hover:border-fg/40 hover:text-fg"
                )}
              >
                {c === "all" ? "All pieces" : categoryLabels[c]}
              </button>
            ))}
          </div>
          <p className="shrink-0 whitespace-nowrap text-xs text-muted md:ml-auto md:pl-6" aria-live="polite">
            {filtered.length} {filtered.length === 1 ? "piece" : "pieces"}
          </p>
        </div>
      </div>

      <motion.ul layout className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 md:gap-x-6 md:gap-y-14 xl:grid-cols-4">
        <AnimatePresence mode="popLayout">
          {filtered.map((p, i) => (
            <motion.li
              layout
              key={p.slug}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.6, delay: Math.min(i * 0.04, 0.3), ease: [0.22, 1, 0.36, 1] }}
            >
              <ProductCard product={p} priority={i < 2} tone={p.season === "summer" ? "summer" : "auto"} />
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
      {filtered.length === 0 && <p className="py-20 text-center text-muted">No pieces match this filter yet.</p>}
    </div>
  );
}

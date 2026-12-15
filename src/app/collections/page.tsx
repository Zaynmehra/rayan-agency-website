import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import Image from "next/image";
import { PageHero } from "@/components/layout/PageHero";
import { CollectionBrowser } from "@/components/collections/CollectionBrowser";
import { ProductGrid } from "@/components/products/ProductGrid";
import { collections, seasons } from "@/data/collections";
import { products } from "@/data/products";
import { Reveal } from "@/components/animations/Reveal";
import { asset } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Collections",
  description: "Explore every RAYAN AGENCY collection — premium winter puffers, parkas and hooded jackets alongside refined summer linen, shirts and lightweight layers.",
  alternates: { canonical: "/collections/" },
  openGraph: { title: "Collections — RAYAN AGENCY", url: "/collections/" },
};

export default function CollectionsPage() {
  return (
    <>
      <PageHero
        eyebrow="Collections · Winter & Summer 2026"
        title="The"
        italic="Collections."
        description="Browse the complete RAYAN AGENCY wardrobe. Filter by season or category, then open any piece for full details and enquiries."
      >
        <div className="mt-12 grid gap-4 sm:grid-cols-2 md:mt-16 md:max-w-3xl">
          {seasons.map((s, i) => (
            <Reveal key={s} delay={0.2 + i * 0.1}>
              <Link href={`/collections/${s}/`} className="group flex items-center gap-5 rounded-2xl border border-line bg-bg/40 p-3 pr-6 backdrop-blur transition-colors hover:border-fg/40">
                <span className="relative size-20 shrink-0 overflow-hidden rounded-xl">
                  <Image src={asset(collections[s].editorial[0].src)} alt="" fill sizes="80px" className="object-cover transition-transform duration-700 group-hover:scale-110" />
                </span>
                <span>
                  <span className="block font-display text-xl font-semibold tracking-tight">{collections[s].title}</span>
                  <span className="text-xs uppercase tracking-[0.2em] text-muted">{collections[s].eyebrow}</span>
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </PageHero>
      <section aria-label="All products" className="container-x pb-28 pt-4 md:pb-36">
        <Suspense fallback={<ProductGrid products={products} />}>
          <CollectionBrowser />
        </Suspense>
      </section>
    </>
  );
}

"use client";

import Link from "next/link";
import { useState } from "react";
import { Ruler, Send } from "lucide-react";
import type { Product } from "@/types";
import { categoryLabels } from "@/data/products";
import { collections } from "@/data/collections";
import { buildWhatsAppLink, productWhatsAppMessage } from "@/lib/enquiry";
import { Accordion } from "@/components/ui/Accordion";
import { Drawer } from "@/components/ui/Drawer";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { WhatsAppIcon } from "@/components/ui/SocialIcons";
import { Magnetic } from "@/components/animations/Magnetic";
import { cn } from "@/lib/utils";

export function ProductInfo({ product }: { product: Product }) {
  const [size, setSize] = useState<string>("");
  const [open, setOpen] = useState(false);
  const collection = collections[product.season];

  return (
    <div className="lg:sticky lg:top-28">
      <nav aria-label="Breadcrumb" className="mb-8 text-[11px] uppercase tracking-[0.2em] text-muted">
        <ol className="flex flex-wrap items-center gap-2">
          <li>
            <Link href="/collections/" className="hover:text-fg">
              Collections
            </Link>
          </li>
          <li aria-hidden>/</li>
          <li>
            <Link href={`/collections/${product.season}/`} className="hover:text-fg">
              {collection.title}
            </Link>
          </li>
          <li aria-hidden>/</li>
          <li aria-current="page" className="text-fg/80">
            {product.name}
          </li>
        </ol>
      </nav>

      <div className="flex flex-wrap items-center gap-2">
        <span className="eyebrow">{categoryLabels[product.category]}</span>
        {product.isNew && <span className="rounded-full bg-fg px-2.5 py-0.5 text-[9px] uppercase tracking-[0.2em] text-bg">New</span>}
        {product.bestSeller && <span className="rounded-full border border-line px-2.5 py-0.5 text-[9px] uppercase tracking-[0.2em]">Best seller</span>}
      </div>
      <h1 className="display mt-4 text-[clamp(2.8rem,5.2vw,4.8rem)]">{product.name}</h1>
      <p className="mt-3 font-serif-accent text-2xl text-fg/70">{product.tagline}</p>
      <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-fg/80 md:text-base">{product.description}</p>

      <div className="mt-8 flex items-center gap-3 text-sm">
        <span className="size-6 rounded-full border border-line" style={{ background: product.colour.hex }} aria-hidden />
        <span>
          <span className="text-muted">Colour — </span>
          {product.colour.name}
        </span>
      </div>

      <fieldset className="mt-8">
        <div className="mb-4 flex items-center justify-between">
          <legend className="eyebrow">Available sizes</legend>
          <Link href="/information/#sizing" className="inline-flex items-center gap-1.5 text-xs text-muted underline-offset-4 hover:text-fg hover:underline">
            <Ruler className="size-3.5" aria-hidden /> Size guide
          </Link>
        </div>
        <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="Select a size">
          {product.sizes.map((s) => (
            <button
              key={s}
              type="button"
              role="radio"
              aria-checked={size === s}
              onClick={() => setSize(size === s ? "" : s)}
              className={cn(
                "h-12 min-w-14 rounded-full border px-4 text-sm transition-colors duration-300",
                size === s ? "border-fg bg-fg text-bg" : "border-line hover:border-fg/50"
              )}
            >
              {s}
            </button>
          ))}
        </div>
        <p className="mt-3 text-xs text-muted">{product.fit}</p>
      </fieldset>

      <div className="mt-10 flex flex-col gap-3 sm:flex-row">
        <Magnetic className="flex-1">
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="group inline-flex h-14 w-full items-center justify-center gap-3 rounded-full bg-fg px-8 text-[11px] font-medium uppercase tracking-[0.22em] text-bg transition-colors hover:bg-accent hover:text-accent-fg"
          >
            Enquire about this product
            <Send className="size-4 transition-transform duration-500 group-hover:translate-x-1" aria-hidden />
          </button>
        </Magnetic>
        <a
          href={buildWhatsAppLink(productWhatsAppMessage(product.name, size || undefined))}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-14 items-center justify-center gap-2 rounded-full border border-fg/30 px-7 text-[11px] font-medium uppercase tracking-[0.22em] transition-colors hover:border-fg hover:bg-fg hover:text-bg"
        >
          <WhatsAppIcon className="size-4" /> WhatsApp
        </a>
      </div>
      <p className="mt-4 text-xs text-muted">Price and availability on enquiry · Our team replies within one business day.</p>

      <Accordion
        className="mt-12"
        items={[
          {
            title: "Fabric & materials",
            content: (
              <dl className="space-y-3">
                {product.materials.map((m) => (
                  <div key={m.label} className="grid grid-cols-[110px_1fr] gap-4">
                    <dt className="text-muted">{m.label}</dt>
                    <dd>{m.value}</dd>
                  </div>
                ))}
              </dl>
            ),
          },
          {
            title: "Features & details",
            content: (
              <ul className="list-disc space-y-1.5 pl-5">
                {product.features.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
            ),
          },
          {
            title: "Care guide",
            content: (
              <>
                <ul className="list-disc space-y-1.5 pl-5">
                  {product.care.map((c) => (
                    <li key={c}>{c}</li>
                  ))}
                </ul>
                <Link href="/information/#care" className="mt-4 inline-block text-xs underline underline-offset-4">
                  Full fabric & care guide
                </Link>
              </>
            ),
          },
          {
            title: "Enquiries & delivery",
            content: (
              <p>
                RAYAN AGENCY works on an enquiry basis. Send us your preferred size and quantity and our team will confirm availability, pricing and delivery options personally.{" "}
                <Link href="/information/#shipping" className="underline underline-offset-4">
                  Read more
                </Link>
                .
              </p>
            ),
          },
        ]}
      />

      <Drawer open={open} onClose={() => setOpen(false)} title={`Enquiry — ${product.name}`}>
        <h2 className="display mb-2 text-4xl">Enquire about the {product.name}</h2>
        <p className="mb-8 text-sm text-muted">Tell us a little about what you need and we&apos;ll be in touch personally.</p>
        <EnquiryForm
          compact
          initial={{
            product: product.name,
            collection: product.season === "winter" ? "Winter" : "Summer",
            size,
            message: `I'm interested in the ${product.name} (${product.colour.name}). Please share availability and pricing.`,
          }}
        />
      </Drawer>
    </div>
  );
}

import Image from "next/image";
import Link from "next/link";
import type { Season } from "@/types";
import { collections } from "@/data/collections";
import { getProductsBySeason } from "@/data/products";
import { PageHero } from "@/components/layout/PageHero";
import { ProductGrid } from "@/components/products/ProductGrid";
import { ModelViewer } from "@/components/three/ModelViewer";
import { Reveal, Stagger, StaggerItem } from "@/components/animations/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { EnquiryCTA } from "@/components/home/EnquiryCTA";
import { asset, cn } from "@/lib/utils";

export function CollectionPage({ season }: { season: Season }) {
  const c = collections[season];
  const items = getProductsBySeason(season);
  const featured = items[0];
  const other = season === "winter" ? collections.summer : collections.winter;
  const summer = season === "summer";

  return (
    <div>
      <PageHero
        eyebrow={`${c.eyebrow} · ${items.length} pieces`}
        title={c.title.split(" ")[0]}
        italic={c.title.split(" ")[1]}
        description={c.description}
        image={{ src: c.heroImage, alt: c.heroAlt }}
      >
        <Reveal delay={0.5} className="mt-8 flex flex-wrap gap-3">
          <ButtonLink href="#pieces" variant="light" icon>
            Explore the pieces
          </ButtonLink>
          <ButtonLink href="/contact/" variant="outline" className="border-white/40 text-white hover:border-white hover:bg-white hover:text-neutral-950">
            Enquire
          </ButtonLink>
        </Reveal>
      </PageHero>

      <section aria-labelledby="story-heading" className={cn("py-24 md:py-36", summer ? "summer-tint" : "")}>
        <div className="container-x grid gap-14 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <p className="eyebrow mb-6">The story</p>
            <h2 id="story-heading" className="display text-[clamp(2.4rem,4.6vw,4.2rem)] text-balance">
              {summer ? (
                <>
                  Lightness, <span className="italic">by design.</span>
                </>
              ) : (
                <>
                  Protection, <span className="italic">without weight.</span>
                </>
              )}
            </h2>
            <p className={cn("mt-7 text-base leading-relaxed md:text-lg", "text-muted")}>{c.story}</p>
            <Stagger className="mt-12 space-y-6">
              {c.highlights.map((h) => (
                <StaggerItem key={h.title} className={cn("border-t pt-5", "border-line")}>
                  <h3 className="font-display text-xl font-semibold tracking-tight">{h.title}</h3>
                  <p className={cn("mt-1 text-sm", "text-muted")}>{h.text}</p>
                </StaggerItem>
              ))}
            </Stagger>
          </Reveal>
          <div className="grid grid-cols-2 gap-4 md:gap-6 lg:col-span-6 lg:col-start-7">
            {c.editorial.map((e, i) => (
              <Reveal key={e.src} delay={i * 0.15} className={cn(i === 1 && "mt-16 md:mt-28")}>
                <figure>
                  <div className="relative aspect-[3/4] overflow-hidden rounded-[1.5rem]">
                    <Image src={asset(e.src)} alt={e.alt} fill sizes="(min-width: 1024px) 25vw, 50vw" className="object-cover transition-transform duration-[1.6s] ease-luxe hover:scale-105" />
                  </div>
                  <figcaption className={cn("mt-3 text-xs uppercase tracking-[0.18em]", "text-muted")}>{e.caption}</figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {featured && (
        <section aria-labelledby="featured-heading" className={cn("relative overflow-hidden py-24 md:py-32", summer ? "summer-stage" : "stage")}>
          <div className="container-x grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <Reveal>
                <p className="eyebrow mb-5">Interactive presentation</p>
                <h2 id="featured-heading" className="display text-[clamp(2.4rem,4.4vw,4rem)]">{featured.name}</h2>
                <p className={cn("mt-5 text-base leading-relaxed", "text-muted")}>{featured.description}</p>
                <ul className={cn("mt-8 space-y-2 text-sm", "text-fg/80")}>
                  {featured.features.slice(0, 4).map((f) => (
                    <li key={f} className="flex gap-3">
                      <span className="mt-2 size-1 shrink-0 rounded-full bg-current" aria-hidden />
                      {f}
                    </li>
                  ))}
                </ul>
                <div className="mt-10 flex flex-wrap gap-3">
                  <ButtonLink href={`/products/${featured.slug}/`} icon>
                    Product details
                  </ButtonLink>
                </div>
              </Reveal>
            </div>
            <div className="relative h-[70svh] min-h-[460px] lg:col-span-7 lg:col-start-6 lg:h-[78svh]">
              <ModelViewer src={featured.model} fallbackSrc={featured.images[1].src} fallbackAlt={featured.images[1].alt} variant="product" />
            </div>
          </div>
        </section>
      )}

      <section id="pieces" aria-labelledby="pieces-heading" className="container-x scroll-mt-24 py-24 md:py-36">
        <SectionHeading
          eyebrow={c.name}
          title={<span id="pieces-heading">{summer ? "Summer gallery" : "The jacket gallery"}</span>}
          description={summer ? "Linen shirts, knitwear and featherweight layers for the warmest days." : "Puffers, parkas, hooded and quilted jackets — select any piece for 3D views, fabric details and sizing."}
        />
        <ProductGrid products={items} className="mt-14 md:mt-20" tone={summer ? "summer" : "auto"} />
      </section>

      <section aria-label={`Discover the ${other.name}`} className="container-x pb-8">
        <Link href={`/collections/${other.slug}/`} className="group relative block overflow-hidden rounded-[2rem]">
          <div className="relative h-[42svh] min-h-[320px]">
            <Image src={asset(other.heroImage)} alt={other.heroAlt} fill sizes="100vw" className="object-cover transition-transform duration-[1.6s] ease-luxe group-hover:scale-105" />
            <div className="absolute inset-0 bg-black/45 transition-colors duration-700 group-hover:bg-black/30" />
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white">
              <p className="text-[10px] uppercase tracking-[0.35em] text-white/75">Next season</p>
              <p className="display mt-3 text-[clamp(2.6rem,6vw,5.5rem)]">
                Discover <span className="italic">{other.title}</span>
              </p>
            </div>
          </div>
        </Link>
      </section>

      <EnquiryCTA />
    </div>
  );
}

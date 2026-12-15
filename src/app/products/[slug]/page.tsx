import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProduct, getRelatedProducts, products, categoryLabels } from "@/data/products";
import { collections } from "@/data/collections";
import { ProductGallery } from "@/components/products/ProductGallery";
import { ProductInfo } from "@/components/products/ProductInfo";
import { ProductGrid } from "@/components/products/ProductGrid";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { siteConfig } from "@/config/site";
import { absoluteUrl, asset } from "@/lib/utils";

export const dynamicParams = false;

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/products/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return {};
  const title = `${product.name} — ${product.colour.name}`;
  return {
    title,
    description: `${product.tagline} ${product.description.slice(0, 120)}…`,
    alternates: { canonical: `/products/${product.slug}/` },
    openGraph: {
      title: `${title} — ${siteConfig.name}`,
      description: product.tagline,
      url: `/products/${product.slug}/`,
      images: [{ url: asset(product.images[0].src), width: 1000, height: 1250, alt: product.images[0].alt }],
    },
  };
}

export default async function ProductPage({ params }: PageProps<"/products/[slug]">) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();
  const related = getRelatedProducts(product, 4);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    image: product.images.map((i) => absoluteUrl(asset(i.src))),
    brand: { "@type": "Brand", name: siteConfig.name },
    color: product.colour.name,
    category: categoryLabels[product.category],
    material: product.materials.map((m) => m.value).join("; "),
    url: absoluteUrl(`/products/${product.slug}/`),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <section className="container-x pb-20 pt-28 md:pb-28 md:pt-36">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <ProductGallery product={product} />
          </div>
          <div className="lg:col-span-5">
            <ProductInfo product={product} />
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section aria-labelledby="related-heading" className="border-t border-line bg-bg-elev py-24 md:py-32">
          <div className="container-x">
            <SectionHeading
              eyebrow="You may also like"
              title={<span id="related-heading">Related pieces</span>}
              action={
                <ButtonLink href={`/collections/${product.season}/`} variant="outline" icon>
                  {collections[product.season].name}
                </ButtonLink>
              }
            />
            <ProductGrid products={related} className="mt-14" />
          </div>
        </section>
      )}
    </>
  );
}

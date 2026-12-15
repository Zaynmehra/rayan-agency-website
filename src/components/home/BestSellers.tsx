import { getBestSellers } from "@/data/products";
import { ProductGrid } from "@/components/products/ProductGrid";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";

export function BestSellers() {
  const items = getBestSellers(8);
  return (
    <section aria-labelledby="bestsellers-heading" className="border-t border-line bg-bg-elev py-24 md:py-36">
      <div className="container-x">
        <SectionHeading
          eyebrow="Most wanted"
          title={<span id="bestsellers-heading">Best sellers</span>}
          description="The pieces our clients return to, season after season."
          action={
            <ButtonLink href="/collections/" variant="outline" icon>
              View all pieces
            </ButtonLink>
          }
        />
        <ProductGrid products={items} className="mt-14 md:mt-20" />
      </div>
    </section>
  );
}

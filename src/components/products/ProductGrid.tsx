import type { Product } from "@/types";
import { ProductCard } from "./ProductCard";
import { Stagger, StaggerItem } from "@/components/animations/Reveal";
import { cn } from "@/lib/utils";

export function ProductGrid({ products, className, tone }: { products: Product[]; className?: string; tone?: "auto" | "summer" }) {
  return (
    <Stagger className={cn("grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 md:gap-x-6 md:gap-y-14 xl:grid-cols-4", className)}>
      {products.map((p, i) => (
        <StaggerItem key={p.slug}>
          <ProductCard product={p} priority={i < 2} tone={tone} />
        </StaggerItem>
      ))}
    </Stagger>
  );
}

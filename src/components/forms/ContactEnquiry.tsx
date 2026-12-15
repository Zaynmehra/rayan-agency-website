"use client";

import { useSearchParams } from "next/navigation";
import { getProduct } from "@/data/products";
import { EnquiryForm } from "./EnquiryForm";

export function ContactEnquiry() {
  const params = useSearchParams();
  const slug = params.get("product");
  const product = slug ? getProduct(slug) : undefined;
  const collection = params.get("collection");
  return (
    <EnquiryForm
      key={product?.slug ?? collection ?? "default"}
      initial={{
        product: product?.name ?? "",
        collection: product ? (product.season === "winter" ? "Winter" : "Summer") : collection === "summer" ? "Summer" : collection === "winter" ? "Winter" : "",
      }}
    />
  );
}

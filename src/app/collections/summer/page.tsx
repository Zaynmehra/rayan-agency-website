import type { Metadata } from "next";
import { CollectionPage } from "@/components/collections/CollectionPage";
import { collections } from "@/data/collections";

const c = collections.summer;

export const metadata: Metadata = {
  title: "Summer Collection 2026",
  description: `${c.description} Discover linen shirts, knitwear and lightweight jackets from RAYAN AGENCY.`,
  alternates: { canonical: "/collections/summer/" },
  openGraph: {
    title: "Summer Collection 2026 — RAYAN AGENCY",
    description: c.description,
    url: "/collections/summer/",
  },
};

export default function SummerPage() {
  return <CollectionPage season="summer" />;
}

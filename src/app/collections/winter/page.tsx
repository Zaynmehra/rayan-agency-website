import type { Metadata } from "next";
import { CollectionPage } from "@/components/collections/CollectionPage";
import { collections } from "@/data/collections";

const c = collections.winter;

export const metadata: Metadata = {
  title: "Winter Collection 2026",
  description: `${c.description} Discover premium puffer jackets, parkas, hooded and quilted jackets from RAYAN AGENCY.`,
  alternates: { canonical: "/collections/winter/" },
  openGraph: {
    title: "Winter Collection 2026 — RAYAN AGENCY",
    description: c.description,
    url: "/collections/winter/",
  },
};

export default function WinterPage() {
  return <CollectionPage season="winter" />;
}

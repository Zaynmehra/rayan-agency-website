import type { MetadataRoute } from "next";
import { products } from "@/data/products";
import { absoluteUrl } from "@/lib/utils";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const pages: { path: string; priority: number; freq: "weekly" | "monthly" }[] = [
    { path: "/", priority: 1, freq: "weekly" },
    { path: "/collections/", priority: 0.9, freq: "weekly" },
    { path: "/collections/winter/", priority: 0.9, freq: "weekly" },
    { path: "/collections/summer/", priority: 0.8, freq: "weekly" },
    { path: "/about/", priority: 0.6, freq: "monthly" },
    { path: "/contact/", priority: 0.7, freq: "monthly" },
    { path: "/information/", priority: 0.5, freq: "monthly" },
  ];
  return [
    ...pages.map((p) => ({ url: absoluteUrl(p.path), lastModified: now, changeFrequency: p.freq, priority: p.priority })),
    ...products.map((p) => ({
      url: absoluteUrl(`/products/${p.slug}/`),
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}

import type { Metadata } from "next";
import { Hero } from "@/components/hero/Hero";
import { ScrollStory } from "@/components/animations/ScrollStory";
import { FeaturedCollections } from "@/components/home/FeaturedCollections";
import { BestSellers } from "@/components/home/BestSellers";
import { BrandPhilosophy } from "@/components/home/BrandPhilosophy";
import { FeaturedCampaign } from "@/components/home/FeaturedCampaign";
import { EnquiryCTA } from "@/components/home/EnquiryCTA";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: { absolute: `${siteConfig.name} — Winter, Redefined.` },
  description: siteConfig.description,
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <ScrollStory />
      <FeaturedCollections />
      <BestSellers />
      <BrandPhilosophy />
      <FeaturedCampaign />
      <EnquiryCTA />
    </>
  );
}

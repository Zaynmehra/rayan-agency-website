export type Season = "winter" | "summer";

export type Category =
  | "puffer"
  | "parka"
  | "hooded"
  | "casual"
  | "quilted"
  | "shirts"
  | "lightweight"
  | "knitwear";

export interface ProductImage {
  src: string;
  alt: string;
  label: string;
}

export interface Product {
  slug: string;
  name: string;
  season: Season;
  category: Category;
  tagline: string;
  description: string;
  colour: { name: string; hex: string };
  sizes: string[];
  fit: string;
  materials: { label: string; value: string }[];
  features: string[];
  care: string[];
  images: ProductImage[];
  model?: string;
  bestSeller?: boolean;
  isNew?: boolean;
}

export interface Collection {
  slug: Season;
  name: string;
  title: string;
  eyebrow: string;
  description: string;
  story: string;
  heroImage: string;
  heroAlt: string;
  editorial: { src: string; alt: string; caption: string }[];
  highlights: { title: string; text: string }[];
}

export type ThemeName = "violet" | "luxury" | "minimal" | "beige" | "midnight";
export type ThemeMode = "light" | "dark";

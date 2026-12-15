export interface ShowcaseItem {
  slug: string;
  word: string;
  eyebrow: string;
  headline: [string, string];
  blurb: string;
  fallback: string;
}

export const showcase: ShowcaseItem[] = [
  {
    slug: "aurora-puffer-jacket",
    word: "PUFFER",
    eyebrow: "Next generation down",
    headline: ["Aurora", "Puffer"],
    blurb: "Sculpted baffles, 700 fill power and a satin-finish recycled shell.",
    fallback: "/images/products/aurora-puffer-jacket/aurora-puffer-jacket-2.webp",
  },
  {
    slug: "nordic-hooded-parka",
    word: "PARKA",
    eyebrow: "Built for the commute",
    headline: ["Nordic", "Parka"],
    blurb: "Mid-thigh length, waxed cotton shell and a removable faux-fur hood.",
    fallback: "/images/products/nordic-hooded-parka/nordic-hooded-parka-2.webp",
  },
  {
    slug: "glacier-down-jacket",
    word: "DOWN",
    eyebrow: "Oversized warmth",
    headline: ["Glacier", "Down"],
    blurb: "Voluminous hooded down in a luminous winter-ivory shell.",
    fallback: "/images/products/glacier-down-jacket/glacier-down-jacket-2.webp",
  },
  {
    slug: "alpine-hooded-jacket",
    word: "HOODED",
    eyebrow: "Statement colour",
    headline: ["Alpine", "Hooded"],
    blurb: "Bordeaux baffles, an adjustable hood and PFC-free weather protection.",
    fallback: "/images/products/alpine-hooded-jacket/alpine-hooded-jacket-2.webp",
  },
];

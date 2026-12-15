import type { Collection, Season } from "@/types";

export const collections: Record<Season, Collection> = {
  winter: {
    slug: "winter",
    name: "Winter Collection",
    title: "Winter 2026",
    eyebrow: "The Cold Season Edit",
    description:
      "Down-filled puffers, longline parkas and refined everyday jackets — engineered for warmth, designed for the city.",
    story:
      "Winter 2026 began with a single question: how can outerwear feel both protective and weightless? The answer is a collection of sculpted volumes, quiet colour and precise construction — pieces that move from frozen mornings to late-night streets with equal composure.",
    heroImage: "/images/winter/winter-hero.webp",
    heroAlt: "Three mannequins wearing RAYAN winter jackets in a snowy grey studio",
    editorial: [
      { src: "/images/winter/winter-editorial-1.webp", alt: "Olive Nordic Hooded Parka on a mannequin in falling snow", caption: "Nordic Hooded Parka — Moss Olive" },
      { src: "/images/winter/winter-editorial-2.webp", alt: "Close view of the Frost Cropped Puffer in silver stone", caption: "Frost Cropped Puffer — Silver Stone" },
    ],
    highlights: [
      { title: "Responsible down", text: "RDS-certified down up to 750 fill power for exceptional warmth-to-weight." },
      { title: "Weather ready", text: "PFC-free water repellency and windproof membranes on technical pieces." },
      { title: "Built to last", text: "Reinforced seams, metal hardware and repair-friendly construction." },
    ],
  },
  summer: {
    slug: "summer",
    name: "Summer Collection",
    title: "Summer 2026",
    eyebrow: "The Light Season Edit",
    description:
      "European linen, breathable cotton and featherweight layers in sun-washed tones — made for long days and warm evenings.",
    story:
      "Our summer edit is an exercise in lightness. Natural fibres, relaxed cuts and a palette borrowed from the coast — sand, sky, sage and terracotta — come together for a wardrobe that breathes as easily as you do.",
    heroImage: "/images/summer/summer-hero.webp",
    heroAlt: "Three mannequins wearing RAYAN summer shirts and a windbreaker in warm sunlight",
    editorial: [
      { src: "/images/summer/summer-editorial-1.webp", alt: "Terracotta Solstice Overshirt on a mannequin against pale blue", caption: "Solstice Overshirt — Terracotta" },
      { src: "/images/summer/summer-editorial-2.webp", alt: "Close view of the Marina Knit Polo in deep navy", caption: "Marina Knit Polo — Deep Navy" },
    ],
    highlights: [
      { title: "Natural fibres", text: "European flax linen, organic cotton and fine cotton-silk knits." },
      { title: "Made to breathe", text: "Open weaves and unlined construction keep you cool." },
      { title: "Effortless palette", text: "Sun-washed tones designed to mix and match." },
    ],
  },
};

export const seasons: Season[] = ["winter", "summer"];

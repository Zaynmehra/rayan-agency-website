import type { Category, Product, ProductImage, Season } from "@/types";

const ANGLES = ["Front", "Three-quarter", "Back", "Detail"] as const;

function gallery(slug: string, name: string): ProductImage[] {
  return ANGLES.map((label, i) => ({
    src: `/images/products/${slug}/${slug}-${i + 1}.webp`,
    alt: `${name} — ${label.toLowerCase()} view`,
    label,
  }));
}

const OUTERWEAR_SIZES = ["XS", "S", "M", "L", "XL", "XXL"];
const SHIRT_SIZES = ["S", "M", "L", "XL", "XXL"];

const DOWN_CARE = [
  "Machine wash cold on a gentle cycle with a down-specific detergent.",
  "Tumble dry low with two clean tennis balls to restore loft.",
  "Do not dry clean, bleach or iron.",
  "Store uncompressed on a broad-shouldered hanger.",
];
const SHELL_CARE = [
  "Machine wash at 30°C with zips and fastenings closed.",
  "Line dry away from direct heat.",
  "Reapply a DWR treatment after several washes to maintain water repellency.",
  "Do not bleach. Cool iron on reverse if needed.",
];
const LINEN_CARE = [
  "Machine wash at 30°C or hand wash.",
  "Dry flat or line dry in shade to preserve colour.",
  "Iron on medium heat while slightly damp for a crisp finish.",
  "Natural creasing is part of the fabric's character.",
];

type ProductInput = Omit<Product, "images"> & { images?: ProductImage[] };

function define(p: ProductInput): Product {
  return {
    ...p,
    images: p.images ?? gallery(p.slug, p.name),
    model: p.model ?? `/models/products/${p.slug}.glb`,
  };
}

export const products: Product[] = [
  define({
    slug: "aurora-puffer-jacket",
    name: "Aurora Puffer Jacket",
    season: "winter",
    category: "puffer",
    tagline: "Sculpted loft in obsidian black.",
    description:
      "Our signature puffer, re-engineered for Winter 2026. Horizontal baffles are filled with responsibly sourced down and finished in a softly lustrous recycled shell. A tall stand collar, two-way metal zip and storm cuffs seal in warmth without sacrificing a clean city silhouette.",
    colour: { name: "Obsidian Black", hex: "#151515" },
    sizes: OUTERWEAR_SIZES,
    fit: "Relaxed fit with dropped shoulder. True to size — size down for a closer fit.",
    materials: [
      { label: "Shell", value: "100% recycled nylon ripstop, satin finish" },
      { label: "Fill", value: "90/10 RDS-certified duck down, 700 fill power" },
      { label: "Lining", value: "100% recycled polyester taffeta" },
    ],
    features: ["Two-way metal zip with storm flap", "Tall insulated stand collar", "Elasticated storm cuffs", "Concealed internal security pocket", "Woven RAYAN chest label"],
    care: DOWN_CARE,
    bestSeller: true,
    isNew: true,
  }),
  define({
    slug: "nordic-hooded-parka",
    name: "Nordic Hooded Parka",
    season: "winter",
    category: "parka",
    tagline: "A mid-thigh parka for the coldest commute.",
    description:
      "Cut long to protect from wind and sleet, the Nordic Parka pairs a dense cotton-blend shell with a fully insulated body. A removable faux-fur trim frames the adjustable hood, while bellowed hand-warmer pockets and an antique-brass zip complete a timeless expedition profile.",
    colour: { name: "Moss Olive", hex: "#4b4a36" },
    sizes: OUTERWEAR_SIZES,
    fit: "Regular fit, mid-thigh length. Room for layering over knitwear.",
    materials: [
      { label: "Shell", value: "65% organic cotton, 35% recycled polyester, waxed finish" },
      { label: "Insulation", value: "Recycled synthetic down alternative, 180 g/m²" },
      { label: "Trim", value: "Removable faux fur (100% acrylic)" },
    ],
    features: ["Removable faux-fur hood trim", "Adjustable drawcord hood", "Antique-brass two-way zip", "Flap hand-warmer pockets", "Internal drawcord waist"],
    care: SHELL_CARE,
    bestSeller: true,
  }),
  define({
    slug: "glacier-down-jacket",
    name: "Glacier Down Jacket",
    season: "winter",
    category: "puffer",
    tagline: "Oversized warmth in winter ivory.",
    description:
      "A voluminous hooded down jacket in a luminous ivory shell. Generous baffles and an attached hood deliver serious warmth, while the soft sheen of the fabric gives it an unmistakably elevated presence on and off the mountain.",
    colour: { name: "Winter Ivory", hex: "#ece6da" },
    sizes: OUTERWEAR_SIZES,
    fit: "Oversized fit. Size down for a regular silhouette.",
    materials: [
      { label: "Shell", value: "100% recycled polyamide, water-repellent coating" },
      { label: "Fill", value: "80/20 RDS-certified down, 650 fill power" },
      { label: "Lining", value: "100% recycled polyester" },
    ],
    features: ["Attached insulated hood", "Water-repellent shell", "Two-way zip", "Zipped hand pockets", "Packable into inner pocket"],
    care: DOWN_CARE,
    isNew: true,
  }),
  define({
    slug: "summit-quilted-jacket",
    name: "Summit Quilted Jacket",
    season: "winter",
    category: "quilted",
    tagline: "Fine-channel quilting, deep navy.",
    description:
      "A lightweight layer with dense, narrow quilting that holds its shape beautifully. Wear it alone on crisp days or under a parka when temperatures fall. The minimal stand collar and tonal hardware keep it understated and versatile.",
    colour: { name: "Midnight Navy", hex: "#1b2438" },
    sizes: OUTERWEAR_SIZES,
    fit: "Slim-regular fit designed for layering.",
    materials: [
      { label: "Shell", value: "100% recycled nylon, matte finish" },
      { label: "Insulation", value: "Recycled synthetic insulation, 100 g/m²" },
      { label: "Lining", value: "100% recycled polyester" },
    ],
    features: ["Fine 7 cm quilting channels", "Low stand collar", "Tonal metal zip", "Welt hand pockets", "Lightweight and packable"],
    care: SHELL_CARE,
    bestSeller: true,
  }),
  define({
    slug: "metro-casual-jacket",
    name: "Metro Casual Jacket",
    season: "winter",
    category: "casual",
    tagline: "The everyday jacket, refined.",
    description:
      "A clean, structured casual jacket in brushed charcoal twill. Ribbed collar, cuffs and hem frame a minimal body with a discreet chest label. Lightly padded for transitional weather and built to be worn every single day.",
    colour: { name: "Graphite", hex: "#3a3a3c" },
    sizes: OUTERWEAR_SIZES,
    fit: "Regular fit, hip length.",
    materials: [
      { label: "Shell", value: "78% cotton, 22% recycled polyamide brushed twill" },
      { label: "Padding", value: "Light recycled polyester wadding, 60 g/m²" },
      { label: "Trims", value: "Merino-blend rib collar, cuffs and hem" },
    ],
    features: ["Merino-blend rib trims", "Metal zip with branded puller", "Flap hand pockets", "Interior phone pocket"],
    care: SHELL_CARE,
  }),
  define({
    slug: "alpine-hooded-jacket",
    name: "Alpine Hooded Jacket",
    season: "winter",
    category: "hooded",
    tagline: "Bordeaux warmth with a protective hood.",
    description:
      "Rich bordeaux meets technical function. The Alpine features medium-loft baffles, a fully adjustable hood and a weather-resistant finish that sheds snow and light rain — a statement piece that never compromises on comfort.",
    colour: { name: "Bordeaux", hex: "#5a1f26" },
    sizes: OUTERWEAR_SIZES,
    fit: "Regular fit with articulated sleeves.",
    materials: [
      { label: "Shell", value: "100% recycled nylon, PFC-free DWR" },
      { label: "Fill", value: "Recycled down blend, 600 fill power" },
      { label: "Lining", value: "Brushed tricot" },
    ],
    features: ["Adjustable hood with stiffened peak", "PFC-free water repellency", "Two-way zip", "Zipped hand pockets", "Thumbhole cuffs"],
    care: DOWN_CARE,
  }),
  define({
    slug: "polar-expedition-parka",
    name: "Polar Expedition Parka",
    season: "winter",
    category: "parka",
    tagline: "Our warmest piece. Built for extremes.",
    description:
      "Developed for sub-zero conditions, the Polar Expedition Parka combines a longline down-filled body with a deep, trimmed hood and reinforced storm seals. Quiet black styling means it is as composed in the city as it is on the tundra.",
    colour: { name: "Onyx", hex: "#0f0f10" },
    sizes: OUTERWEAR_SIZES,
    fit: "Relaxed longline fit, mid-thigh length.",
    materials: [
      { label: "Shell", value: "Recycled polyester with windproof membrane" },
      { label: "Fill", value: "90/10 RDS-certified goose down, 750 fill power" },
      { label: "Trim", value: "Removable faux fur" },
    ],
    features: ["Rated comfortable to −25°C", "Windproof membrane", "Deep trimmed hood", "Two-way zip with storm placket", "Fleece-lined hand pockets"],
    care: DOWN_CARE,
    bestSeller: true,
  }),
  define({
    slug: "frost-cropped-puffer",
    name: "Frost Cropped Puffer",
    season: "winter",
    category: "puffer",
    tagline: "Cropped volume, metallic stone.",
    description:
      "Bold proportions in a cropped cut. Extra-wide baffles and a high funnel collar give the Frost its sculptural shape, while the subtle metallic stone shell catches winter light beautifully.",
    colour: { name: "Silver Stone", hex: "#b9b6b0" },
    sizes: ["XS", "S", "M", "L", "XL"],
    fit: "Cropped boxy fit, sits at the waist.",
    materials: [
      { label: "Shell", value: "100% recycled polyamide, pearlescent coating" },
      { label: "Fill", value: "Recycled down blend, 650 fill power" },
      { label: "Lining", value: "100% recycled polyester" },
    ],
    features: ["High funnel collar", "Extra-wide baffles", "Cropped waist-length cut", "Concealed side-seam pockets"],
    care: DOWN_CARE,
    isNew: true,
  }),
  define({
    slug: "riviera-linen-shirt",
    name: "Riviera Linen Shirt",
    season: "summer",
    category: "shirts",
    tagline: "Pure European linen in warm sand.",
    description:
      "Woven from 100% European flax linen, the Riviera shirt is light, breathable and gets better with every wear. A relaxed cut, mother-of-pearl effect buttons and a soft spread collar make it the backbone of a summer wardrobe.",
    colour: { name: "Sand", hex: "#d8c8ab" },
    sizes: SHIRT_SIZES,
    fit: "Relaxed fit with slightly dropped shoulder.",
    materials: [
      { label: "Fabric", value: "100% European flax linen, 160 g/m²" },
      { label: "Buttons", value: "Corozo nut buttons" },
    ],
    features: ["Garment-washed for softness", "Soft spread collar", "Corozo buttons", "Curved hem"],
    care: LINEN_CARE,
    bestSeller: true,
  }),
  define({
    slug: "capri-camp-shirt",
    name: "Capri Camp Shirt",
    season: "summer",
    category: "shirts",
    tagline: "Short sleeves, crisp white, endless summer.",
    description:
      "A clean camp-collar shirt in a cool cotton-linen blend. Boxy short sleeves and a straight hem are made for wearing untucked — from the beach club to the evening terrace.",
    colour: { name: "Optic White", hex: "#f2efe8" },
    sizes: SHIRT_SIZES,
    fit: "Boxy fit, short sleeves, straight hem.",
    materials: [{ label: "Fabric", value: "55% linen, 45% organic cotton" }],
    features: ["Camp collar", "Straight hem to wear untucked", "Breathable open weave"],
    care: LINEN_CARE,
    isNew: true,
  }),
  define({
    slug: "coastline-windbreaker",
    name: "Coastline Windbreaker",
    season: "summer",
    category: "lightweight",
    tagline: "Featherweight protection in sky blue.",
    description:
      "An ultralight hooded windbreaker that folds into its own pocket. The ripstop shell blocks wind and light showers while staying cool and breathable — the essential layer for coastal evenings.",
    colour: { name: "Sky Blue", hex: "#a9c3d6" },
    sizes: OUTERWEAR_SIZES,
    fit: "Regular fit with adjustable hood and hem.",
    materials: [
      { label: "Shell", value: "100% recycled nylon ripstop, 40 g/m²" },
      { label: "Finish", value: "PFC-free water repellency" },
    ],
    features: ["Packs into chest pocket", "Adjustable hood", "Elastic cuffs", "Drawcord hem"],
    care: SHELL_CARE,
    bestSeller: true,
  }),
  define({
    slug: "solstice-overshirt",
    name: "Solstice Overshirt",
    season: "summer",
    category: "shirts",
    tagline: "Sun-baked terracotta, twin chest pockets.",
    description:
      "A structured overshirt in a garment-dyed cotton twill. Wear it open over a tee on cooler evenings or buttoned as a shirt. Twin flap chest pockets and horn-effect buttons add a utilitarian edge.",
    colour: { name: "Terracotta", hex: "#a85a3c" },
    sizes: SHIRT_SIZES,
    fit: "Regular fit, hip length.",
    materials: [{ label: "Fabric", value: "100% organic cotton twill, garment dyed" }],
    features: ["Garment-dyed colour", "Twin flap chest pockets", "Horn-effect buttons"],
    care: LINEN_CARE,
  }),
  define({
    slug: "marina-knit-polo",
    name: "Marina Knit Polo",
    season: "summer",
    category: "knitwear",
    tagline: "Fine-gauge knit in deep navy.",
    description:
      "A refined knitted polo in a cool, fine-gauge cotton-silk yarn. The three-button placket and soft collar bring an elegant, relaxed polish to warm-weather dressing.",
    colour: { name: "Deep Navy", hex: "#22304a" },
    sizes: SHIRT_SIZES,
    fit: "Regular fit with ribbed cuffs and hem.",
    materials: [{ label: "Yarn", value: "85% cotton, 15% mulberry silk, 14-gauge knit" }],
    features: ["Fine-gauge cotton-silk knit", "Three-button placket", "Ribbed collar and cuffs"],
    care: ["Hand wash cold or machine wash on wool cycle.", "Dry flat in shape.", "Do not tumble dry.", "Cool iron on reverse."],
  }),
  define({
    slug: "breeze-bomber",
    name: "Breeze Bomber",
    season: "summer",
    category: "lightweight",
    tagline: "A light bomber in sage green.",
    description:
      "An unlined summer bomber in a crisp cotton-nylon blend. Ribbed collar, cuffs and hem give it a classic shape, while the soft sage tone pairs effortlessly with linen and denim.",
    colour: { name: "Sage", hex: "#8d9a7e" },
    sizes: OUTERWEAR_SIZES,
    fit: "Regular fit, cropped at the hip.",
    materials: [
      { label: "Shell", value: "60% organic cotton, 40% recycled nylon" },
      { label: "Trims", value: "Cotton rib collar, cuffs and hem" },
    ],
    features: ["Unlined for breathability", "Ribbed trims", "Metal zip", "Welt hand pockets"],
    care: SHELL_CARE,
  }),
];

export const categoryLabels: Record<Category, string> = {
  puffer: "Puffer Jackets",
  parka: "Parkas",
  hooded: "Hooded Jackets",
  casual: "Casual Jackets",
  quilted: "Quilted Jackets",
  shirts: "Shirts",
  lightweight: "Lightweight Jackets",
  knitwear: "Knitwear",
};

export function getProduct(slug: string) {
  return products.find((p) => p.slug === slug);
}

export function getProductsBySeason(season: Season) {
  return products.filter((p) => p.season === season);
}

export function getBestSellers(limit = 4) {
  return products.filter((p) => p.bestSeller).slice(0, limit);
}

export function getRelatedProducts(product: Product, limit = 4) {
  const sameCategory = products.filter((p) => p.slug !== product.slug && p.category === product.category);
  const sameSeason = products.filter((p) => p.slug !== product.slug && p.season === product.season && p.category !== product.category);
  return [...sameCategory, ...sameSeason].slice(0, limit);
}

export function getCategories(season?: Season) {
  const list = season ? getProductsBySeason(season) : products;
  return Array.from(new Set(list.map((p) => p.category)));
}

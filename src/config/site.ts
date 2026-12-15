export const siteConfig = {
  name: "RAYAN AGENCY",
  shortName: "RAYAN",
  tagline: "Winter, Redefined.",
  description:
    "RAYAN AGENCY is a contemporary fashion house crafting premium winter outerwear and refined summer essentials — engineered for modern cities, designed to last.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://www.rayanagency.example",
  locale: "en_IN",
  currentCollection: "WINTER 2026",

  contact: {
    email: "studio@rayanagency.example",
    phoneDisplay: "+91 00000 00000",
    phoneHref: "+910000000000",
    whatsappNumber: "910000000000",
    address: ["Rayan Agency Studio", "Fashion District", "Mumbai, India"],
    hours: "Monday – Saturday · 10:00 – 19:00 IST",
  },

  enquiry: {
    subject: "Rayan Agency — New Product Enquiry",
    whatsappGreeting: "Hello Rayan Agency, I would like to enquire about",
  },

  social: {
    instagram: "https://www.instagram.com/rayanagency",
    facebook: "https://www.facebook.com/rayanagency",
    pinterest: "https://www.pinterest.com/rayanagency",
    youtube: "https://www.youtube.com/@rayanagency",
  },

  assets: {
    heroModel: "/models/jacket/jacket.glb",
    heroFallback: "/images/hero/hero-fallback.webp",
    ogImage: "/images/og-image.jpg",
  },

  features: {
    customCursor: true,
    loadingScreen: true,
  },
} as const;

export type SiteConfig = typeof siteConfig;

export const mainNav = [
  { label: "Collections", href: "/collections/", dropdown: true },
  { label: "Winter", href: "/collections/winter/" },
  { label: "Summer", href: "/collections/summer/" },
  { label: "About", href: "/about/" },
  { label: "Information", href: "/information/" },
  { label: "Contact", href: "/contact/" },
] as const;

export const collectionMenu = [
  {
    label: "Winter 2026",
    href: "/collections/winter/",
    image: "/images/winter/winter-editorial-1.webp",
    alt: "Nordic Hooded Parka in falling snow",
    note: "Puffers, parkas & quilted layers",
  },
  {
    label: "Summer 2026",
    href: "/collections/summer/",
    image: "/images/summer/summer-editorial-1.webp",
    alt: "Terracotta Solstice Overshirt in soft light",
    note: "Linen, cotton & featherweight jackets",
  },
] as const;

export const collectionCategoryLinks = [
  { label: "Puffer Jackets", href: "/collections/?category=puffer" },
  { label: "Parkas", href: "/collections/?category=parka" },
  { label: "Hooded Jackets", href: "/collections/?category=hooded" },
  { label: "Casual Jackets", href: "/collections/?category=casual" },
  { label: "Shirts", href: "/collections/?category=shirts" },
  { label: "View all", href: "/collections/" },
] as const;

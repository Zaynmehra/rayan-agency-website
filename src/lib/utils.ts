import { extendTailwindMerge } from "tailwind-merge";
import { siteConfig } from "@/config/site";

const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      color: ["bg", "bg-elev", "surface", "surface-2", "fg", "muted", "line", "accent", "accent-fg", "brand", "brand-2", "brand-deep", "brand-fg"],
    },
  },
});

export function cn(...classes: (string | false | null | undefined)[]) {
  return twMerge(classes.filter(Boolean).join(" "));
}

export function asset(path: string) {
  const base = process.env.NEXT_PUBLIC_BASE_PATH || "";
  if (!path.startsWith("/")) return path;
  return `${base}${path}`;
}

export function absoluteUrl(path = "/") {
  return new URL(path, siteConfig.url).toString();
}

export function titleCase(value: string) {
  return value.charAt(0).toUpperCase() + value.slice(1);
}

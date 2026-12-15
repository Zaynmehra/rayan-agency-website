import type { ThemeMode, ThemeName } from "@/types";

export const THEME_STORAGE_KEY = "rayan-theme";
export const MODE_STORAGE_KEY = "rayan-mode";

export const themes: { id: ThemeName; label: string; description: string; defaultMode: ThemeMode; swatches: string[] }[] = [
  { id: "violet", label: "Violet Glow", description: "Purple gradient & crisp white", defaultMode: "light", swatches: ["#ffffff", "#e0aaff", "#7c3aed"] },
  { id: "luxury", label: "Luxury Dark", description: "Black, charcoal & muted silver", defaultMode: "dark", swatches: ["#0b0b0c", "#2a2a2d", "#b9b9bd"] },
  { id: "minimal", label: "Minimal Light", description: "White, ivory & soft grey", defaultMode: "light", swatches: ["#ffffff", "#f6f3ee", "#9b9b9b"] },
  { id: "beige", label: "Editorial Beige", description: "Warm beige, cream & brown", defaultMode: "light", swatches: ["#efe6d8", "#f8f3ea", "#6b4f3a"] },
  { id: "midnight", label: "Midnight Blue", description: "Deep navy, icy blue & silver", defaultMode: "dark", swatches: ["#0a1220", "#16233a", "#a9c6e8"] },
];

export const DEFAULT_THEME: ThemeName = "violet";

export const themeInitScript = `(function(){try{var d=document.documentElement;var t=localStorage.getItem("${THEME_STORAGE_KEY}");var m=localStorage.getItem("${MODE_STORAGE_KEY}");var valid=${JSON.stringify(themes.map((t) => t.id))};if(valid.indexOf(t)<0)t="${DEFAULT_THEME}";var defaults=${JSON.stringify(Object.fromEntries(themes.map((t) => [t.id, t.defaultMode])))};if(m!=="light"&&m!=="dark")m=defaults[t];d.dataset.theme=t;d.dataset.mode=m;d.style.colorScheme=m;if(sessionStorage.getItem("rayan-intro-seen")==="1")d.dataset.intro="seen";}catch(e){}})();`;

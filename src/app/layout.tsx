import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Exo_2, Inter_Tight } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/config/site";
import { themeInitScript } from "@/lib/theme";
import { ThemeProvider } from "@/components/theme/ThemeProvider";
import { Navbar } from "@/components/navigation/Navbar";
import { Footer } from "@/components/layout/Footer";
import { LoadingScreen } from "@/components/layout/LoadingScreen";
import { BackToTop } from "@/components/layout/BackToTop";
import { CustomCursor } from "@/components/layout/CustomCursor";
import { asset } from "@/lib/utils";
import { AmbientBackground } from "@/components/layout/AmbientBackground";

const display = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

const heading = Exo_2({
  variable: "--font-exo",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800", "900"],
  display: "swap",
});

const sans = Inter_Tight({
  variable: "--font-inter-tight",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} — Premium Winter & Summer Fashion`,
    template: `%s — ${siteConfig.name}`,
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  keywords: ["Rayan Agency", "winter jackets", "puffer jackets", "parkas", "hooded jackets", "luxury fashion", "summer collection", "linen shirts"],
  openGraph: {
    type: "website",
    siteName: siteConfig.name,
    locale: siteConfig.locale,
    title: `${siteConfig.name} — Winter, Redefined.`,
    description: siteConfig.description,
    images: [{ url: asset(siteConfig.assets.ogImage), width: 1200, height: 630, alt: "RAYAN AGENCY Winter 2026 campaign" }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} — Winter, Redefined.`,
    description: siteConfig.description,
    images: [asset(siteConfig.assets.ogImage)],
  },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0f0a1f" },
    { media: "(prefers-color-scheme: light)", color: "#fbf9ff" },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-theme="violet" data-mode="light" className={`${display.variable} ${heading.variable} ${sans.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="flex min-h-svh flex-col">
        <ThemeProvider>
          <AmbientBackground />
          <LoadingScreen />
          <Navbar />
          <main id="main" className="flex-1">
            {children}
          </main>
          <Footer />
          <BackToTop />
          <CustomCursor />
        </ThemeProvider>
      </body>
    </html>
  );
}

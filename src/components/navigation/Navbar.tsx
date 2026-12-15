"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronDown, Menu } from "lucide-react";
import { Logo } from "./Logo";
import { MobileMenu } from "./MobileMenu";
import { collectionCategoryLinks, collectionMenu } from "./nav-links";
import { ThemeSwitcher, ModeToggle } from "@/components/theme/ThemeSwitcher";
import { ButtonLink } from "@/components/ui/Button";
import { useScrolled } from "@/hooks/useScrolled";
import { asset, cn } from "@/lib/utils";
import { siteConfig } from "@/config/site";

const links = [
  { label: "About", href: "/about/" },
  { label: "Information", href: "/information/" },
  { label: "Contact", href: "/contact/" },
];

const IMAGE_HERO_ROUTES = ["", "/collections/winter", "/collections/summer", "/about"];

function isActive(pathname: string, href: string) {
  const clean = href.replace(/\/$/, "");
  return pathname === href || pathname === clean || pathname.startsWith(`${clean}/`);
}

export function Navbar() {
  const pathname = usePathname();
  const scrolled = useScrolled(40);
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropOpen, setDropOpen] = useState(false);
  const [themeOpen, setThemeOpen] = useState(false);
  const closeTimer = useRef<number | undefined>(undefined);
  const [lastPath, setLastPath] = useState(pathname);

  if (lastPath !== pathname) {
    setLastPath(pathname);
    setMenuOpen(false);
    setDropOpen(false);
  }

  useEffect(() => {
    if (!dropOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setDropOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [dropOpen]);

  const openDrop = () => {
    window.clearTimeout(closeTimer.current);
    setDropOpen(true);
  };
  const scheduleClose = () => {
    window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setDropOpen(false), 160);
  };

  const solid = scrolled || dropOpen || themeOpen;
  const onImage = !solid && IMAGE_HERO_ROUTES.includes(pathname.replace(/\/$/, ""));

  return (
    <>
      <a
        href="#main"
        className="fixed left-4 top-4 z-[100] -translate-y-24 rounded-full bg-fg px-5 py-3 text-xs uppercase tracking-[0.2em] text-bg transition-transform focus:translate-y-0"
      >
        Skip to content
      </a>
      <header
        data-on-image={onImage || undefined}
        className={cn("fixed inset-x-0 z-50 px-3 transition-[top] duration-700 ease-luxe sm:px-5", solid ? "top-2.5" : "top-3 md:top-4")}
      >
        <div
          className={cn(
            "relative mx-auto flex max-w-[1560px] items-center justify-between rounded-full pl-6 pr-2.5 transition-[height,background-color,box-shadow] duration-700 ease-luxe md:pl-8",
            onImage ? "glass-dark" : "glass-strong",
            solid ? "h-[62px]" : "h-[68px] md:h-[72px]"
          )}
        >
          <Logo />

          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-10 text-[11px] font-medium uppercase tracking-[0.24em]">
              <li className="relative" onMouseEnter={openDrop} onMouseLeave={scheduleClose}>
                <div className="flex items-center gap-1.5">
                  <Link
                    href="/collections/"
                    className={cn("link-underline py-2", isActive(pathname, "/collections/") ? "text-fg" : "text-fg/75 hover:text-fg")}
                    aria-current={isActive(pathname, "/collections/") ? "page" : undefined}
                  >
                    Collections
                  </Link>
                  <button
                    type="button"
                    aria-label="Show collections menu"
                    aria-expanded={dropOpen}
                    aria-controls="collections-menu"
                    onClick={() => setDropOpen((o) => !o)}
                    className="rounded-full p-1 text-fg/70 hover:text-fg"
                  >
                    <ChevronDown className={cn("size-3.5 transition-transform duration-500", dropOpen && "rotate-180")} aria-hidden />
                  </button>
                </div>
              </li>
              {links.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    aria-current={isActive(pathname, l.href) ? "page" : undefined}
                    className={cn("link-underline py-2", isActive(pathname, l.href) ? "text-fg" : "text-fg/75 hover:text-fg")}
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2 md:gap-3">
            <div className="hidden items-center gap-2 sm:flex">
              <ModeToggle />
              <ThemeSwitcher onOpenChange={setThemeOpen} />
            </div>
            <div className="hidden md:block">
              <ButtonLink href="/contact/" size="sm">
                Enquire
              </ButtonLink>
            </div>
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              className="inline-flex size-11 items-center justify-center rounded-full border border-line text-fg lg:hidden"
            >
              <Menu className="size-5" aria-hidden />
            </button>
          </div>
        </div>

        <AnimatePresence>
          {dropOpen && (
            <motion.div
              id="collections-menu"
              onMouseEnter={openDrop}
              onMouseLeave={scheduleClose}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="glass-strong absolute inset-x-3 top-[calc(100%+10px)] mx-auto hidden max-w-[1560px] rounded-[2rem] sm:inset-x-5 lg:block"
            >
              <div className="grid grid-cols-12 gap-10 p-10">
                <div className="col-span-3">
                  <p className="eyebrow mb-6">Shop by category</p>
                  <ul className="space-y-3">
                    {collectionCategoryLinks.map((c) => (
                      <li key={c.href}>
                        <Link href={c.href} className="link-underline font-display text-xl font-semibold tracking-tight text-fg/90 hover:text-fg">
                          {c.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
                {collectionMenu.map((c) => (
                  <Link key={c.href} href={c.href} className="group col-span-4 block">
                    <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-surface">
                      <Image
                        src={asset(c.image)}
                        alt={c.alt}
                        fill
                        sizes="(min-width: 1024px) 33vw, 100vw"
                        className="object-cover object-[50%_30%] transition-transform duration-[1.4s] ease-luxe group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
                      <div className="absolute bottom-5 left-5 text-white">
                        <p className="font-display text-2xl font-semibold tracking-tight">{c.label}</p>
                        <p className="mt-1 text-xs tracking-wide text-white/75">{c.note}</p>
                      </div>
                    </div>
                  </Link>
                ))}
                <div className="col-span-1 flex items-end justify-end">
                  <p className="eyebrow [writing-mode:vertical-rl]">{siteConfig.currentCollection}</p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}

"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Mail, X } from "lucide-react";
import { FacebookIcon, InstagramIcon, WhatsAppIcon } from "@/components/ui/SocialIcons";
import { Logo } from "./Logo";
import { ThemeOptions } from "@/components/theme/ThemeSwitcher";
import { siteConfig } from "@/config/site";
import { buildWhatsAppLink } from "@/lib/enquiry";

const items = [
  { label: "Home", href: "/" },
  { label: "Collections", href: "/collections/" },
  { label: "Winter 2026", href: "/collections/winter/", sub: true },
  { label: "Summer 2026", href: "/collections/summer/", sub: true },
  { label: "About", href: "/about/" },
  { label: "Information", href: "/information/" },
  { label: "Contact", href: "/contact/" },
];

export function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          className="fixed inset-0 z-[60] flex flex-col overflow-y-auto bg-bg/75 backdrop-blur-2xl backdrop-saturate-150 lg:hidden"
          initial={{ clipPath: "inset(0 0 100% 0)" }}
          animate={{ clipPath: "inset(0 0 0% 0)" }}
          exit={{ clipPath: "inset(0 0 100% 0)" }}
          transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
        >
          <div className="container-x flex h-[88px] shrink-0 items-center justify-between">
            <Logo onClick={onClose} />
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              aria-label="Close menu"
              className="inline-flex size-11 items-center justify-center rounded-full border border-line"
            >
              <X className="size-5" aria-hidden />
            </button>
          </div>
          <nav aria-label="Mobile" className="container-x flex-1 pt-6">
            <ul className="flex flex-col">
              {items.map((item, i) => (
                <motion.li
                  key={item.href}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: 0.25 + i * 0.05, ease: [0.22, 1, 0.36, 1] }}
                  className="border-b border-line"
                >
                  <Link
                    href={item.href}
                    onClick={onClose}
                    className={
                      item.sub
                        ? "flex items-center justify-between py-3 pl-6 text-sm uppercase tracking-[0.24em] text-muted"
                        : "flex items-center justify-between py-4 font-display text-[1.85rem] font-bold uppercase leading-none tracking-tight"
                    }
                  >
                    {item.label}
                  </Link>
                </motion.li>
              ))}
            </ul>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6, duration: 0.6 }}
              className="mt-10"
            >
              <p className="eyebrow mb-3">Theme</p>
              <ThemeOptions />
            </motion.div>
          </nav>
          <div className="container-x mt-10 flex shrink-0 items-center justify-between gap-4 border-t border-line py-6 pb-[max(1.5rem,env(safe-area-inset-bottom))]">
            <div className="flex gap-2">
              <a href={siteConfig.social.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="inline-flex size-11 items-center justify-center rounded-full border border-line">
                <InstagramIcon className="size-4" />
              </a>
              <a href={siteConfig.social.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="inline-flex size-11 items-center justify-center rounded-full border border-line">
                <FacebookIcon className="size-4" />
              </a>
              <a href={`mailto:${siteConfig.contact.email}`} aria-label="Email us" className="inline-flex size-11 items-center justify-center rounded-full border border-line">
                <Mail className="size-4" aria-hidden />
              </a>
            </div>
            <a
              href={buildWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center gap-2 rounded-full bg-fg px-5 text-[11px] font-medium uppercase tracking-[0.2em] text-bg"
            >
              <WhatsAppIcon className="size-4" /> WhatsApp
            </a>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

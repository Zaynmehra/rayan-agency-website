import Link from "next/link";
import { siteConfig } from "@/config/site";
import { SocialLinks } from "@/components/ui/SocialIcons";
import { NewsletterForm } from "@/components/forms/NewsletterForm";

const columns = [
  {
    title: "Collections",
    links: [
      { label: "Winter 2026", href: "/collections/winter/" },
      { label: "Summer 2026", href: "/collections/summer/" },
      { label: "All products", href: "/collections/" },
      { label: "Puffer Jackets", href: "/collections/?category=puffer" },
      { label: "Parkas", href: "/collections/?category=parka" },
    ],
  },
  {
    title: "House",
    links: [
      { label: "About Rayan", href: "/about/" },
      { label: "Our Story", href: "/about/#story" },
      { label: "Vision & Mission", href: "/about/#vision" },
      { label: "Contact", href: "/contact/" },
    ],
  },
  {
    title: "Information",
    links: [
      { label: "Size Guide", href: "/information/#sizing" },
      { label: "Fabric & Care", href: "/information/#care" },
      { label: "Shipping & Enquiries", href: "/information/#shipping" },
      { label: "FAQs", href: "/information/#faq" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="glass-strong relative mx-3 mb-3 overflow-hidden rounded-[2rem] sm:mx-5 sm:mb-5 md:rounded-[2.5rem]">
      <div className="container-x grid gap-16 pb-10 pt-20 md:pt-28 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="eyebrow mb-6">The Rayan Letter</p>
          <h2 className="display max-w-md text-[clamp(2.2rem,4vw,3.5rem)]">First access to every new collection.</h2>
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted">
            Collection previews, studio stories and private enquiry windows — delivered a few times each season.
          </p>
          <NewsletterForm className="mt-8 max-w-md" />
        </div>
        <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-6 lg:col-start-7">
          {columns.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <p className="eyebrow mb-6">{col.title}</p>
              <ul className="space-y-3 text-sm">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="link-underline text-fg/80 hover:text-fg">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
          <div className="col-span-2 sm:col-span-3">
            <p className="eyebrow mb-4">Studio</p>
            <address className="text-sm not-italic leading-relaxed text-fg/80">
              {siteConfig.contact.address.join(", ")}
              <br />
              <a href={`mailto:${siteConfig.contact.email}`} className="link-underline">
                {siteConfig.contact.email}
              </a>
              <span className="mx-2 text-muted">·</span>
              <a href={`tel:${siteConfig.contact.phoneHref}`} className="link-underline">
                {siteConfig.contact.phoneDisplay}
              </a>
            </address>
          </div>
        </div>
      </div>

      <div className="container-x" aria-hidden>
        <p className="display select-none whitespace-nowrap text-center text-[clamp(4rem,19vw,19rem)] leading-[0.8] tracking-[0.06em] text-fg/[0.06]">
          RAYAN
        </p>
      </div>

      <div className="container-x flex flex-col items-start justify-between gap-6 border-t border-line py-8 text-xs text-muted md:flex-row md:items-center">
        <p>
          © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
        </p>
        <SocialLinks itemClassName="size-10" />
        <p className="tracking-[0.2em] uppercase">{siteConfig.currentCollection} — Now showing</p>
      </div>
    </footer>
  );
}

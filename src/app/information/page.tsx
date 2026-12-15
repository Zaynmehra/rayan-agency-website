import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/layout/PageHero";
import { Reveal } from "@/components/animations/Reveal";
import { Accordion } from "@/components/ui/Accordion";
import { ButtonLink } from "@/components/ui/Button";
import { collections } from "@/data/collections";
import { categoryLabels, getCategories, getProductsBySeason } from "@/data/products";
import { faqs, fabricGuide, sizeChart } from "@/data/brand";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Information — Sizing, Fabric Care & FAQs",
  description: "Everything you need to know about RAYAN AGENCY: brand and collection information, size guide, fabric and care advice, enquiry and delivery information, and FAQs.",
  alternates: { canonical: "/information/" },
  openGraph: { title: "Information — RAYAN AGENCY", url: "/information/" },
};

const sections = [
  { id: "brand", label: "Brand" },
  { id: "collections", label: "Collections" },
  { id: "sizing", label: "Size guide" },
  { id: "care", label: "Fabric & care" },
  { id: "shipping", label: "Enquiries & delivery" },
  { id: "faq", label: "FAQs" },
];

function SizeTable({ caption, data }: { caption: string; data: { columns: string[]; rows: string[][] } }) {
  return (
    <div className="overflow-x-auto rounded-2xl border border-line">
      <table className="w-full min-w-[520px] text-left text-sm">
        <caption className="border-b border-line px-5 py-4 text-left text-[11px] font-medium uppercase tracking-[0.22em] text-muted">{caption}</caption>
        <thead>
          <tr className="bg-surface">
            {data.columns.map((c) => (
              <th key={c} scope="col" className="px-5 py-3 font-medium">
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.rows.map((r) => (
            <tr key={r[0]} className="border-t border-line">
              {r.map((cell, i) =>
                i === 0 ? (
                  <th key={i} scope="row" className="px-5 py-3 font-medium">
                    {cell}
                  </th>
                ) : (
                  <td key={i} className="px-5 py-3 text-fg/80">
                    {cell}
                  </td>
                )
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Block({ id, eyebrow, title, children }: { id: string; eyebrow: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-32 border-t border-line py-16 first:border-t-0 first:pt-0 md:py-20">
      <Reveal>
        <p className="eyebrow mb-4">{eyebrow}</p>
        <h2 id={`${id}-title`} className="display mb-8 text-[clamp(2.2rem,4vw,3.4rem)]">
          {title}
        </h2>
        {children}
      </Reveal>
    </section>
  );
}

export default function InformationPage() {
  return (
    <>
      <PageHero eyebrow="Information" title="Good to" italic="know." description="Sizing, materials, care and how our personal enquiry service works — all in one place." />
      <div className="container-x pb-24 md:pb-36">
        <div className="grid gap-12 lg:grid-cols-12">
          <nav aria-label="On this page" className="lg:col-span-3">
            <ul className="no-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1 pb-2 lg:sticky lg:top-32 lg:mx-0 lg:flex-col lg:gap-1 lg:overflow-visible lg:px-0">
              {sections.map((s, i) => (
                <li key={s.id} className="shrink-0">
                  <a href={`#${s.id}`} className="flex items-center gap-3 rounded-full border border-line px-4 py-2 text-xs uppercase tracking-[0.18em] text-fg/75 transition-colors hover:text-fg lg:rounded-none lg:border-0 lg:px-0 lg:py-2">
                    <span className="hidden text-muted lg:inline">0{i + 1}</span>
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-8 lg:col-start-5">
            <Block id="brand" eyebrow="01 — Brand information" title="About the house">
              <div className="space-y-5 text-base leading-relaxed text-fg/80 md:text-lg">
                <p>{siteConfig.description}</p>
                <p>
                  We design in small, considered collections released twice a year — Winter and Summer — and offer every piece through a personal enquiry service rather than an online checkout. This allows us to advise on sizing, confirm availability and look after every client individually.
                </p>
                <Link href="/about/" className="inline-block text-sm underline underline-offset-4">
                  Read our full story
                </Link>
              </div>
            </Block>

            <Block id="collections" eyebrow="02 — Product & collection information" title="Our collections">
              <div className="grid gap-4 md:grid-cols-2">
                {(["winter", "summer"] as const).map((s) => (
                  <div key={s} className="rounded-2xl border border-line p-6">
                    <h3 className="font-display text-2xl font-semibold tracking-tight">{collections[s].name}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted">{collections[s].description}</p>
                    <p className="mt-5 text-[11px] uppercase tracking-[0.2em] text-muted">
                      {getProductsBySeason(s).length} pieces · {getCategories(s).map((c) => categoryLabels[c]).join(" · ")}
                    </p>
                    <Link href={`/collections/${s}/`} className="mt-5 inline-block text-sm underline underline-offset-4">
                      View collection
                    </Link>
                  </div>
                ))}
              </div>
              <p className="mt-6 text-sm leading-relaxed text-muted">
                Product imagery shows each piece from multiple angles. Colours may vary slightly between screens — ask us for fabric details or additional photographs at any time.
              </p>
            </Block>

            <Block id="sizing" eyebrow="03 — Sizing information" title="Size guide">
              <p className="mb-8 max-w-2xl text-base leading-relaxed text-fg/80">
                Measurements are body measurements in centimetres. For outerwear, our down pieces are designed with room to layer — if you are between sizes and prefer a closer fit, choose the smaller size.
              </p>
              <div className="space-y-6">
                <SizeTable caption="Jackets, parkas & outerwear" data={sizeChart.outerwear} />
                <SizeTable caption="Shirts & knitwear" data={sizeChart.shirts} />
              </div>
              <ul className="mt-8 grid gap-4 text-sm text-fg/80 sm:grid-cols-3">
                <li className="rounded-2xl bg-surface p-5">
                  <strong className="block font-medium">Chest</strong>Measure around the fullest part, under the arms.
                </li>
                <li className="rounded-2xl bg-surface p-5">
                  <strong className="block font-medium">Waist</strong>Measure around your natural waistline.
                </li>
                <li className="rounded-2xl bg-surface p-5">
                  <strong className="block font-medium">Sleeve</strong>From the centre back of the neck to the wrist.
                </li>
              </ul>
            </Block>

            <Block id="care" eyebrow="04 — Fabric & care guide" title="Caring for your pieces">
              <div className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2">
                {fabricGuide.map((f) => (
                  <div key={f.name} className="bg-bg p-6">
                    <h3 className="font-display text-xl font-semibold tracking-tight">{f.name}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{f.text}</p>
                  </div>
                ))}
              </div>
            </Block>

            <Block id="shipping" eyebrow="05 — Enquiries & delivery" title="How it works">
              <ol className="grid gap-4 md:grid-cols-3">
                {[
                  { t: "Enquire", d: "Send us the product, size and quantity via the enquiry form, email or WhatsApp." },
                  { t: "Confirm", d: "We confirm availability, pricing, delivery timeline and payment options personally." },
                  { t: "Receive", d: "Your order is prepared and dispatched with tracking, or arranged for studio collection." },
                ].map((step, i) => (
                  <li key={step.t} className="rounded-2xl border border-line p-6">
                    <p className="font-display text-3xl font-bold text-fg/30">0{i + 1}</p>
                    <h3 className="mt-4 text-lg font-medium">{step.t}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{step.d}</p>
                  </li>
                ))}
              </ol>
              <p className="mt-6 text-sm leading-relaxed text-muted">
                Delivery times and charges depend on your location and are confirmed with every enquiry. Contact us at{" "}
                <a href={`mailto:${siteConfig.contact.email}`} className="underline underline-offset-4">
                  {siteConfig.contact.email}
                </a>
                .
              </p>
            </Block>

            <Block id="faq" eyebrow="06 — FAQs" title="Frequently asked questions">
              <Accordion items={faqs.map((f) => ({ title: f.q, content: <p>{f.a}</p> }))} />
              <div className="mt-10 flex flex-wrap gap-3">
                <ButtonLink href="/contact/" icon>
                  Ask us a question
                </ButtonLink>
              </div>
            </Block>
          </div>
        </div>
      </div>
    </>
  );
}

import type { Metadata } from "next";
import { Suspense } from "react";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { ContactEnquiry } from "@/components/forms/ContactEnquiry";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { Reveal } from "@/components/animations/Reveal";
import { SocialLinks, WhatsAppIcon } from "@/components/ui/SocialIcons";
import { siteConfig } from "@/config/site";
import { buildSimpleMailto, buildWhatsAppLink } from "@/lib/enquiry";

export const metadata: Metadata = {
  title: "Contact & Enquiries",
  description: "Contact RAYAN AGENCY for product enquiries, sizing advice and availability. Send an email enquiry or message our team on WhatsApp.",
  alternates: { canonical: "/contact/" },
  openGraph: { title: "Contact RAYAN AGENCY", url: "/contact/" },
};

export default function ContactPage() {
  const { contact } = siteConfig;
  return (
    <>
      <PageHero
        eyebrow="Contact · Private enquiries"
        title="Let's"
        italic="talk."
        description="Every RAYAN piece is offered personally. Send us an enquiry and a member of our team will reply within one business day."
      />
      <section className="container-x pb-24 md:pb-36">
        <div className="grid gap-16 lg:grid-cols-12">
          <aside className="space-y-10 lg:col-span-4" aria-label="Contact information">
            <Reveal>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
                <a href={buildSimpleMailto(siteConfig.enquiry.subject)} className="group flex items-center gap-4 rounded-2xl border border-line p-5 transition-colors hover:border-fg/40">
                  <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-full bg-fg text-bg">
                    <Mail className="size-5" aria-hidden />
                  </span>
                  <span>
                    <span className="eyebrow block">Email enquiry</span>
                    <span className="mt-1 block break-all text-sm">{contact.email}</span>
                  </span>
                </a>
                <a href={buildWhatsAppLink()} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-4 rounded-2xl border border-line p-5 transition-colors hover:border-fg/40">
                  <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-full bg-[#25D366] text-white">
                    <WhatsAppIcon className="size-5" />
                  </span>
                  <span>
                    <span className="eyebrow block">WhatsApp</span>
                    <span className="mt-1 block text-sm">Chat with our team</span>
                  </span>
                </a>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <dl className="space-y-6 border-t border-line pt-8 text-sm">
                <div className="flex gap-4">
                  <dt>
                    <Phone className="size-4 text-muted" aria-label="Phone" />
                  </dt>
                  <dd>
                    <a href={`tel:${contact.phoneHref}`} className="link-underline">
                      {contact.phoneDisplay}
                    </a>
                  </dd>
                </div>
                <div className="flex gap-4">
                  <dt>
                    <MapPin className="size-4 text-muted" aria-label="Address" />
                  </dt>
                  <dd>
                    <address className="not-italic leading-relaxed">
                      {contact.address.map((l) => (
                        <span key={l} className="block">
                          {l}
                        </span>
                      ))}
                    </address>
                  </dd>
                </div>
                <div className="flex gap-4">
                  <dt>
                    <Clock className="size-4 text-muted" aria-label="Opening hours" />
                  </dt>
                  <dd>{contact.hours}</dd>
                </div>
              </dl>
            </Reveal>
            <Reveal delay={0.15}>
              <p className="eyebrow mb-4">Follow Rayan</p>
              <SocialLinks />
            </Reveal>
          </aside>
          <div className="lg:col-span-7 lg:col-start-6">
            <Reveal>
              <div className="rounded-[2rem] border border-line bg-bg-elev p-6 md:p-12">
                <p className="eyebrow mb-3">Enquiry form</p>
                <h2 className="display mb-10 text-[clamp(2.2rem,4vw,3.4rem)]">Tell us what you&apos;re looking for.</h2>
                <Suspense fallback={<EnquiryForm />}>
                  <ContactEnquiry />
                </Suspense>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}

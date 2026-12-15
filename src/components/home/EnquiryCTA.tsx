import { Mail } from "lucide-react";
import { siteConfig } from "@/config/site";
import { buildSimpleMailto, buildWhatsAppLink } from "@/lib/enquiry";
import { Reveal } from "@/components/animations/Reveal";
import { Magnetic } from "@/components/animations/Magnetic";
import { ButtonLink } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/SocialIcons";

export function EnquiryCTA() {
  return (
    <section aria-labelledby="enquiry-cta-heading" className="container-x py-24 md:py-36">
      <div data-on-image className="brand-gradient grain relative overflow-hidden rounded-[2.5rem] border border-white/15 text-white px-6 py-16 text-center md:px-16 md:py-28">
        <Reveal>
          <p className="eyebrow mb-6">Private enquiries</p>
          <h2 id="enquiry-cta-heading" className="display mx-auto max-w-4xl text-[clamp(2.6rem,6.4vw,6rem)] text-balance">
            Found the one? <span className="italic">Let&apos;s talk.</span>
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-muted md:text-lg">
            We don&apos;t do checkouts — we do conversations. Tell us what you love and our team will personally confirm sizes, availability and delivery.
          </p>
        </Reveal>
        <Reveal delay={0.15} className="mt-10 flex flex-wrap items-center justify-center gap-3 md:gap-4">
          <Magnetic>
            <ButtonLink href="/contact/" size="lg" icon>
              Send an enquiry
            </ButtonLink>
          </Magnetic>
          <Magnetic>
            <a
              href={buildWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-14 items-center gap-2 rounded-full glass-dark px-8 text-[11px] font-medium uppercase tracking-[0.22em] transition-colors hover:bg-white hover:text-black"
            >
              <WhatsAppIcon className="size-4" /> WhatsApp us
            </a>
          </Magnetic>
          <a
            href={buildSimpleMailto(siteConfig.enquiry.subject)}
            className="inline-flex h-14 items-center gap-2 px-4 text-[11px] font-medium uppercase tracking-[0.22em] text-muted transition-colors hover:text-fg"
          >
            <Mail className="size-4" aria-hidden /> {siteConfig.contact.email}
          </a>
        </Reveal>
      </div>
    </section>
  );
}

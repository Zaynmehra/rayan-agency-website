import Image from "next/image";
import { Reveal, Stagger, StaggerItem } from "@/components/animations/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { asset } from "@/lib/utils";

const pillars = [
  { no: "01", title: "Considered design", text: "Silhouettes refined over dozens of fittings. Nothing added that doesn't earn its place." },
  { no: "02", title: "Honest materials", text: "Responsibly sourced down, recycled shells and natural fibres chosen for how they age." },
  { no: "03", title: "Made to last", text: "Reinforced construction and timeless colour — pieces designed for many winters, not one." },
];

const words = ["Winter 2026", "Responsible Down", "Recycled Shells", "European Linen", "Made to Last", "Rayan Agency"];

export function BrandPhilosophy() {
  return (
    <section aria-labelledby="philosophy-heading" className="relative overflow-hidden py-24 md:py-36">
      <div className="container-x grid items-center gap-14 lg:grid-cols-12 lg:gap-10">
        <Reveal className="relative lg:col-span-5">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem]">
            <Image src={asset("/images/about/about-craft.webp")} alt="Detail of the Metro Casual Jacket's collar and zip" fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
          </div>
          <div className="absolute -bottom-6 -right-2 hidden w-40 overflow-hidden rounded-2xl border-4 border-bg shadow-2xl sm:block md:w-52 lg:-right-10">
            <div className="relative aspect-[3/4]">
              <Image src={asset("/images/animations/jacket-sequence/06-detail-fabric.webp")} alt="Close-up of satin-finish down baffles" fill sizes="208px" className="object-cover" />
            </div>
          </div>
        </Reveal>
        <div className="lg:col-span-6 lg:col-start-7">
          <Reveal>
            <p className="eyebrow mb-6">Brand philosophy</p>
            <h2 id="philosophy-heading" className="display text-[clamp(2.4rem,5vw,4.6rem)] text-balance">
              Quiet luxury, <span className="italic">engineered</span> for real weather.
            </h2>
            <p className="mt-7 max-w-xl text-base leading-relaxed text-muted md:text-lg">
              We believe the finest clothing is felt before it is seen. RAYAN AGENCY pairs technical performance with an editorial eye — creating outerwear and essentials that feel effortless, look timeless and stand up to the elements.
            </p>
          </Reveal>
          <Stagger className="mt-12 grid gap-8 sm:grid-cols-3">
            {pillars.map((p) => (
              <StaggerItem key={p.no} className="border-t border-line pt-6">
                <p className="eyebrow">{p.no}</p>
                <h3 className="mt-3 font-display text-xl font-semibold tracking-tight">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{p.text}</p>
              </StaggerItem>
            ))}
          </Stagger>
          <Reveal delay={0.2} className="mt-12">
            <ButtonLink href="/about/" variant="outline" icon>
              Read our story
            </ButtonLink>
          </Reveal>
        </div>
      </div>

      <div className="mt-24 overflow-hidden border-y border-line py-6 md:mt-32" aria-hidden>
        <div className="animate-marquee flex w-max gap-12 whitespace-nowrap">
          {[...words, ...words, ...words, ...words].map((w, i) => (
            <span key={i} className="flex items-center gap-12 font-serif-accent text-4xl text-fg/80 md:text-6xl">
              {w}
              <span className="size-2 rounded-full bg-fg/40" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

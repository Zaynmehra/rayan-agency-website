import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/layout/PageHero";
import { Reveal, Stagger, StaggerItem } from "@/components/animations/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { EnquiryCTA } from "@/components/home/EnquiryCTA";
import { asset } from "@/lib/utils";
import { brandValues as values, milestones } from "@/data/brand";

export const metadata: Metadata = {
  title: "About — Our Story, Vision & Mission",
  description:
    "Meet RAYAN AGENCY: a contemporary fashion house creating premium winter outerwear and refined summer essentials. Discover our story, philosophy, vision and mission.",
  alternates: { canonical: "/about/" },
  openGraph: { title: "About RAYAN AGENCY", url: "/about/" },
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Rayan Agency"
        title="Crafted"
        italic="with intent."
        description="A contemporary fashion house where technical outerwear meets editorial elegance."
        image={{ src: "/images/about/about-vision.webp", alt: "Three mannequins styled in RAYAN outerwear and shirts in a warm studio" }}
      />

      <section aria-labelledby="intro-heading" className="container-x py-24 md:py-36">
        <div className="grid gap-14 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <p className="eyebrow">Introduction</p>
          </Reveal>
          <div className="lg:col-span-8">
            <Reveal>
              <h2 id="intro-heading" className="display text-[clamp(2.2rem,4.4vw,4rem)] text-balance">
                RAYAN AGENCY designs clothing for people who move between worlds — city and mountain, boardroom and weekend, winter and summer.
              </h2>
            </Reveal>
            <Reveal delay={0.1} className="mt-10 grid gap-8 text-base leading-relaxed text-muted md:grid-cols-2 md:text-lg">
              <p>
                We began with a simple frustration: premium outerwear was either beautifully designed or genuinely protective, rarely both. Rayan Agency exists to close that gap — combining technical construction with the restraint and polish of a luxury atelier.
              </p>
              <p>
                Today our collections span sculpted down puffers, longline parkas and refined everyday jackets for winter, alongside linen shirts, fine knitwear and featherweight layers for summer. Each piece is built to be worn often and kept for years.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <section id="story" aria-labelledby="story-title" className="scroll-mt-24 border-y border-line bg-bg-elev py-24 md:py-36">
        <div className="container-x grid items-center gap-14 lg:grid-cols-12">
          <Reveal className="lg:col-span-6">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem]">
              <Image src={asset("/images/about/about-studio.webp")} alt="RAYAN jackets hanging on a rail in a warmly lit studio" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
            </div>
          </Reveal>
          <div className="lg:col-span-5 lg:col-start-8">
            <Reveal>
              <p className="eyebrow mb-6">Brand story</p>
              <h2 id="story-title" className="display text-[clamp(2.4rem,4.6vw,4.2rem)]">
                From a studio rail to <span className="italic">a wardrobe of seasons.</span>
              </h2>
              <p className="mt-7 text-base leading-relaxed text-muted md:text-lg">
                Every collection starts on a single rail in our studio. Prototypes are worn, tested, refined and worn again — in rain, snow and summer heat — until each one feels inevitable. Only then does it carry the RAYAN name.
              </p>
              <p className="mt-5 text-base leading-relaxed text-muted md:text-lg">
                That patience is our signature. It is why our jackets hold their shape, why our linen softens beautifully, and why our clients come back season after season.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <section id="vision" aria-labelledby="vision-heading" className="container-x scroll-mt-24 py-24 md:py-36">
        <h2 id="vision-heading" className="sr-only">
          Vision and mission
        </h2>
        <div className="grid gap-6 md:grid-cols-2">
          <Reveal className="stage rounded-[2rem] border border-line p-8 md:p-14">
            <p className="eyebrow mb-8">Our vision</p>
            <p className="display text-[clamp(2rem,3.6vw,3.2rem)]">
              To become the most trusted name in modern outerwear — <span className="italic">where performance and elegance are never a compromise.</span>
            </p>
          </Reveal>
          <Reveal delay={0.1} className="rounded-[2rem] border border-line bg-surface p-8 md:p-14">
            <p className="eyebrow mb-8">Our mission</p>
            <p className="display text-[clamp(2rem,3.6vw,3.2rem)]">
              To design premium clothing that protects, endures and inspires — <span className="italic">made responsibly and offered personally.</span>
            </p>
          </Reveal>
        </div>
      </section>

      <section aria-labelledby="philosophy-title" className="border-t border-line py-24 md:py-36">
        <div className="container-x">
          <Reveal className="max-w-3xl">
            <p className="eyebrow mb-6">Brand philosophy</p>
            <h2 id="philosophy-title" className="display text-[clamp(2.4rem,5vw,4.6rem)]">
              Four principles. <span className="italic">Every piece.</span>
            </h2>
          </Reveal>
          <Stagger className="mt-14 grid gap-px overflow-hidden rounded-[2rem] border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => (
              <StaggerItem key={v.title} className="bg-bg p-8 md:p-10">
                <p className="font-display text-4xl font-bold text-fg/25">0{i + 1}</p>
                <h3 className="mt-8 font-display text-2xl font-semibold tracking-tight">{v.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{v.text}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section aria-label="Editorial" className="container-x pb-24 md:pb-36">
        <div className="grid gap-4 md:grid-cols-12 md:gap-6">
          <Reveal className="md:col-span-8">
            <div className="relative aspect-[16/10] overflow-hidden rounded-[2rem]">
              <Image src={asset("/images/campaigns/campaign-atelier.webp")} alt="A rail of RAYAN winter jackets in the atelier" fill sizes="(min-width: 768px) 66vw, 100vw" className="object-cover" />
            </div>
          </Reveal>
          <Reveal delay={0.1} className="md:col-span-4">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] md:aspect-auto md:h-full">
              <Image src={asset("/images/winter/winter-editorial-2.webp")} alt="The Frost Cropped Puffer in silver stone" fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover" />
            </div>
          </Reveal>
        </div>
      </section>

      <section aria-labelledby="timeline-heading" className="border-t border-line bg-bg-elev py-24 md:py-36">
        <div className="container-x grid gap-14 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <p className="eyebrow mb-6">Milestones</p>
            <h2 id="timeline-heading" className="display text-[clamp(2.4rem,4.6vw,4.2rem)]">
              The journey <span className="italic">so far.</span>
            </h2>
            <div className="mt-10">
              <ButtonLink href="/collections/" icon>
                Explore collections
              </ButtonLink>
            </div>
          </Reveal>
          <ol className="relative lg:col-span-7 lg:col-start-6">
            <span className="absolute left-[5px] top-2 h-[calc(100%-1rem)] w-px bg-line md:left-[7.5rem]" aria-hidden />
            {milestones.map((m, i) => (
              <Reveal as="li" key={m.year} delay={i * 0.05} className="relative grid gap-2 pb-12 pl-8 last:pb-0 md:grid-cols-[7rem_1fr] md:gap-10 md:pl-0">
                <span className="absolute left-0 top-2 size-[11px] rounded-full border border-fg bg-bg md:left-[calc(7.5rem-5px)]" aria-hidden />
                <p className="font-display text-2xl font-semibold tracking-tight md:text-right">{m.year}</p>
                <div className="md:pl-10">
                  <h3 className="text-lg font-medium">{m.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted md:text-base">{m.text}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <EnquiryCTA />
    </>
  );
}

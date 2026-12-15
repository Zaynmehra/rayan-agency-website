"use client";

import Image from "next/image";
import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ButtonLink } from "@/components/ui/Button";
import { asset } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

const SEQ = "/images/animations/jacket-sequence";

const steps = [
  { id: "silhouette", no: "01", title: "The Silhouette", text: "Every RAYAN piece begins with the body — proportion, posture and movement." },
  { id: "piece", no: "02", title: "The Piece", text: "The Winter 2026 hooded puffer. Sculpted baffles, filled with responsibly sourced down." },
  { id: "fit", no: "03", title: "The Fit", text: "Cut to drape cleanly from the shoulder, with room to layer and freedom to move." },
  { id: "closer", no: "04", title: "Closer", text: "Look again. Precision lives in the details." },
  { id: "collar", no: "05", title: "Insulated Collar", text: "A tall stand collar seals in warmth and frames the face." },
  { id: "zipper", no: "06", title: "Two-way Metal Zip", text: "Smooth, durable hardware with a protective storm placket." },
  { id: "fabric", no: "07", title: "Satin-finish Shell", text: "Recycled ripstop with a soft lustre and a water-repellent finish." },
  { id: "stitching", no: "08", title: "Baffle Stitching", text: "Box-stitched channels hold the down evenly — no cold spots." },
];

const details = [
  { src: `${SEQ}/04-detail-collar.webp`, alt: "Close-up of the insulated stand collar and hood", label: "Collar" },
  { src: `${SEQ}/05-detail-zipper.webp`, alt: "Close-up of the two-way metal zip running through the baffles", label: "Zipper" },
  { src: `${SEQ}/06-detail-fabric.webp`, alt: "Close-up of the satin-finish ripstop shell fabric", label: "Fabric" },
  { src: `${SEQ}/07-detail-stitching.webp`, alt: "Close-up of the baffle stitching and storm cuff", label: "Stitching" },
];

function StaticStory() {
  return (
    <div className="container-x grid gap-10 py-24 md:grid-cols-2">
      {[
        { src: `${SEQ}/01-model.webp`, alt: "Abstract mannequin silhouette" },
        { src: `${SEQ}/02-jacket.webp`, alt: "The Winter 2026 hooded puffer jacket" },
        { src: `${SEQ}/03-model-wearing.webp`, alt: "Mannequin wearing the hooded puffer jacket" },
        ...details,
      ].map((img, i) => (
        <figure key={img.src} className="relative aspect-[3/4] overflow-hidden rounded-3xl bg-surface">
          <Image src={asset(img.src)} alt={img.alt} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-contain" />
          <figcaption className="absolute bottom-4 left-4 right-4 rounded-2xl bg-bg/80 p-4 backdrop-blur">
            <p className="eyebrow">{steps[i]?.no}</p>
            <p className="font-display text-xl font-semibold tracking-tight">{steps[i]?.title}</p>
            <p className="text-sm text-muted">{steps[i]?.text}</p>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}

export function ScrollStory() {
  const root = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const el = root.current;
    if (!el) return;
    const mm = gsap.matchMedia();

    mm.add(
      {
        isDesktop: "(min-width: 1024px)",
        isMobile: "(max-width: 1023px)",
        reduce: "(prefers-reduced-motion: reduce)",
      },
      (ctx) => {
        const { isDesktop, reduce } = ctx.conditions as { isDesktop: boolean; reduce: boolean };
        if (reduce) return;
        const q = gsap.utils.selector(el);
        const caps = q("[data-cap]");
        const dots = q("[data-dot]");
        const detailEls = q("[data-detail]");

        gsap.set(q("[data-pinned]"), { autoAlpha: 1 });
        gsap.set(q("[data-model]"), { autoAlpha: 0, y: 40 });
        gsap.set(q("[data-jacket]"), { autoAlpha: 0, xPercent: isDesktop ? 70 : 45, rotate: 8, scale: 0.92 });
        gsap.set(q("[data-wearing]"), { autoAlpha: 0 });
        gsap.set(detailEls, { autoAlpha: 0, scale: 1.08 });
        gsap.set(caps, { autoAlpha: 0, y: 24 });
        gsap.set(q("[data-cta]"), { autoAlpha: 0, y: 30 });

        const tl = gsap.timeline({
          defaults: { ease: "power2.inOut" },
          scrollTrigger: {
            trigger: el,
            start: "top top",
            end: isDesktop ? "+=520%" : "+=420%",
            pin: q("[data-pin]")[0],
            scrub: 0.8,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });

        const showCap = (i: number, at: number) => {
          tl.to(caps[i], { autoAlpha: 1, y: 0, duration: 0.5 }, at);
          tl.to(dots[i], { scaleX: 1, opacity: 1, duration: 0.3 }, at);
        };
        const hideCap = (i: number, at: number) => {
          tl.to(caps[i], { autoAlpha: 0, y: -24, duration: 0.4 }, at);
        };

        tl.to(q("[data-model]"), { autoAlpha: 1, y: 0, duration: 1 }, 0);
        showCap(0, 0.2);
        hideCap(0, 1.3);
        tl.to(q("[data-jacket]"), { autoAlpha: 1, xPercent: isDesktop ? 48 : 30, rotate: 4, scale: 0.95, duration: 1 }, 1.2);
        showCap(1, 1.5);
        hideCap(1, 2.7);
        tl.to(q("[data-jacket]"), { xPercent: 0, rotate: 0, scale: 1, duration: 1.2 }, 2.4);
        tl.to(q("[data-wearing]"), { autoAlpha: 1, duration: 0.5 }, 3.4);
        tl.to([q("[data-model]"), q("[data-jacket]")], { autoAlpha: 0, duration: 0.4 }, 3.6);
        showCap(2, 3.2);
        hideCap(2, 4.3);
        tl.to(q("[data-figure]"), { scale: isDesktop ? 2.3 : 2.1, yPercent: 12, duration: 1.4, ease: "power3.inOut" }, 4.2);
        showCap(3, 4.4);
        hideCap(3, 5.5);
        tl.to(q("[data-figure]"), { autoAlpha: 0, duration: 0.5 }, 5.5);

        detailEls.forEach((d, i) => {
          const at = 5.6 + i * 1.3;
          tl.to(d, { autoAlpha: 1, scale: 1, duration: 0.7, ease: "power3.out" }, at);
          showCap(4 + i, at + 0.1);
          if (i < detailEls.length - 1) {
            tl.to(d, { autoAlpha: 0, duration: 0.5 }, at + 1.1);
            hideCap(4 + i, at + 1.0);
          }
        });

        const end = 5.6 + detailEls.length * 1.3;
        hideCap(7, end);
        tl.to(detailEls[detailEls.length - 1], { autoAlpha: 0.25, scale: 1.04, duration: 0.6 }, end);
        tl.to(q("[data-cta]"), { autoAlpha: 1, y: 0, duration: 0.7 }, end + 0.2);
        tl.to({}, { duration: 0.6 });
      }
    );

    return () => mm.revert();
  }, []);

  return (
    <section id="story" ref={root} aria-label="The making of the Winter 2026 jacket" className="relative">
      <div data-pin className="stage relative h-[100svh] overflow-hidden motion-reduce:hidden">
        <div data-pinned className="invisible absolute inset-0">
          <div className="container-x relative grid h-full grid-cols-1 items-center lg:grid-cols-12">
            <div className="relative z-10 hidden h-[52svh] lg:col-span-4 lg:block">
              {steps.map((s) => (
                <div key={s.id} data-cap className="absolute inset-x-0 top-1/2 -translate-y-1/2">
                  <p className="eyebrow mb-4">{s.no} / 08</p>
                  <h3 className="display text-[clamp(2.6rem,4.6vw,4.6rem)]">{s.title}</h3>
                  <p className="mt-5 max-w-sm text-base leading-relaxed text-muted">{s.text}</p>
                </div>
              ))}
            </div>

            <div className="relative mx-auto h-[min(82svh,880px)] w-auto lg:col-span-4" style={{ aspectRatio: "3 / 4" }}>
              <div data-figure className="absolute inset-0 origin-[50%_35%]">
                <div data-model className="absolute inset-0">
                  <Image src={asset(`${SEQ}/01-model.webp`)} alt="Abstract gallery mannequin" fill sizes="(min-width: 1024px) 34vw, 90vw" className="object-contain" />
                </div>
                <div data-jacket className="absolute inset-0">
                  <Image src={asset(`${SEQ}/02-jacket.webp`)} alt="The Winter 2026 hooded puffer jacket" fill sizes="(min-width: 1024px) 34vw, 90vw" className="object-contain" />
                </div>
                <div data-wearing className="absolute inset-0">
                  <Image src={asset(`${SEQ}/03-model-wearing.webp`)} alt="Mannequin wearing the hooded puffer jacket" fill sizes="(min-width: 1024px) 34vw, 90vw" className="object-contain" />
                </div>
              </div>
              {details.map((d) => (
                <figure key={d.src} data-detail className="absolute inset-0 overflow-hidden rounded-[2rem] bg-surface shadow-2xl shadow-black/20">
                  <Image src={asset(d.src)} alt={d.alt} fill sizes="(min-width: 1024px) 34vw, 90vw" className="object-cover" />
                  <figcaption className="absolute left-5 top-5 rounded-full bg-bg/75 px-4 py-2 text-[10px] uppercase tracking-[0.3em] backdrop-blur">
                    {d.label}
                  </figcaption>
                </figure>
              ))}
              <div data-cta className="absolute inset-0 z-20 flex flex-col items-center justify-center text-center">
                <p className="eyebrow mb-4">Winter 2026</p>
                <h3 className="display text-[clamp(2.6rem,5vw,4.8rem)]">
                  Crafted for <span className="italic">the cold.</span>
                </h3>
                <div className="mt-8 flex flex-wrap justify-center gap-3">
                  <ButtonLink href="/collections/winter/" icon>
                    Shop the Collection
                  </ButtonLink>
                  <ButtonLink href="/products/aurora-puffer-jacket/" variant="outline">
                    View Details
                  </ButtonLink>
                </div>
              </div>
            </div>

            <div className="absolute inset-x-0 bottom-6 z-10 px-5 lg:hidden">
              <div className="relative mx-auto h-28 max-w-md">
                {steps.map((s) => (
                  <div key={s.id} data-cap className="absolute inset-x-0 bottom-0 rounded-2xl border border-line bg-bg/80 p-4 backdrop-blur-md">
                    <p className="eyebrow mb-1">{s.no} / 08</p>
                    <p className="font-display text-xl font-semibold tracking-tight leading-tight">{s.title}</p>
                    <p className="mt-1 text-[13px] leading-snug text-muted">{s.text}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="hidden lg:col-span-3 lg:col-start-10 lg:flex lg:justify-end">
              <ol className="space-y-4" aria-hidden>
                {steps.map((s) => (
                  <li key={s.id} className="flex items-center justify-end gap-4 text-[10px] uppercase tracking-[0.3em] text-muted">
                    {s.title}
                    <span data-dot className="block h-px w-10 origin-right scale-x-[0.3] bg-fg opacity-40" />
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </div>
      <noscript>
        <StaticStory />
      </noscript>
      <ReducedMotionStory />
    </section>
  );
}

function ReducedMotionStory() {
  return (
    <div className="hidden motion-reduce:block">
      <StaticStory />
    </div>
  );
}

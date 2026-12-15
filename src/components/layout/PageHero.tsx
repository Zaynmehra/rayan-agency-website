import Image from "next/image";
import { SplitWords, Reveal } from "@/components/animations/Reveal";
import { asset, cn } from "@/lib/utils";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  italic?: string;
  description?: string;
  image?: { src: string; alt: string };
  className?: string;
  children?: React.ReactNode;
}

export function PageHero({ eyebrow, title, italic, description, image, className, children }: PageHeroProps) {
  if (image) {
    return (
      <section className={cn("relative isolate flex min-h-[86svh] items-end overflow-hidden bg-neutral-950 pb-14 pt-36 text-white md:pb-20", className)}>
        <Image src={asset(image.src)} alt={image.alt} fill priority sizes="100vw" className="-z-10 object-cover object-top" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/80 via-black/25 to-black/40" />
        <div className="container-x">
          <Reveal>
            <p className="mb-6 text-[11px] font-medium uppercase tracking-[0.32em] text-white/70">{eyebrow}</p>
          </Reveal>
          <h1 className="display max-w-5xl text-[clamp(3.2rem,9vw,8.5rem)] uppercase leading-[0.86]">
            <SplitWords text={title} delay={0.1} />
            {italic && (
              <>
                {" "}
                <SplitWords text={italic} delay={0.3} className="italic" />
              </>
            )}
          </h1>
          {description && (
            <Reveal delay={0.4}>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-white/80 md:text-lg">{description}</p>
            </Reveal>
          )}
          {children}
        </div>
      </section>
    );
  }
  return (
    <section className={cn("relative overflow-hidden pb-16 pt-40 md:pb-24 md:pt-52", className)}>
      <div className="container-x">
        <Reveal>
          <p className="eyebrow mb-6">{eyebrow}</p>
        </Reveal>
        <h1 className="display max-w-5xl text-[clamp(3.2rem,9vw,8rem)] uppercase leading-[0.86]">
          <SplitWords text={title} delay={0.1} />
          {italic && (
            <>
              {" "}
              <SplitWords text={italic} delay={0.3} className="italic" />
            </>
          )}
        </h1>
        {description && (
          <Reveal delay={0.4}>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-muted md:text-lg">{description}</p>
          </Reveal>
        )}
        {children}
      </div>
    </section>
  );
}

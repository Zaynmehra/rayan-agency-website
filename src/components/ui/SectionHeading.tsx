import { cn } from "@/lib/utils";
import { Reveal } from "@/components/animations/Reveal";

interface SectionHeadingProps {
  eyebrow?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  align?: "left" | "center";
  className?: string;
  as?: "h1" | "h2" | "h3";
  action?: React.ReactNode;
}

export function SectionHeading({ eyebrow, title, description, align = "left", className, as = "h2", action }: SectionHeadingProps) {
  const Heading = as;
  return (
    <div
      className={cn(
        "flex flex-col gap-6",
        align === "center" ? "items-center text-center" : "md:flex-row md:items-end md:justify-between",
        className
      )}
    >
      <Reveal className={cn("max-w-3xl", align === "center" && "mx-auto")}>
        {eyebrow && <p className="eyebrow mb-5">{eyebrow}</p>}
        <Heading className="display text-[clamp(2.5rem,6vw,5.5rem)] text-balance">{title}</Heading>
        {description && <p className="mt-6 max-w-xl text-base leading-relaxed text-muted md:text-lg">{description}</p>}
      </Reveal>
      {action && <Reveal delay={0.15}>{action}</Reveal>}
    </div>
  );
}

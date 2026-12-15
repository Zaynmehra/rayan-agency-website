import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "outline" | "ghost" | "light";
type Size = "md" | "lg" | "sm";

const base =
  "group relative inline-flex items-center justify-center gap-3 overflow-hidden rounded-full font-medium uppercase tracking-[0.22em] transition-[background-color,color,border-color,transform] duration-500 ease-luxe focus-visible:outline-offset-4 disabled:pointer-events-none disabled:opacity-50 select-none";

const variants: Record<Variant, string> = {
  primary: "bg-brand text-brand-fg shadow-[0_14px_40px_-14px_var(--brand)] hover:-translate-y-0.5 hover:shadow-[0_18px_50px_-12px_var(--brand)]",
  outline: "border border-fg/30 text-fg hover:border-fg hover:bg-fg hover:text-bg",
  ghost: "text-fg hover:text-muted",
  light: "bg-white text-neutral-950 hover:bg-neutral-200",
};

const sizes: Record<Size, string> = {
  sm: "h-10 px-5 text-[10px]",
  md: "h-12 px-7 text-[11px]",
  lg: "h-14 px-9 text-[11px]",
};

interface CommonProps {
  variant?: Variant;
  size?: Size;
  className?: string;
  icon?: boolean;
  children: React.ReactNode;
}

function Inner({ children, icon }: { children: React.ReactNode; icon?: boolean }) {
  return (
    <>
      <span className="relative">{children}</span>
      {icon && (
        <ArrowUpRight
          aria-hidden
          className="relative size-4 transition-transform duration-500 ease-luxe group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        />
      )}
    </>
  );
}

export function ButtonLink({
  href,
  variant = "primary",
  size = "md",
  className,
  icon,
  children,
  external,
  ...rest
}: CommonProps & { href: string; external?: boolean } & Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "href">) {
  const cls = cn(base, variants[variant], sizes[size], className);
  if (external || href.startsWith("mailto:") || href.startsWith("tel:") || href.startsWith("http")) {
    return (
      <a href={href} className={cls} {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})} {...rest}>
        <Inner icon={icon}>{children}</Inner>
      </a>
    );
  }
  return (
    <Link href={href} className={cls} {...rest}>
      <Inner icon={icon}>{children}</Inner>
    </Link>
  );
}

export function Button({
  variant = "primary",
  size = "md",
  className,
  icon,
  children,
  ...rest
}: CommonProps & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button className={cn(base, variants[variant], sizes[size], className)} {...rest}>
      <Inner icon={icon}>{children}</Inner>
    </button>
  );
}

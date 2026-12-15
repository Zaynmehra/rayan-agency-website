import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <section className="stage flex min-h-[90svh] items-center">
      <div className="container-x text-center">
        <p className="eyebrow mb-6">Error 404</p>
        <h1 className="display text-[clamp(3.4rem,10vw,9rem)] uppercase">
          Lost in <span className="italic">the snow.</span>
        </h1>
        <p className="mx-auto mt-6 max-w-md text-muted">The page you&apos;re looking for has moved or no longer exists.</p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <ButtonLink href="/" icon>
            Return home
          </ButtonLink>
          <ButtonLink href="/collections/" variant="outline">
            View collections
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}

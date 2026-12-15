"use client";

import { useState } from "react";
import { ArrowRight, Check } from "lucide-react";
import { buildSimpleMailto } from "@/lib/enquiry";
import { cn } from "@/lib/utils";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function NewsletterForm({ className }: { className?: string }) {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);

  return (
    <form
      noValidate
      className={className}
      onSubmit={(e) => {
        e.preventDefault();
        if (!EMAIL_RE.test(email.trim())) {
          setError("Please enter a valid email address.");
          return;
        }
        setError("");
        window.location.href = buildSimpleMailto(
          "Rayan Agency — Newsletter Subscription",
          `Hello Rayan Agency,\n\nPlease add ${email.trim()} to The Rayan Letter for collection previews and studio news.\n\nThank you.`
        );
        setDone(true);
      }}
    >
      <label htmlFor="newsletter-email" className="sr-only">
        Email address
      </label>
      <div className={cn("flex items-center border-b pb-2 transition-colors", error ? "border-red-500" : "border-fg/30 focus-within:border-fg")}>
        <input
          id="newsletter-email"
          type="email"
          inputMode="email"
          autoComplete="email"
          placeholder="Your email address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          aria-invalid={!!error}
          aria-describedby={error ? "newsletter-error" : done ? "newsletter-done" : undefined}
          className="w-full bg-transparent py-2 text-base text-fg placeholder:text-muted focus:outline-none"
        />
        <button type="submit" aria-label="Subscribe" className="inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-fg text-bg transition-transform hover:scale-105">
          {done ? <Check className="size-4" aria-hidden /> : <ArrowRight className="size-4" aria-hidden />}
        </button>
      </div>
      <p id="newsletter-error" role="alert" className="mt-2 min-h-5 text-xs text-red-500">
        {error}
      </p>
      {done && !error && (
        <p id="newsletter-done" role="status" className="text-xs text-muted">
          Your email app has opened with a subscription request — please press send to confirm.
        </p>
      )}
    </form>
  );
}

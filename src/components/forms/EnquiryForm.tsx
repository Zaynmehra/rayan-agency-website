"use client";

import { useId, useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { CheckCircle2, Mail, Send } from "lucide-react";
import { products } from "@/data/products";
import {
  buildEnquiryBody,
  buildMailtoLink,
  buildWhatsAppLink,
  emptyEnquiry,
  validateEnquiry,
  type EnquiryData,
  type EnquiryErrors,
} from "@/lib/enquiry";
import { siteConfig } from "@/config/site";
import { WhatsAppIcon } from "@/components/ui/SocialIcons";
import { cn } from "@/lib/utils";

const GENERIC_SIZES = ["XS", "S", "M", "L", "XL", "XXL", "Not sure — please advise"];

const inputBase =
  "peer w-full rounded-none border-0 border-b bg-transparent px-0 pb-2.5 pt-6 text-base text-fg placeholder-transparent transition-colors focus:outline-none focus:ring-0";

function Field({
  id,
  label,
  error,
  children,
  hint,
}: {
  id: string;
  label: string;
  error?: string;
  children: React.ReactNode;
  hint?: string;
}) {
  return (
    <div className="relative">
      {children}
      <label
        htmlFor={id}
        className="pointer-events-none absolute left-0 top-1 text-[10px] font-medium uppercase tracking-[0.24em] text-muted"
      >
        {label}
      </label>
      {hint && !error && <p className="mt-1.5 text-xs text-muted">{hint}</p>}
      <p id={`${id}-error`} role={error ? "alert" : undefined} className="mt-1.5 min-h-4 text-xs text-red-500">
        {error}
      </p>
    </div>
  );
}

export interface EnquiryFormProps {
  initial?: Partial<EnquiryData>;
  compact?: boolean;
  className?: string;
}

export function EnquiryForm({ initial, compact = false, className }: EnquiryFormProps) {
  const uid = useId();
  const [data, setData] = useState<EnquiryData>({ ...emptyEnquiry, ...initial });
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [submitted, setSubmitted] = useState<{ mailto: string } | null>(null);
  const [copied, setCopied] = useState(false);

  const id = (name: keyof EnquiryData) => `${uid}-${name}`;

  const matchingProduct = useMemo(
    () => products.find((p) => p.name.toLowerCase() === data.product.trim().toLowerCase()),
    [data.product]
  );
  const productOptions = useMemo(
    () => products.filter((p) => !data.collection || p.season === data.collection.toLowerCase()),
    [data.collection]
  );
  const sizes = matchingProduct ? [...matchingProduct.sizes, "Not sure — please advise"] : GENERIC_SIZES;

  const update = <K extends keyof EnquiryData>(key: K, value: EnquiryData[K]) => {
    setData((d) => {
      const next = { ...d, [key]: value };
      if (key === "product") {
        const match = products.find((p) => p.name.toLowerCase() === String(value).trim().toLowerCase());
        if (match) next.collection = match.season === "winter" ? "Winter" : "Summer";
      }
      return next;
    });
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const borderFor = (key: keyof EnquiryData) => (errors[key] ? "border-red-500" : "border-fg/25 focus:border-fg");

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const found = validateEnquiry(data);
    setErrors(found);
    const firstKey = Object.keys(found)[0] as keyof EnquiryData | undefined;
    if (firstKey) {
      document.getElementById(id(firstKey))?.focus();
      return;
    }
    const mailto = buildMailtoLink(data);
    setSubmitted({ mailto });
    window.location.href = mailto;
  };

  const copyEnquiry = async () => {
    try {
      await navigator.clipboard.writeText(buildEnquiryBody(data));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {}
  };

  const whatsappText = `${siteConfig.enquiry.whatsappGreeting} ${data.product.trim() || "your collections"}${data.size ? ` (size ${data.size}` : ""}${data.size ? `, qty ${data.quantity})` : ""}.${data.fullName ? ` — ${data.fullName.trim()}` : ""}`;

  return (
    <div className={className}>
      <AnimatePresence mode="wait">
        {submitted ? (
          <motion.div
            key="done"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="rounded-[1.75rem] border border-line bg-surface p-8 md:p-10"
            role="status"
            aria-live="polite"
          >
            <CheckCircle2 className="size-9 text-fg" aria-hidden />
            <h3 className="display mt-6 text-4xl md:text-5xl">Almost there.</h3>
            <p className="mt-4 max-w-lg text-base leading-relaxed text-fg/80">
              Your email application should now be open with your enquiry pre-filled and addressed to{" "}
              <strong className="font-medium text-fg">{siteConfig.contact.email}</strong>.{" "}
              <strong className="font-medium text-fg">Please press send in your email app</strong> — your enquiry has not been sent until you do.
            </p>
            <p className="mt-3 text-sm text-muted">We usually reply within one business day.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={submitted.mailto}
                className="inline-flex h-12 items-center gap-2 rounded-full bg-fg px-6 text-[11px] font-medium uppercase tracking-[0.22em] text-bg transition-colors hover:bg-accent hover:text-accent-fg"
              >
                <Mail className="size-4" aria-hidden /> Open email again
              </a>
              <button
                type="button"
                onClick={copyEnquiry}
                className="inline-flex h-12 items-center gap-2 rounded-full border border-fg/30 px-6 text-[11px] font-medium uppercase tracking-[0.22em] text-fg transition-colors hover:border-fg"
              >
                {copied ? "Copied to clipboard" : "Copy enquiry text"}
              </button>
              <button
                type="button"
                onClick={() => setSubmitted(null)}
                className="inline-flex h-12 items-center px-2 text-[11px] font-medium uppercase tracking-[0.22em] text-muted underline-offset-4 hover:text-fg hover:underline"
              >
                Edit enquiry
              </button>
            </div>
            <p className="mt-6 text-xs text-muted">
              Email app didn&apos;t open? Copy the enquiry text and send it to {siteConfig.contact.email}, or message us on WhatsApp.
            </p>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            noValidate
            onSubmit={onSubmit}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="grid grid-cols-1 gap-x-8 gap-y-3 md:grid-cols-2"
            aria-describedby={`${uid}-note`}
          >
            <Field id={id("fullName")} label="Full Name *" error={errors.fullName}>
              <input
                id={id("fullName")}
                name="fullName"
                autoComplete="name"
                placeholder="Full Name"
                value={data.fullName}
                onChange={(e) => update("fullName", e.target.value)}
                aria-invalid={!!errors.fullName}
                aria-describedby={`${id("fullName")}-error`}
                className={cn(inputBase, borderFor("fullName"))}
              />
            </Field>
            <Field id={id("email")} label="Email Address *" error={errors.email}>
              <input
                id={id("email")}
                name="email"
                type="email"
                inputMode="email"
                autoComplete="email"
                placeholder="Email Address"
                value={data.email}
                onChange={(e) => update("email", e.target.value)}
                aria-invalid={!!errors.email}
                aria-describedby={`${id("email")}-error`}
                className={cn(inputBase, borderFor("email"))}
              />
            </Field>
            <Field id={id("phone")} label="Phone Number *" error={errors.phone}>
              <input
                id={id("phone")}
                name="phone"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                placeholder="Phone Number"
                value={data.phone}
                onChange={(e) => update("phone", e.target.value)}
                aria-invalid={!!errors.phone}
                aria-describedby={`${id("phone")}-error`}
                className={cn(inputBase, borderFor("phone"))}
              />
            </Field>
            <Field id={id("collection")} label="Interested Collection *" error={errors.collection}>
              <select
                id={id("collection")}
                name="collection"
                value={data.collection}
                onChange={(e) => update("collection", e.target.value as EnquiryData["collection"])}
                aria-invalid={!!errors.collection}
                aria-describedby={`${id("collection")}-error`}
                className={cn(inputBase, borderFor("collection"), "cursor-pointer appearance-none bg-transparent [&>option]:bg-bg [&>option]:text-fg")}
              >
                <option value="" disabled>
                  Select a collection
                </option>
                <option value="Winter">Winter Collection</option>
                <option value="Summer">Summer Collection</option>
              </select>
            </Field>
            <Field id={id("product")} label="Product Name *" error={errors.product} hint={compact ? undefined : "Start typing to choose from our collection."}>
              <input
                id={id("product")}
                name="product"
                list={`${uid}-products`}
                placeholder="Product Name"
                value={data.product}
                onChange={(e) => update("product", e.target.value)}
                aria-invalid={!!errors.product}
                aria-describedby={`${id("product")}-error`}
                className={cn(inputBase, borderFor("product"))}
              />
              <datalist id={`${uid}-products`}>
                {productOptions.map((p) => (
                  <option key={p.slug} value={p.name} />
                ))}
              </datalist>
            </Field>
            <div className="grid grid-cols-2 gap-6">
              <Field id={id("size")} label="Size *" error={errors.size}>
                <select
                  id={id("size")}
                  name="size"
                  value={data.size}
                  onChange={(e) => update("size", e.target.value)}
                  aria-invalid={!!errors.size}
                  aria-describedby={`${id("size")}-error`}
                  className={cn(inputBase, borderFor("size"), "cursor-pointer appearance-none bg-transparent [&>option]:bg-bg [&>option]:text-fg")}
                >
                  <option value="" disabled>
                    Select
                  </option>
                  {sizes.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </Field>
              <Field id={id("quantity")} label="Quantity *" error={errors.quantity}>
                <input
                  id={id("quantity")}
                  name="quantity"
                  type="number"
                  min={1}
                  max={500}
                  inputMode="numeric"
                  placeholder="Quantity"
                  value={data.quantity}
                  onChange={(e) => update("quantity", e.target.value)}
                  aria-invalid={!!errors.quantity}
                  aria-describedby={`${id("quantity")}-error`}
                  className={cn(inputBase, borderFor("quantity"))}
                />
              </Field>
            </div>
            <div className="md:col-span-2">
              <Field id={id("message")} label="Message *" error={errors.message}>
                <textarea
                  id={id("message")}
                  name="message"
                  rows={compact ? 3 : 4}
                  placeholder="Message"
                  value={data.message}
                  onChange={(e) => update("message", e.target.value)}
                  aria-invalid={!!errors.message}
                  aria-describedby={`${id("message")}-error`}
                  className={cn(inputBase, borderFor("message"), "resize-y")}
                />
              </Field>
            </div>
            <div className="mt-4 flex flex-col gap-5 md:col-span-2 md:flex-row md:items-center md:justify-between">
              <p id={`${uid}-note`} className="max-w-sm text-xs leading-relaxed text-muted">
                Submitting opens your email app with a pre-filled message to {siteConfig.contact.email}. Nothing is sent until you press send.
              </p>
              <div className="flex flex-wrap gap-3">
                <a
                  href={buildWhatsAppLink(whatsappText)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-14 items-center gap-2 rounded-full border border-fg/30 px-6 text-[11px] font-medium uppercase tracking-[0.22em] text-fg transition-colors hover:border-fg hover:bg-fg hover:text-bg"
                >
                  <WhatsAppIcon className="size-4" /> WhatsApp
                </a>
                <button
                  type="submit"
                  className="group inline-flex h-14 items-center gap-3 rounded-full bg-fg px-8 text-[11px] font-medium uppercase tracking-[0.22em] text-bg transition-colors hover:bg-accent hover:text-accent-fg"
                >
                  Submit Enquiry
                  <Send className="size-4 transition-transform duration-500 group-hover:translate-x-1" aria-hidden />
                </button>
              </div>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}

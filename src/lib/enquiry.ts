import { siteConfig } from "@/config/site";

export interface EnquiryData {
  fullName: string;
  email: string;
  phone: string;
  collection: "Winter" | "Summer" | "";
  product: string;
  size: string;
  quantity: string;
  message: string;
}

export type EnquiryErrors = Partial<Record<keyof EnquiryData, string>>;

export const emptyEnquiry: EnquiryData = {
  fullName: "",
  email: "",
  phone: "",
  collection: "",
  product: "",
  size: "",
  quantity: "1",
  message: "",
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^\+?[0-9\s\-()]{7,20}$/;

export function validateEnquiry(data: EnquiryData): EnquiryErrors {
  const errors: EnquiryErrors = {};
  if (data.fullName.trim().length < 2) errors.fullName = "Please enter your full name.";
  if (!EMAIL_RE.test(data.email.trim())) errors.email = "Please enter a valid email address.";
  if (!PHONE_RE.test(data.phone.trim())) errors.phone = "Please enter a valid phone number.";
  if (!data.collection) errors.collection = "Please choose a collection.";
  if (data.product.trim().length < 2) errors.product = "Please tell us which product you are interested in.";
  if (!data.size) errors.size = "Please choose a size.";
  const qty = Number(data.quantity);
  if (!Number.isInteger(qty) || qty < 1 || qty > 500) errors.quantity = "Quantity must be between 1 and 500.";
  if (data.message.trim().length < 10) errors.message = "Please write a short message (at least 10 characters).";
  return errors;
}

export function buildEnquiryBody(data: EnquiryData) {
  const line = "—".repeat(32);
  return [
    "Hello Rayan Agency,",
    "",
    "I would like to make the following product enquiry:",
    "",
    line,
    `Full Name:            ${data.fullName.trim()}`,
    `Email Address:        ${data.email.trim()}`,
    `Phone Number:         ${data.phone.trim()}`,
    `Interested Collection: ${data.collection}`,
    `Product Name:         ${data.product.trim()}`,
    `Size:                 ${data.size}`,
    `Quantity:             ${data.quantity}`,
    line,
    "",
    "Message:",
    data.message.trim(),
    "",
    "Kind regards,",
    data.fullName.trim(),
  ].join("\n");
}

export function buildMailtoLink(data: EnquiryData, recipient: string = siteConfig.contact.email) {
  const subject = data.product.trim()
    ? `${siteConfig.enquiry.subject} — ${data.product.trim()}`
    : siteConfig.enquiry.subject;
  return `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(buildEnquiryBody(data))}`;
}

export function buildSimpleMailto(subject: string, body = "") {
  const parts = [`subject=${encodeURIComponent(subject)}`];
  if (body) parts.push(`body=${encodeURIComponent(body)}`);
  return `mailto:${siteConfig.contact.email}?${parts.join("&")}`;
}

export function buildWhatsAppLink(message?: string) {
  const text = message ?? `${siteConfig.enquiry.whatsappGreeting} your collections.`;
  const number = siteConfig.contact.whatsappNumber.replace(/[^0-9]/g, "");
  return `https://wa.me/${number}?text=${encodeURIComponent(text)}`;
}

export function productWhatsAppMessage(productName: string, size?: string) {
  const sizePart = size ? ` in size ${size}` : "";
  return `${siteConfig.enquiry.whatsappGreeting} the ${productName}${sizePart}. Could you share availability and pricing?`;
}

import { site } from "@/content/site";

// Phone and WhatsApp links. Each one is null until the number is set in src/content/site.ts
// (or NEXT_PUBLIC_WHATSAPP_NUMBER), and the button that uses it is then not shown.
const digits = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || site.whatsapp || "").replace(/\D/g, "");
export const WHATSAPP_NUMBER: string | null = /^(?!2550+$)\d{9,15}$/.test(digits) ? digits : null;

export const telHref = site.phone ? `tel:${site.phone.replace(/[^\d+]/g, "")}` : null;

export const waLink = (message?: string): string | null =>
  WHATSAPP_NUMBER ? `https://wa.me/${WHATSAPP_NUMBER}${message ? `?text=${encodeURIComponent(message)}` : ""}` : null;

export const waAboutPage = (pageTitle: string) =>
  waLink(`Hello Safara Africa, I’m reading "${pageTitle}" on your website and would like help planning a trip.`);

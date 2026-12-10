import { site } from "@/content/site";

// WhatsApp number: set NEXT_PUBLIC_WHATSAPP_NUMBER (digits only, with country code, e.g. 255712345678).
// Falls back to site.whatsapp, which is still a placeholder.
export const WHATSAPP_NUMBER = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || site.whatsapp).replace(/\D/g, "");

export const waLink = (message?: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}${message ? `?text=${encodeURIComponent(message)}` : ""}`;

export const waAboutPage = (pageTitle: string) =>
  waLink(`Hello Safara Africa, I'm reading "${pageTitle}" on your website and would like help planning a trip.`);

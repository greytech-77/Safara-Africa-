"use client";
import { track } from "@/lib/track";
import { waAboutPage } from "@/lib/whatsapp";

// Hidden until a WhatsApp number is set (content/site.ts).
// WhatsApp link with a pre-filled message naming the page, and a whatsapp_click event.
export default function WhatsAppLink({ pageTitle, page, className, children }: { pageTitle: string; page: string; className?: string; children: React.ReactNode }) {
  const href = waAboutPage(pageTitle);
  if (!href) return null;
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" onClick={() => track("whatsapp_click", { page })} className={className}>
      {children}
    </a>
  );
}

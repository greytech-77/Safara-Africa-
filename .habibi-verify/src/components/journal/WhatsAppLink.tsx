"use client";
import { track } from "@/lib/track";
import { waAboutPage } from "@/lib/whatsapp";

// WhatsApp link with a pre-filled message naming the page, and a whatsapp_click event.
export default function WhatsAppLink({ pageTitle, page, className, children }: { pageTitle: string; page: string; className?: string; children: React.ReactNode }) {
  return (
    <a href={waAboutPage(pageTitle)} target="_blank" rel="noopener noreferrer" onClick={() => track("whatsapp_click", { page })} className={className}>
      {children}
    </a>
  );
}

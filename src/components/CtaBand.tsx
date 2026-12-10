import Image from "next/image";
import Link from "next/link";
import { Mail, Send } from "lucide-react";
import { img, site } from "@/content/site";
import { WhatsAppIcon } from "./Footer";

// Call-to-action card that sits just above the footer: photo, navy fade from the left, heading, text and three buttons.
export default function CtaBand({
  title = "Didn’t find the trip you had in mind?",
  text = "Tell our travel team what you are hoping for, and we will plan it with you from the start.",
  image = "1631646109248-a7264aae1790",
}: { title?: string; text?: string; image?: string }) {
  return (
    <section className="cta" aria-labelledby="cta-heading">
      <div className="ftr__inner">
        <div className="cta__card">
          <Image src={img(image, 1800)} alt="" fill quality={85} sizes="(min-width:1240px) 1240px, 100vw" className="cta__photo" />
          <div className="cta__body">
            <h2 id="cta-heading" className="cta__title">{title}</h2>
            <p className="cta__text">{text}</p>
            <div className="cta__actions">
              <Link href="/contact" className="cta__btn cta__btn--primary"><Send size={17} aria-hidden />Talk to our travel team</Link>
              <a href={`https://wa.me/${site.whatsapp}`} className="cta__btn cta__btn--brand"><WhatsAppIcon />WhatsApp us</a>
              <a href={`mailto:${site.email}`} className="cta__btn cta__btn--ghost"><Mail size={17} aria-hidden />Email us</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

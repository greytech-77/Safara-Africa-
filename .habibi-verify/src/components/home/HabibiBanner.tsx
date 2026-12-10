import Link from "next/link";
import HabibiMark from "@/components/habibi/HabibiMark";
import { HABIBI } from "@/content/habibi";
import { localePath, type Locale } from "@/i18n/config";

// Homepage entry to Habibi in Serengeti (works in either language).
export default function HabibiBanner({ locale = "en" }: { locale?: Locale }) {
  return (
    <section aria-labelledby="habibi-banner-title" className="bg-olive px-[6%] py-[64px] text-center text-linen lg:py-[80px]">
      <div className="mx-auto flex max-w-[860px] flex-col items-center">
        <h2 id="habibi-banner-title" className="text-[clamp(26px,3vw,36px)]">
          <HabibiMark light />
        </h2>
        <p className="mt-6 max-w-[640px] text-[17px] font-light leading-[1.8] text-linen/90">{HABIBI.banner.text[locale]}</p>
        <Link href={localePath(locale, "/habibi-in-serengeti")} className="mt-8 inline-flex min-h-[50px] items-center rounded-[2px] bg-linen px-7 text-[15px] text-ink transition-colors hover:bg-sand">
          {HABIBI.banner.cta[locale]}
        </Link>
      </div>
    </section>
  );
}

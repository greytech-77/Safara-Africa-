"use client";
import Image from "next/image";
import { useEffect, useRef } from "react";
import { Play, X } from "lucide-react";
import type { Locale } from "@/i18n/config";
import { HABIBI, type HabibiGuide } from "@/content/habibi";
import { track } from "@/lib/track";

const t = HABIBI.guides;

// One Arabic-speaking guide: portrait, both names, dialect, years and parks, and an optional greeting video
// in a modal <dialog> (Esc closes it; captions in Arabic and English).
export default function GuideCard({ guide, locale }: { guide: HabibiGuide; locale: Locale }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const video = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    const onClose = () => video.current?.pause();
    d.addEventListener("close", onClose);
    return () => d.removeEventListener("close", onClose);
  }, []);

  const openVideo = () => {
    dialog.current?.showModal();
    video.current?.play().catch(() => {});
    track("guide_video_play", { guide: guide.nameEn, language: locale });
  };

  return (
    <li className="border border-line bg-white p-6 text-center">
      <div className="relative mx-auto h-[260px] w-[200px] overflow-hidden rounded-[2px]">
        <Image src={guide.photo} alt={locale === "ar" ? guide.nameAr : guide.nameEn} fill sizes="200px" className="object-cover" />
      </div>
      <h3 className="mt-5 font-serif text-[26px] font-medium leading-tight text-ink">
        <span lang="en" dir="ltr" className="block">{guide.nameEn}</span>
        <span lang="ar" dir="rtl" className="block font-[family-name:var(--font-amiri)] text-[24px] font-bold">{guide.nameAr}</span>
      </h3>
      <dl className="mt-4 space-y-1 text-[15px] text-body">
        <div><dt className="inline text-stone">{t.dialect[locale]}: </dt><dd className="inline">{guide.dialect[locale]}</dd></div>
        <div><dt className="inline text-stone">{t.years[locale]}: </dt><dd className="inline">{guide.years}</dd></div>
        <div><dt className="inline text-stone">{t.parks[locale]}: </dt><dd className="inline">{guide.parks[locale]}</dd></div>
      </dl>
      {guide.videoUrl && (
        <>
          <button type="button" onClick={openVideo} className="mt-5 inline-flex min-h-[44px] items-center gap-2 text-[15px] text-ink underline decoration-gold-light underline-offset-4 hover:decoration-ink">
            <Play aria-hidden size={16} strokeWidth={1.5} className="rtl:-scale-x-100" />
            {t.video[locale]}
          </button>
          <dialog ref={dialog} aria-label={`${t.video[locale]}: ${locale === "ar" ? guide.nameAr : guide.nameEn}`} className="m-auto w-[min(900px,92vw)] bg-transparent p-0 backdrop:bg-black/80">
            <form method="dialog" className="flex justify-end">
              <button aria-label={t.close[locale]} className="grid size-11 place-items-center text-white"><X size={26} /></button>
            </form>
            <video ref={video} src={guide.videoUrl} controls playsInline className="w-full bg-black">
              {guide.captionsAr && <track kind="captions" src={guide.captionsAr} srcLang="ar" label="العربية" default={locale === "ar"} />}
              {guide.captionsEn && <track kind="captions" src={guide.captionsEn} srcLang="en" label="English" default={locale === "en"} />}
            </video>
          </dialog>
        </>
      )}
    </li>
  );
}

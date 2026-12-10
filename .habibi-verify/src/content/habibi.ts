// Habibi in Serengeti (حبيبي في سيرينغيتي): Safara's safaris for travellers from the Gulf and the Arab world.
// One page in two languages (/habibi-in-serengeti and /ar/habibi-in-serengeti); every text has an `en` and an `ar`.
//
// BEFORE LAUNCH
// - All Arabic text is a first draft: it must be reviewed by a native Gulf Arabic speaker. No machine translation.
// - Items marked [PLACEHOLDER] or "[confirm …]" must be replaced; the page must not go live while they show.
// - Prices come from the tours data (basedOnTourSlug), so a price change there updates this page.
// - Guides, checked lodges and the guest review stay hidden until real, confirmed entries are added.
import { getTour } from "./tours";
import { img } from "./site";
import type { Locale } from "@/i18n/config";

export type T = { en: string; ar: string };
export type TList = { en: string[]; ar: string[] };
export const pick = (t: T, locale: Locale) => t[locale];

const A = (f: string) => `/images/accomodations/${f}`;

// ─── TYPES ──────────────────────────────────────────────────────────────────────────────────────────────────

export type HabibiPackage = {
  id: string; // anchor, the same in both languages: /habibi-in-serengeti#family-zanzibar
  basedOnTourSlug?: string; // price and day plan source
  usdFrom?: number; // only if there is no tour
  days?: number; // undefined = flexible
  image: string;
  imageAlt: T;
  tag: T;
  title: T;
  route: T;
  plan: { when: T; title: T; note: T }[];
  faith: T;
  included: TList;
  bestMonths: T;
  order: number;
};

export type HabibiGuide = { nameEn: string; nameAr: string; photo: string; dialect: T; years: number; parks: T; videoUrl?: string; captionsEn?: string; captionsAr?: string };
export type HabibiHoliday = { key: string; year: number; name: T; when: T; title: T; text: T; tip: T; image: string; imageAlt: T };
export type HabibiFlight = { from: T; to: T; airline: T; duration?: T };

// ─── PRICES AND CURRENCIES ──────────────────────────────────────────────────────────────────────────────────

export const CURRENCIES = ["USD", "SAR", "AED", "QAR"] as const;
export type Currency = (typeof CURRENCIES)[number];
// fixed pegged rates per US dollar (for guidance only; prices are set in USD)
export const RATES: Record<Currency, number> = { USD: 1, SAR: 3.75, AED: 3.6725, QAR: 3.64 };
export const CURRENCY_LABEL: Record<Currency, T> = {
  USD: { en: "USD", ar: "دولار" },
  SAR: { en: "SAR", ar: "ريال" },
  AED: { en: "AED", ar: "درهم" },
  QAR: { en: "QAR", ar: "ريال قطري" },
};
const AR_SYMBOL: Record<Currency, string> = { USD: "$", SAR: "ر.س", AED: "د.إ", QAR: "ر.ق" };
export const DEFAULT_CURRENCY: Record<Locale, Currency> = { en: "USD", ar: "SAR" };
// phone country code suggested by the chosen currency
export const DIAL_CODE: Record<Currency, string> = { USD: "", SAR: "+966", AED: "+971", QAR: "+974" };

// rounded to the nearest 5; Western digits in both languages
export function formatPrice(usd: number, currency: Currency, locale: Locale) {
  const n = currency === "USD" ? usd : Math.round((usd * RATES[currency]) / 5) * 5;
  const num = n.toLocaleString("en-US");
  if (currency === "USD") return `$${num}`;
  return locale === "ar" ? `${num} ${AR_SYMBOL[currency]}` : `${currency} ${num}`;
}

export const packageUsd = (p: HabibiPackage) => (p.basedOnTourSlug ? getTour(p.basedOnTourSlug)?.price : undefined) ?? p.usdFrom;

// "11 days" / «11 يومًا» (Arabic number agreement: 3–10 → أيام, 11+ → يومًا)
export function daysLabel(days: number | undefined, locale: Locale) {
  if (!days) return locale === "ar" ? "المدة مرنة" : "Flexible length";
  if (locale === "en") return `${days} ${days === 1 ? "day" : "days"}`;
  if (days === 1) return "يوم واحد";
  if (days === 2) return "يومان";
  return days <= 10 ? `${days} أيام` : `${days} يومًا`;
}

// ─── PAGE TEXT ──────────────────────────────────────────────────────────────────────────────────────────────

export const HABIBI = {
  markAr: "حبيبي في سيرينغيتي",
  markEn: "Habibi in Serengeti",
  meta: {
    title: { en: "Habibi in Serengeti | Tanzania safaris with Arabic-speaking guides and halal meals", ar: "حبيبي في سيرينغيتي | سفاري تنزانيا مع مرشدين عرب ووجبات حلال" },
    description: {
      en: "Private Tanzania safaris for families and couples from the Gulf: Arabic-speaking guides, halal meals, days planned around the prayers, and Zanzibar.",
      ar: "سفاري تنزانيا الخاصة للعائلات والأزواج من الخليج: مرشد يتحدث العربية، وجبات حلال، أيام مرتّبة حول أوقات الصلاة، ورحلات عائلية إلى زنجبار.",
    },
  },
  hero: {
    image: img("1580145575237-75fec2a0320b", 2400), // [PLACEHOLDER] a Gulf family on a private game drive, elephants close by, golden light
    alt: { en: "Private safari vehicles among the herds on the Serengeti plains", ar: "سيارات سفاري خاصة بين القطعان في سهول سيرينغيتي" },
    tagline: { en: "Your Tanzania safari, in your language and your way", ar: "سفاري تنزانيا بلغتك، على طريقتك" },
    text: {
      en: "Private safaris for families and couples from the Gulf and the Arab world: guided in Arabic, with halal meals and days planned around the prayers.",
      ar: "رحلات سفاري خاصة للعائلات والأزواج من الخليج والعالم العربي: بإرشاد باللغة العربية، مع وجبات حلال وأيام مرتّبة حول أوقات الصلاة.",
    },
    plan: { en: "Plan with our Arabic team", ar: "خطّطوا مع فريقنا العربي" },
    whatsapp: { en: "WhatsApp in Arabic", ar: "واتساب بالعربية" },
    trust: [
      { en: "Arabic-speaking guides", ar: "مرشدون يتحدثون العربية" },
      { en: "Halal meals", ar: "وجبات حلال" },
      { en: "Prayer times respected", ar: "احترام أوقات الصلاة" },
      { en: "Private vehicles and villas", ar: "سيارات وفلل خاصة" },
      { en: "Direct flights from Doha and Dubai", ar: "رحلات مباشرة من الدوحة ودبي" },
    ],
  },
  guides: {
    label: { en: "Your guides", ar: "مرشدوكم" },
    title: { en: "Meet the people", ar: "تعرّفوا على" },
    italic: { en: "who will guide you", ar: "من سيرافقكم" },
    line: {
      en: "Not ‘a guide on request’: real people, by name, who speak your language and know the parks by heart.",
      ar: "ليس «مرشدًا عند الطلب»، بل أشخاص حقيقيون بأسمائهم، يتحدثون لغتكم ويعرفون المحميات عن ظهر قلب.",
    },
    dialect: { en: "Arabic", ar: "اللهجة" },
    years: { en: "years guiding", ar: "سنوات الخبرة" },
    parks: { en: "Knows best", ar: "أكثر ما يعرفه" },
    video: { en: "Watch a greeting in Arabic", ar: "شاهدوا تحية بالعربية" },
    close: { en: "Close video", ar: "إغلاق الفيديو" },
  },
  faith: {
    title: { en: "Planned around", ar: "مخطّطة حول" },
    italic: { en: "your faith and your family", ar: "إيمانكم وعائلتكم" },
    items: [
      { title: { en: "Halal meals", ar: "وجبات حلال" }, text: { en: "We suggest lodges whose kitchens confirm halal meals in writing, and we brief each kitchen on your family before you arrive.", ar: "نقترح نُزُلًا تؤكّد مطابخها الوجبات الحلال كتابيًا، ونُبلغ كل مطبخ بتفاصيل عائلتكم قبل وصولكم." } },
      { title: { en: "Prayer, on time", ar: "الصلاة في وقتها" }, text: { en: "Your guide plans each day around the five prayers and stops in a quiet, safe place. Prayer mats and water for wudu travel in the vehicle.", ar: "يرتّب مرشدكم كل يوم حول الصلوات الخمس ويتوقف في مكان هادئ وآمن. سجادات الصلاة وماء الوضوء معكم في السيارة." } },
      { title: { en: "Privacy", ar: "الخصوصية" }, text: { en: "Your own vehicle and guide, and where possible villas and tents set apart from other guests.", ar: "سيارتكم ومرشدكم الخاصّان، وحيثما أمكن فلل وخيام بعيدة عن بقية النزلاء." } },
      { title: { en: "Alcohol-free stays", ar: "إقامة خالية من الكحول" }, text: { en: "On request we ask lodges to empty the minibar and serve no alcohol at your table.", ar: "عند الطلب نطلب من النُّزُل إفراغ الثلاجة الصغيرة وعدم تقديم الكحول على مائدتكم." } },
      { title: { en: "For every generation", ar: "لكل الأجيال" }, text: { en: "Shorter drives, rest in the heat of the day and rooms close together, for grandparents and young children alike.", ar: "جولات أقصر، وراحة في وقت الظهيرة، وغرف متقاربة، للأجداد والأطفال على حدّ سواء." } },
      { title: { en: "Ramadan and Eid", ar: "رمضان والعيد" }, text: { en: "Game drives timed around suhoor and iftar, and a special family dinner for Eid.", ar: "جولات السفاري مرتّبة حول السحور والإفطار، وعشاء عائلي خاص في العيد." } },
    ],
  },
  prayers: {
    label: { en: "A day on safari", ar: "يوم في السفاري" },
    title: { en: "Built around", ar: "مبنيّ حول" },
    italic: { en: "the five prayers", ar: "الصلوات الخمس" },
    text: {
      en: "Your guide keeps the day’s prayer times and plans the drives around them, so you never have to choose between the herds and the prayer.",
      ar: "يحفظ مرشدكم أوقات الصلاة لكل يوم ويرتّب الجولات حولها، فلا تضطرون أبدًا للاختيار بين مشاهدة القطعان والصلاة.",
    },
    image: A("Legendary-Lodge-Arusha-Sunrise.jpg"), // [PLACEHOLDER] a prayer mat on a lodge deck at sunrise
    imageAlt: { en: "Sunrise over the gardens of a lodge", ar: "شروق الشمس فوق حدائق أحد النُّزُل" },
    steps: [
      { time: { en: "Before sunrise", ar: "قبل الشروق" }, prayer: "الفجر", kind: "prayer", line: { en: "Fajr, then coffee at first light", ar: "صلاة الفجر، ثم القهوة مع أول ضوء" } },
      { time: { en: "Morning", ar: "الصباح" }, prayer: "", kind: "drive", line: { en: "Morning game drive, when the animals are most active", ar: "جولة السفاري الصباحية، حين تكون الحيوانات في أوج نشاطها" } },
      { time: { en: "Midday", ar: "الظهيرة" }, prayer: "الظهر", kind: "prayer", line: { en: "Dhuhr and a halal lunch at the lodge", ar: "صلاة الظهر وغداء حلال في النُّزُل" } },
      { time: { en: "Afternoon", ar: "العصر" }, prayer: "العصر", kind: "prayer", line: { en: "Asr, then the afternoon drive", ar: "صلاة العصر، ثم جولة ما بعد الظهر" } },
      { time: { en: "Sunset", ar: "الغروب" }, prayer: "المغرب", kind: "prayer", line: { en: "Maghrib on the plains as the sun goes down", ar: "صلاة المغرب في السهول مع غروب الشمس" } },
      { time: { en: "Evening", ar: "المساء" }, prayer: "العشاء", kind: "prayer", line: { en: "Isha and a private family dinner", ar: "صلاة العشاء وعشاء عائلي خاص" } },
    ] as { time: T; prayer: string; kind: "prayer" | "drive"; line: T }[],
  },
  gulf: {
    title: { en: "From the Gulf", ar: "من الخليج" },
    italic: { en: "to the Serengeti", ar: "إلى سيرينغيتي" },
    text: {
      en: "Saudi Arabia, Qatar, Kuwait and Bahrain share Tanzania’s time zone, and the UAE and Oman are only one hour ahead: no jet lag, even for the youngest travellers.",
      ar: "تشترك السعودية وقطر والكويت والبحرين في التوقيت نفسه مع تنزانيا، والإمارات وعُمان تسبقانها بساعة واحدة فقط: لا إرهاق من فرق التوقيت، حتى لأصغر المسافرين.",
    },
    visa: {
      en: "[PLACEHOLDER] Visa rules for each nationality, to be confirmed. Most visitors apply online for the Tanzania e-visa before travelling.",
      ar: "[PLACEHOLDER] شروط التأشيرة لكل جنسية، يُرجى تأكيدها. يتقدّم معظم الزوار بطلب التأشيرة الإلكترونية لتنزانيا قبل السفر.",
    },
    routesLabel: { en: "Flights we know well", ar: "رحلات نعرفها جيدًا" },
    note: { en: "Routes and times change: always check with the airline.", ar: "المسارات والأوقات قابلة للتغيير: تحقّقوا دائمًا مع شركة الطيران." },
  },
  calendar: {
    title: { en: "When to come,", ar: "متى تأتون،" },
    italic: { en: "by your calendar", ar: "حسب تقويمكم" },
    label: { en: "Holidays", ar: "العطلات" },
    tip: { en: "Our tip", ar: "نصيحتنا" },
    moon: { en: "Eid dates depend on the moon sighting.", ar: "تعتمد مواعيد العيد على رؤية الهلال." },
  },
  packages: {
    labelAr: "باقات حبيبي",
    title: { en: "The Habibi packages,", ar: "باقات حبيبي" },
    italic: { en: "everything arranged for you", ar: "كل شيء مرتّب لكم" },
    currency: { en: "Currency", ar: "العملة" },
    from: { en: "from, per person", ar: "ابتداءً من، للشخص" },
    onRequest: { en: "Price on request", ar: "السعر عند الطلب" },
    note: {
      en: "Prices per person in US dollars, sharing. Other currencies are for guidance only.",
      ar: "الأسعار للشخص الواحد بالدولار الأمريكي، على أساس الإقامة المشتركة. العملات الأخرى للاسترشاد فقط.",
    },
    route: { en: "Route", ar: "المسار" },
    plan: { en: "Day by day", ar: "يومًا بيوم" },
    faith: { en: "Faith and family", ar: "الإيمان والعائلة" },
    included: { en: "Included", ar: "يشمل" },
    best: { en: "Best months", ar: "أفضل الأشهر" },
    book: { en: "Book this package", ar: "احجزوا هذه الباقة" },
    ask: { en: "Ask on WhatsApp in Arabic", ar: "اسألوا عبر واتساب بالعربية" },
    share: { en: "Copy link to this package", ar: "نسخ رابط هذه الباقة" },
    copied: { en: "Link copied", ar: "تم نسخ الرابط" },
    waHello: "السلام عليكم، أرغب في معرفة المزيد عن باقة: ",
  },
  lodges: {
    title: { en: "Lodges we have", ar: "نُزُل" },
    italic: { en: "checked for you", ar: "تحقّقنا منها لأجلكم" },
    line: { en: "Each one has confirmed halal meals, privacy and alcohol-free stays in writing.", ar: "أكّد كلٌّ منها كتابيًا توفير الوجبات الحلال والخصوصية والإقامة الخالية من الكحول." },
  },
  zanzibar: {
    image: img("1621583628955-42fbc37bf424", 1400), // [PLACEHOLDER] a carved Stone Town door and a minaret
    imageAlt: { en: "Boats on turquoise water off a white beach on Zanzibar", ar: "قوارب على مياه فيروزية قرب شاطئ أبيض في زنجبار" },
    title: { en: "Zanzibar,", ar: "زنجبار،" },
    italic: { en: "a familiar welcome", ar: "ترحيب مألوف" },
    text: [
      {
        en: "The call to prayer rises over the rooftops of Stone Town, where carved doors and old merchant houses recall centuries of trade with Oman and the Gulf. Halal food is everywhere on the island.",
        ar: "يرتفع الأذان فوق أسطح ستون تاون، حيث الأبواب المنقوشة وبيوت التجار القديمة تروي قرونًا من التجارة مع عُمان والخليج. والطعام الحلال متوفّر في كل مكان على الجزيرة.",
      },
      {
        en: "After the safari, a private villa with its own pool, a warm sea and slow family days: the perfect end to the journey.",
        ar: "بعد السفاري، فيلا خاصة بمسبحها، وبحر دافئ، وأيام عائلية هادئة: الختام المثالي للرحلة.",
      },
    ],
  },
  faq: {
    title: { en: "Questions", ar: "أسئلة" },
    italic: { en: "families ask", ar: "تطرحها العائلات" },
    items: [
      { q: { en: "Is the food really halal?", ar: "هل الطعام حلال فعلًا؟" }, a: { en: "We only suggest lodges that confirm halal meals in writing, and we brief each kitchen before you arrive. If a camp cannot confirm, we tell you and suggest another.", ar: "لا نقترح إلا النُّزُل التي تؤكّد الوجبات الحلال كتابيًا، ونُبلغ كل مطبخ قبل وصولكم. وإن لم يستطع مخيّم التأكيد، نُخبركم ونقترح بديلًا." } },
      { q: { en: "How do we pray during game drives?", ar: "كيف نصلّي أثناء جولات السفاري؟" }, a: { en: "Your guide knows each day’s prayer times and stops in a quiet, safe place. Prayer mats and water for wudu are in the vehicle, and we show you the qibla.", ar: "يعرف مرشدكم أوقات الصلاة لكل يوم ويتوقف في مكان هادئ وآمن. سجادات الصلاة وماء الوضوء في السيارة، ونرشدكم إلى اتجاه القبلة." } },
      { q: { en: "Can women in our family have privacy?", ar: "هل تتوفّر الخصوصية للنساء في عائلتنا؟" }, a: { en: "Yes. Your vehicle, guide and plan are private, and we choose villas and tents set apart where we can. [PLACEHOLDER] Female guide option, only if it can really be offered.", ar: "نعم. سيارتكم ومرشدكم وبرنامجكم خاصة بكم، ونختار فللًا وخيامًا منعزلة حيثما أمكن. [PLACEHOLDER] خيار المرشدة، فقط إن كان متاحًا فعلًا." } },
      { q: { en: "Is it suitable for children and grandparents?", ar: "هل الرحلة مناسبة للأطفال والأجداد؟" }, a: { en: "Yes. We keep drives shorter, plan rest in the heat of the day and choose lodges with rooms close together.", ar: "نعم. نجعل الجولات أقصر، ونخطّط للراحة في وقت الظهيرة، ونختار نُزُلًا بغرف متقاربة." } },
      { q: { en: "Can we travel during Ramadan?", ar: "هل يمكننا السفر في رمضان؟" }, a: { en: "Yes. We time the drives around suhoor and iftar and ask the lodges for early and late meals. In 2027 Ramadan is expected to begin around 8 February, depending on the moon sighting.", ar: "نعم. نرتّب الجولات حول السحور والإفطار ونطلب من النُّزُل وجبات مبكرة ومتأخرة. يُتوقّع أن يبدأ رمضان 2027 في حوالي 8 فبراير، حسب رؤية الهلال." } },
      { q: { en: "How do we pay?", ar: "كيف ندفع؟" }, a: { en: "[PLACEHOLDER] Payment methods and deposit terms, to be confirmed by the Safara team.", ar: "[PLACEHOLDER] طرق الدفع وشروط العربون، يُرجى تأكيدها من فريق سفارا." } },
    ],
  },
  closing: {
    welcome: "أهلاً وسهلاً بكم في تنزانيا",
    title: { en: "Plan your safari in Arabic, with people who understand", ar: "خطّطوا لرحلتكم بالعربية، مع فريق يفهمكم" },
    line: { en: "We reply within one working day, in your time zone.", ar: "نردّ خلال يوم عمل واحد، وفي توقيتكم." },
    plan: { en: "Plan your journey", ar: "خطّطوا رحلتكم" },
    trust: { en: "[TALA licence no.] · TATO member · Secure payment", ar: "[رقم ترخيص TALA] · عضو في TATO · دفع آمن" },
    image: img("1707410436272-1bcc71ecafb3", 2000),
    imageAlt: { en: "Hot-air balloons over a river at sunrise", ar: "مناطيد فوق نهر عند الشروق" },
  },
  whatsappHello: "السلام عليكم، أرغب في التخطيط لرحلة سفاري مع حبيبي في سيرينغيتي.",
  banner: {
    text: { en: "Habibi in Serengeti: safaris with Arabic-speaking guides, halal meals and prayer times respected.", ar: "حبيبي في سيرينغيتي: رحلات سفاري مع مرشدين يتحدثون العربية، ووجبات حلال، واحترام أوقات الصلاة." },
    cta: { en: "Discover Habibi in Serengeti", ar: "اكتشفوا حبيبي في سيرينغيتي" },
  },
};

// ─── GUIDES (real, confirmed guides only; the section is hidden while this is empty) ────────────────────────
// e.g. { nameEn: "…", nameAr: "…", photo: "/images/team/….jpg", dialect: { en: "Gulf Arabic", ar: "خليجية" }, years: 12,
//        parks: { en: "Serengeti, Ngorongoro", ar: "سيرينغيتي، نغورونغورو" }, videoUrl: "/videos/….mp4",
//        captionsEn: "/videos/….en.vtt", captionsAr: "/videos/….ar.vtt" }
export const guides: HabibiGuide[] = [];

// ─── FLIGHTS (confirm every route and time with the airlines before publishing) ──────────────────────────────
export const flights: HabibiFlight[] = [
  { from: { en: "Doha", ar: "الدوحة" }, to: { en: "Zanzibar", ar: "زنجبار" }, airline: { en: "Qatar Airways, nonstop", ar: "الخطوط الجوية القطرية، مباشرة" }, duration: { en: "about 6 hours", ar: "حوالي 6 ساعات" } },
  { from: { en: "Doha", ar: "الدوحة" }, to: { en: "Kilimanjaro", ar: "كليمنجارو" }, airline: { en: "Qatar Airways", ar: "الخطوط الجوية القطرية" }, duration: { en: "[PLACEHOLDER] time", ar: "[PLACEHOLDER] المدة" } },
  { from: { en: "Dubai", ar: "دبي" }, to: { en: "Zanzibar, Kilimanjaro", ar: "زنجبار، كليمنجارو" }, airline: { en: "flydubai", ar: "فلاي دبي" }, duration: { en: "[PLACEHOLDER] time", ar: "[PLACEHOLDER] المدة" } },
  { from: { en: "Muscat", ar: "مسقط" }, to: { en: "Zanzibar", ar: "زنجبار" }, airline: { en: "Oman Air", ar: "الطيران العُماني" }, duration: { en: "[PLACEHOLDER] time", ar: "[PLACEHOLDER] المدة" } },
  { from: { en: "Riyadh, Jeddah, Kuwait", ar: "الرياض، جدة، الكويت" }, to: { en: "Zanzibar, Kilimanjaro", ar: "زنجبار، كليمنجارو" }, airline: { en: "One connection via Doha or Dubai", ar: "توقّف واحد عبر الدوحة أو دبي" } },
];

// ─── HOLIDAYS (update the Eid entries every year; Eid dates depend on the moon sighting) ─────────────────────
export const holidays: HabibiHoliday[] = [
  {
    key: "summer", year: 2027,
    name: { en: "Summer holidays", ar: "العطلة الصيفية" },
    when: { en: "July – August", ar: "يوليو – أغسطس" },
    title: { en: "The Great Migration river crossings", ar: "عبور قطعان الهجرة الكبرى للأنهار" },
    text: { en: "The herds reach the northern Serengeti and cross the Mara River: the most dramatic sight of the year, in the dry season.", ar: "تصل القطعان إلى شمال سيرينغيتي وتعبر نهر مارا: أكثر المشاهد إثارة في العام، في موسم الجفاف." },
    tip: { en: "Book 6 to 12 months ahead: the best camps fill first.", ar: "احجزوا قبل 6 إلى 12 شهرًا: أفضل المخيّمات تمتلئ أولًا." },
    image: img("1564101160531-4838e8a5f4e7", 1200),
    imageAlt: { en: "Wildebeest crossing a river during the Great Migration", ar: "حيوانات النو تعبر النهر خلال الهجرة الكبرى" },
  },
  {
    key: "winter", year: 2027,
    name: { en: "Winter break", ar: "عطلة الشتاء" },
    when: { en: "December – January", ar: "ديسمبر – يناير" },
    title: { en: "Green plains and the first calves", ar: "سهول خضراء وأولى المواليد" },
    text: { en: "The short rains turn the plains green and the herds gather in the south. A good time to add Zanzibar.", ar: "تكسو الأمطار القصيرة السهول بالخضرة وتتجمّع القطعان في الجنوب. وقت مناسب لإضافة زنجبار." },
    tip: { en: "Pair the safari with a few days on Zanzibar, when the sea is calm.", ar: "اجمعوا السفاري مع بضعة أيام في زنجبار، حين يكون البحر هادئًا." },
    image: img("1664793484534-497c51a08efb", 1200),
    imageAlt: { en: "Zebras on green plains in the wet season", ar: "حمير وحشية في السهول الخضراء في موسم الأمطار" },
  },
  {
    key: "eid-al-fitr", year: 2027,
    name: { en: "Eid al-Fitr 2027", ar: "عيد الفطر 2027" },
    when: { en: "Around 9 – 10 March", ar: "حوالي 9 – 10 مارس" },
    title: { en: "Calving season", ar: "موسم الولادة" },
    text: { en: "Thousands of wildebeest calves are born on the southern plains, and the big cats are never far away. Ramadan is expected to begin around 8 February 2027.", ar: "تولد آلاف صغار النو في السهول الجنوبية، والقطط الكبيرة دائمًا على مقربة. يُتوقّع أن يبدأ رمضان في حوالي 8 فبراير 2027." },
    tip: { en: "Celebrate Eid with a private family dinner under the stars.", ar: "احتفلوا بالعيد بعشاء عائلي خاص تحت النجوم." },
    image: img("1518459384564-ecfd8e80721f", 1200),
    imageAlt: { en: "Wildebeest grazing on open golden plains", ar: "حيوانات النو ترعى في السهول الذهبية المفتوحة" },
  },
  {
    key: "eid-al-adha", year: 2027,
    name: { en: "Eid al-Adha 2027", ar: "عيد الأضحى 2027" },
    when: { en: "Around 16 – 17 May", ar: "حوالي 16 – 17 مايو" },
    title: { en: "The green season", ar: "الموسم الأخضر" },
    text: { en: "The long rains: lush landscapes and fewer visitors, but some camps close for the season.", ar: "موسم الأمطار الطويلة: طبيعة خضراء وزوّار أقل، لكن بعض المخيّمات تُغلق خلال هذا الموسم." },
    tip: { en: "Choose a shorter safari with Zanzibar, or a fly-in trip.", ar: "اختاروا سفاري أقصر مع زنجبار، أو رحلة بالطيران الداخلي." },
    image: img("1575999502951-4ab25b5ca889", 1200),
    imageAlt: { en: "Turquoise water and a white-sand beach on Zanzibar", ar: "مياه فيروزية وشاطئ رملي أبيض في زنجبار" },
  },
];

// ─── PACKAGES ───────────────────────────────────────────────────────────────────────────────────────────────
// Day plans follow the source tour itineraries; lines marked "[confirm against the itinerary]" still need checking.
const stdIncluded: TList = {
  en: ["Private vehicle and Arabic-speaking guide", "Lodges and halal meals as listed", "Park, conservation and crater fees", "Drinking water in the vehicle", "Airport transfers"],
  ar: ["سيارة خاصة ومرشد يتحدث العربية", "الإقامة والوجبات الحلال كما هو مذكور", "رسوم المحميات والحفاظ على البيئة والفوهة", "مياه الشرب في السيارة", "التنقّل من المطار وإليه"],
};

export const packages: HabibiPackage[] = [
  {
    id: "family-zanzibar", order: 1, basedOnTourSlug: "safari-and-zanzibar-11-days", days: 11,
    image: img("1575999502951-4ab25b5ca889", 400),
    imageAlt: { en: "A white-sand beach on Zanzibar", ar: "شاطئ رملي أبيض في زنجبار" },
    tag: { en: "Family · Eid favourite", ar: "عائلي · المفضّل في العيد" },
    title: { en: "Family Safari & Zanzibar", ar: "سفاري عائلي وزنجبار" },
    route: { en: "Arusha → Tarangire → Ngorongoro highlands → Central Serengeti → Ngorongoro Crater → Zanzibar", ar: "أروشا ← تارانغيري ← مرتفعات نغورونغورو ← وسط سيرينغيتي ← فوهة نغورونغورو ← زنجبار" },
    plan: [
      { when: { en: "Day 1", ar: "اليوم 1" }, title: { en: "Arrive in Arusha", ar: "الوصول إلى أروشا" }, note: { en: "Met at Kilimanjaro Airport; a quiet evening at the hotel.", ar: "استقبال في مطار كليمنجارو؛ أمسية هادئة في الفندق." } },
      { when: { en: "Day 2", ar: "اليوم 2" }, title: { en: "Tarangire", ar: "تارانغيري" }, note: { en: "Elephants along the river; Dhuhr and a halal lunch at the lodge.", ar: "الفيلة على ضفاف النهر؛ صلاة الظهر وغداء حلال في النُّزُل." } },
      { when: { en: "Day 3", ar: "اليوم 3" }, title: { en: "Ngorongoro highlands", ar: "مرتفعات نغورونغورو" }, note: { en: "Cool green hills and a farmhouse lodge near Karatu.", ar: "تلال خضراء معتدلة ونُزُل ريفي قرب كاراتو." } },
      { when: { en: "Days 4 – 6", ar: "الأيام 4 – 6" }, title: { en: "Central Serengeti", ar: "وسط سيرينغيتي" }, note: { en: "Game drives timed around the prayers, with rest in the heat of the day.", ar: "جولات سفاري مرتّبة حول أوقات الصلاة، مع راحة وقت الظهيرة." } },
      { when: { en: "Day 7", ar: "اليوم 7" }, title: { en: "Ngorongoro rim", ar: "حافة نغورونغورو" }, note: { en: "A lodge on the crater rim, with views at Maghrib.", ar: "نُزُل على حافة الفوهة، بإطلالة وقت المغرب." } },
      { when: { en: "Day 8", ar: "اليوم 8" }, title: { en: "Ngorongoro Crater, then Zanzibar", ar: "فوهة نغورونغورو ثم زنجبار" }, note: { en: "A morning in the crater, then a short flight to the coast.", ar: "صباح في الفوهة، ثم رحلة طيران قصيرة إلى الساحل." } },
      { when: { en: "Days 9 – 10", ar: "الأيام 9 – 10" }, title: { en: "Zanzibar", ar: "زنجبار" }, note: { en: "Beach days as a family; halal food across the island.", ar: "أيام عائلية على الشاطئ؛ طعام حلال في كل أنحاء الجزيرة." } },
      { when: { en: "Day 11", ar: "اليوم 11" }, title: { en: "Fly home", ar: "العودة" }, note: { en: "Transfer to Zanzibar airport.", ar: "التوصيل إلى مطار زنجبار." } },
    ],
    faith: { en: "Family rooms or connecting tents, halal meals confirmed at every stop, and shorter drives for the youngest and the oldest.", ar: "غرف عائلية أو خيام متّصلة، ووجبات حلال مؤكّدة في كل محطة، وجولات أقصر للصغار والكبار." },
    included: { en: [...stdIncluded.en, "Flight to Zanzibar and transfers on the island"], ar: [...stdIncluded.ar, "رحلة الطيران إلى زنجبار والتنقّل على الجزيرة"] },
    bestMonths: { en: "June to October, and December to February", ar: "من يونيو إلى أكتوبر، ومن ديسمبر إلى فبراير" },
  },
  {
    id: "short-break", order: 2, basedOnTourSlug: "serengeti-ngorongoro-4-days", days: 4,
    image: img("1507088164404-020d1e905959", 400),
    imageAlt: { en: "A pride of lionesses walking through dry grass", ar: "مجموعة من اللبؤات تسير بين العشب الجاف" },
    tag: { en: "Short break from the Gulf", ar: "عطلة قصيرة من الخليج" },
    title: { en: "Serengeti & Ngorongoro", ar: "سيرينغيتي ونغورونغورو" },
    route: { en: "Arusha → Central Serengeti → Ngorongoro Crater → Arusha", ar: "أروشا ← وسط سيرينغيتي ← فوهة نغورونغورو ← أروشا" },
    plan: [
      { when: { en: "Day 1", ar: "اليوم 1" }, title: { en: "Arusha to the Serengeti", ar: "من أروشا إلى سيرينغيتي" }, note: { en: "[confirm against the itinerary] Into the Serengeti, with stops for Dhuhr and lunch on the way.", ar: "[يُرجى التأكيد مع البرنامج] الانطلاق إلى سيرينغيتي، مع توقّف لصلاة الظهر والغداء في الطريق." } },
      { when: { en: "Day 2", ar: "اليوم 2" }, title: { en: "Central Serengeti", ar: "وسط سيرينغيتي" }, note: { en: "A full day on the plains, planned around the prayers.", ar: "يوم كامل في السهول، مرتّب حول أوقات الصلاة." } },
      { when: { en: "Day 3", ar: "اليوم 3" }, title: { en: "To the Ngorongoro rim", ar: "إلى حافة نغورونغورو" }, note: { en: "A morning drive, then up to the crater rim for the night.", ar: "جولة صباحية، ثم الصعود إلى حافة الفوهة للمبيت." } },
      { when: { en: "Day 4", ar: "اليوم 4" }, title: { en: "Ngorongoro Crater, back to Arusha", ar: "فوهة نغورونغورو والعودة إلى أروشا" }, note: { en: "Down into the crater at first light, then back for your flight.", ar: "النزول إلى الفوهة مع أول ضوء، ثم العودة للحاق برحلتكم." } },
    ],
    faith: { en: "Short enough for a long weekend, with halal meals and time to pray built into each day.", ar: "قصيرة بما يناسب عطلة نهاية أسبوع طويلة، مع وجبات حلال ووقت للصلاة في كل يوم." },
    included: stdIncluded,
    bestMonths: { en: "All year; June to October for dry, clear days", ar: "طوال العام؛ ومن يونيو إلى أكتوبر لأيام جافة وصافية" },
  },
  {
    id: "honeymoon", order: 3,
    image: A("four season night.jpg"),
    imageAlt: { en: "A candlelit table beside a pool at sunset", ar: "طاولة على ضوء الشموع بجانب مسبح عند الغروب" },
    tag: { en: "Honeymoon", ar: "شهر العسل" },
    title: { en: "Safari & Private Villa", ar: "سفاري وفيلا خاصة" },
    route: { en: "Serengeti → Zanzibar", ar: "سيرينغيتي ← زنجبار" },
    plan: [
      { when: { en: "First days", ar: "الأيام الأولى" }, title: { en: "A private camp in the Serengeti", ar: "مخيّم خاص في سيرينغيتي" }, note: { en: "[PLACEHOLDER] Honeymoon itinerary to be confirmed. Game drives for two and a dinner under the stars.", ar: "[PLACEHOLDER] برنامج شهر العسل، يُرجى تأكيده. جولات سفاري لشخصين وعشاء تحت النجوم." } },
      { when: { en: "Then", ar: "ثم" }, title: { en: "Fly to Zanzibar", ar: "الطيران إلى زنجبار" }, note: { en: "A short flight from the plains to the coast.", ar: "رحلة طيران قصيرة من السهول إلى الساحل." } },
      { when: { en: "Last days", ar: "الأيام الأخيرة" }, title: { en: "Your own villa by the sea", ar: "فيلتكم الخاصة على البحر" }, note: { en: "A private pool, halal meals served at the villa, and complete privacy.", ar: "مسبح خاص، ووجبات حلال تُقدَّم في الفيلا، وخصوصية تامة." } },
    ],
    faith: { en: "Complete privacy for the two of you, halal meals and an alcohol-free villa on request.", ar: "خصوصية تامة لكما، ووجبات حلال، وفيلا خالية من الكحول عند الطلب." },
    included: {
      en: ["Private vehicle and Arabic-speaking guide", "Private tented camp and villa with halal meals", "Flight to Zanzibar", "Park fees and all transfers"],
      ar: ["سيارة خاصة ومرشد يتحدث العربية", "مخيّم خاص وفيلا مع وجبات حلال", "رحلة الطيران إلى زنجبار", "رسوم المحميات وجميع التنقّلات"],
    },
    bestMonths: { en: "June to October, and December to February", ar: "من يونيو إلى أكتوبر، ومن ديسمبر إلى فبراير" },
  },
  {
    id: "luxury", order: 4, basedOnTourSlug: "tanzania-luxury", days: 10,
    image: img("1779218449605-792bf0bef5e0", 400),
    imageAlt: { en: "A luxury safari lodge", ar: "نُزُل سفاري فاخر" },
    tag: { en: "Luxury", ar: "فاخرة" },
    title: { en: "Tanzania Luxury Safari", ar: "سفاري تنزانيا الفاخرة" },
    route: { en: "Arusha → Tarangire → Ngorongoro → Central Serengeti", ar: "أروشا ← تارانغيري ← نغورونغورو ← وسط سيرينغيتي" },
    plan: [
      { when: { en: "Day 1", ar: "اليوم 1" }, title: { en: "Arrive in Arusha", ar: "الوصول إلى أروشا" }, note: { en: "VIP welcome at the airport and a night in Arusha.", ar: "استقبال كبار الشخصيات في المطار وليلة في أروشا." } },
      { when: { en: "Days 2 – 3", ar: "اليومان 2 – 3" }, title: { en: "Tarangire", ar: "تارانغيري" }, note: { en: "[confirm against the itinerary] Elephant herds and baobabs, with halal meals at the lodge.", ar: "[يُرجى التأكيد مع البرنامج] قطعان الفيلة وأشجار الباوباب، مع وجبات حلال في النُّزُل." } },
      { when: { en: "Day 4", ar: "اليوم 4" }, title: { en: "Ngorongoro highlands", ar: "مرتفعات نغورونغورو" }, note: { en: "A farm lodge in the green hills.", ar: "نُزُل ريفي بين التلال الخضراء." } },
      { when: { en: "Day 5", ar: "اليوم 5" }, title: { en: "Ngorongoro Crater", ar: "فوهة نغورونغورو" }, note: { en: "A full day in the crater, Dhuhr by the crater lake.", ar: "يوم كامل في الفوهة، وصلاة الظهر بجانب بحيرتها." } },
      { when: { en: "Days 6 – 9", ar: "الأيام 6 – 9" }, title: { en: "Central Serengeti", ar: "وسط سيرينغيتي" }, note: { en: "Private drives and a balloon flight at sunrise, after Fajr.", ar: "جولات خاصة ورحلة منطاد عند الشروق، بعد صلاة الفجر." } },
      { when: { en: "Day 10", ar: "اليوم 10" }, title: { en: "Fly to Arusha", ar: "الطيران إلى أروشا" }, note: { en: "A light-aircraft flight back for your journey home.", ar: "رحلة بطائرة صغيرة للعودة واللحاق برحلتكم." } },
    ],
    faith: { en: "The finest lodges, asked in writing for halal meals and alcohol-free service at your table.", ar: "أرقى النُّزُل، مع طلب كتابي لتوفير الوجبات الحلال وخدمة خالية من الكحول على مائدتكم." },
    included: {
      en: ["Private Arabic-speaking guide and vehicle", "Luxury lodges, full board with halal meals", "Hot-air balloon flight over the Serengeti", "Light-aircraft flight from the Serengeti to Arusha", "All park and crater fees", "VIP meet-and-greet and all transfers"],
      ar: ["مرشد خاص يتحدث العربية وسيارة خاصة", "نُزُل فاخرة بإقامة كاملة ووجبات حلال", "رحلة منطاد فوق سيرينغيتي", "رحلة بطائرة صغيرة من سيرينغيتي إلى أروشا", "جميع رسوم المحميات والفوهة", "استقبال كبار الشخصيات وجميع التنقّلات"],
    },
    bestMonths: { en: "June to October", ar: "من يونيو إلى أكتوبر" },
  },
  {
    id: "kilimanjaro-machame", order: 5, basedOnTourSlug: "kilimanjaro-machame-7-days", days: 7,
    image: img("1489392191049-fc10c97e64b6", 400),
    imageAlt: { en: "Snow-capped Mount Kilimanjaro above the clouds", ar: "قمة كليمنجارو المكسوّة بالثلوج فوق السحاب" },
    tag: { en: "Adventure", ar: "مغامرة" },
    title: { en: "Kilimanjaro, Machame route", ar: "كليمنجارو، طريق ماشامي" },
    route: { en: "Machame Gate → Shira → Barranco → Karanga → Barafu → Uhuru Peak → Mweka Gate", ar: "بوابة ماشامي ← شيرا ← بارانكو ← كارانغا ← بارافو ← قمة أوهورو ← بوابة مويكا" },
    plan: [
      { when: { en: "Day 1", ar: "اليوم 1" }, title: { en: "Machame Gate to Machame Camp", ar: "من بوابة ماشامي إلى مخيّم ماشامي" }, note: { en: "Through the rainforest; halal meals cooked on the mountain.", ar: "عبر الغابة المطيرة؛ وجبات حلال تُطهى على الجبل." } },
      { when: { en: "Day 2", ar: "اليوم 2" }, title: { en: "To Shira 2 Camp", ar: "إلى مخيّم شيرا 2" }, note: { en: "Out of the forest onto the Shira plateau.", ar: "الخروج من الغابة إلى هضبة شيرا." } },
      { when: { en: "Day 3", ar: "اليوم 3" }, title: { en: "Lava Tower to Barranco Camp", ar: "من برج الحمم إلى مخيّم بارانكو" }, note: { en: "Climb high, sleep low, to help you adjust to the altitude.", ar: "الصعود عاليًا والنوم في مكان أدنى، للتأقلم مع الارتفاع." } },
      { when: { en: "Day 4", ar: "اليوم 4" }, title: { en: "Barranco Wall to Karanga Camp", ar: "من جدار بارانكو إلى مخيّم كارانغا" }, note: { en: "A short, steady day.", ar: "يوم قصير وثابت." } },
      { when: { en: "Day 5", ar: "اليوم 5" }, title: { en: "To Barafu Camp", ar: "إلى مخيّم بارافو" }, note: { en: "An early night before the summit.", ar: "نوم مبكر قبل الصعود إلى القمة." } },
      { when: { en: "Day 6", ar: "اليوم 6" }, title: { en: "Uhuru Peak, down to Mweka Camp", ar: "قمة أوهورو، ثم النزول إلى مخيّم مويكا" }, note: { en: "Summit at sunrise, Fajr on the roof of Africa.", ar: "الوصول إلى القمة مع الشروق، وصلاة الفجر على سقف أفريقيا." } },
      { when: { en: "Day 7", ar: "اليوم 7" }, title: { en: "Mweka Gate to Moshi", ar: "من بوابة مويكا إلى موشي" }, note: { en: "Down through the forest and a night in Moshi.", ar: "النزول عبر الغابة وليلة في موشي." } },
    ],
    faith: { en: "An Arabic-speaking mountain guide, halal meals from the mountain cook, and walking days that leave time to pray.", ar: "مرشد جبلي يتحدث العربية، ووجبات حلال من طاهي الجبل، وأيام مشي تترك وقتًا للصلاة." },
    included: {
      en: ["Licensed Arabic-speaking mountain guide, assistant guides, cook and porters", "Park, camping and rescue fees", "Mountain tents and halal meals on the mountain", "Daily health checks", "Nights in Moshi before and after the climb", "Kilimanjaro Airport transfers"],
      ar: ["مرشد جبلي مرخّص يتحدث العربية، ومرشدون مساعدون، وطاهٍ، وحمّالون", "رسوم المحمية والتخييم والإنقاذ", "خيام جبلية ووجبات حلال على الجبل", "فحوصات صحية يومية", "ليالٍ في موشي قبل التسلّق وبعده", "التنقّل من مطار كليمنجارو وإليه"],
    },
    bestMonths: { en: "January to early March, and June to October", ar: "من يناير إلى أوائل مارس، ومن يونيو إلى أكتوبر" },
  },
  {
    id: "zanzibar-halal", order: 6, basedOnTourSlug: "zanzibar-beach-escape", days: 6,
    image: img("1665449831038-ba84c387a711", 400),
    imageAlt: { en: "The Zanzibar coast", ar: "ساحل زنجبار" },
    tag: { en: "Beach", ar: "شاطئ" },
    title: { en: "Zanzibar Halal Beach Stay", ar: "إقامة حلال على شواطئ زنجبار" },
    route: { en: "Stone Town → East coast", ar: "ستون تاون ← الساحل الشرقي" },
    plan: [
      { when: { en: "Days 1 – 2", ar: "اليومان 1 – 2" }, title: { en: "Stone Town", ar: "ستون تاون" }, note: { en: "The old town, its mosques and a spice farm.", ar: "المدينة القديمة ومساجدها ومزرعة توابل." } },
      { when: { en: "Days 3 – 5", ar: "الأيام 3 – 5" }, title: { en: "The east coast", ar: "الساحل الشرقي" }, note: { en: "[confirm against the itinerary: stay length] Beach days with halal meals at the hotel.", ar: "[يُرجى التأكيد مع البرنامج: مدة الإقامة] أيام على الشاطئ مع وجبات حلال في الفندق." } },
      { when: { en: "Day 6", ar: "اليوم 6" }, title: { en: "Fly home", ar: "العودة" }, note: { en: "Transfer to Zanzibar airport.", ar: "التوصيل إلى مطار زنجبار." } },
    ],
    faith: { en: "The call to prayer over Stone Town, halal food across the island and a quiet beach hotel or villa.", ar: "الأذان فوق ستون تاون، وطعام حلال في كل أنحاء الجزيرة، وفندق شاطئي هادئ أو فيلا." },
    included: {
      en: ["Airport and hotel transfers", "Boutique hotel in Stone Town and a beach hotel", "Guided Stone Town walk and spice farm tour"],
      ar: ["التنقّل بين المطار والفنادق", "فندق بوتيك في ستون تاون وفندق على الشاطئ", "جولة مع مرشد في ستون تاون وزيارة مزرعة توابل"],
    },
    bestMonths: { en: "June to October, and December to February", ar: "من يونيو إلى أكتوبر، ومن ديسمبر إلى فبراير" },
  },
].sort((a, b) => a.order - b.order);

export const getPackage = (id: string) => packages.find((p) => p.id === id);

// ─── REVIEW (real reviews only; hidden while null) ──────────────────────────────────────────────────────────
export const habibiReview = null as { quoteAr: string; quoteEn: string; name: T; country: T } | null;

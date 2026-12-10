// The Safara Journal: typed posts, topics, authors and helpers.
// Posts live in src/content/posts/*.ts. Text inside blocks may use **bold** and [link text](/path).
import { existingPosts } from "./posts/existing";
import { rulesPosts } from "./posts/travel-rules";
import { planPosts } from "./posts/plan-and-prices";
import { safariPosts } from "./posts/safari";
import { kiliZanzibarPosts } from "./posts/kilimanjaro-zanzibar";

export const CATEGORIES = ["Plan & Prices", "Safari", "Kilimanjaro", "Zanzibar", "Travel Rules", "Stories"] as const;
export type Category = (typeof CATEGORIES)[number];

export type Block =
  | { h2: string }
  | { h3: string }
  | { p: string }
  | { ul: string[] }
  | { table: { head: string[]; rows: string[][]; caption?: string } }
  | { tour: string } // a tour slug from src/content/data/tours.json
  | { cta: { title?: string; text?: string; button?: string } };

export type Author = { name: string; role: string; experience: string; bio: string; avatar?: string };
export type Faq = { q: string; a: string };

export type PostInput = {
  slug: string;
  title: string;
  // optional words shown in italic after the title in the H1
  titleAccent?: string;
  seoTitle: string; // ≤ 60 characters
  metaDescription: string; // ≤ 155 characters
  excerpt: string;
  category: Category;
  destination?: string; // shown in the eyebrow, e.g. "Serengeti"
  tags: string[];
  publishedAt: string; // ISO date
  updatedAt: string; // ISO date
  author: keyof typeof AUTHORS;
  heroImage: { src: string; alt: string; width: number; height: number; caption?: string };
  inShort: string[];
  faqs: Faq[];
  relatedTourSlug?: string;
  relatedPostSlugs: string[];
  featured?: boolean;
  trending?: boolean;
  // wording for the sticky enquiry box; falls back to a generic line
  enquiryTitle?: string;
  body: Block[];
};

export type Post = PostInput & { readingTime: number; authorInfo: Author; fullTitle: string };

// PLACEHOLDERS: replace names, years, certifications and add a photo (public/images/team/...).
export const AUTHORS = {
  guide: {
    name: "[GUIDE NAME]",
    role: "Head guide",
    experience: "[N] years in the Serengeti",
    bio: "Born in Arusha, [N] years guiding in the Serengeti, [CERT]. Has followed the herds across every season.",
  },
  mountain: {
    name: "[MOUNTAIN GUIDE NAME]",
    role: "Lead mountain guide",
    experience: "[N] Kilimanjaro summits",
    bio: "Licensed Kilimanjaro guide trained in wilderness first aid, [CERT]. Has led climbers on every main route.",
  },
  planner: {
    name: "[CONSULTANT NAME]",
    role: "Travel consultant, Arusha",
    experience: "[N] years planning Tanzania trips",
    bio: "Plans safaris, climbs and beach stays from our Arusha office, and keeps our travel-rules guides up to date.",
  },
} satisfies Record<string, Author>;

// ---------- helpers ----------
export const slugify = (s: string) =>
  s.toLowerCase().replace(/&/g, " and ").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

export const categorySlug = (c: Category) => slugify(c);
export const categoryFromSlug = (s: string) => CATEGORIES.find((c) => categorySlug(c) === s);

export const CATEGORY_INTROS: Record<Category, string> = {
  "Plan & Prices": "What a Tanzania trip really costs, how long to stay and how to choose who you travel with, explained by the team that plans it.",
  Safari: "Seasons, wildlife and the parks: when to go, what you will see and how to make the most of every game drive.",
  Kilimanjaro: "Routes, training and what to expect on Africa's highest mountain, from guides who climb it every month.",
  Zanzibar: "Ending a safari on the coast: where to stay, how many nights and what to do beyond the beach.",
  "Travel Rules": "Visas, insurance and entry rules for Tanzania, kept up to date by our Arusha office.",
  Stories: "Notes and stories from our guides in the field.",
};

const text = (b: Block[]) =>
  b.map((x) => ("p" in x ? x.p : "ul" in x ? x.ul.join(" ") : "h2" in x ? x.h2 : "h3" in x ? x.h3 : "table" in x ? x.table.rows.flat().join(" ") : "")).join(" ");
const words = (s: string) => s.split(/\s+/).filter(Boolean).length;

const build = (p: PostInput): Post => ({
  ...p,
  fullTitle: p.titleAccent ? `${p.title} ${p.titleAccent}` : p.title,
  authorInfo: AUTHORS[p.author],
  readingTime: Math.max(1, Math.round((words(text(p.body)) + words(p.inShort.join(" ")) + words(p.faqs.map((f) => f.q + " " + f.a).join(" "))) / 220)),
});

export const posts: Post[] = [...existingPosts, ...rulesPosts, ...planPosts, ...safariPosts, ...kiliZanzibarPosts]
  .map(build)
  .sort((a, b) => +new Date(b.updatedAt) - +new Date(a.updatedAt));

export const getPost = (slug: string) => posts.find((p) => p.slug === slug);
export const postsIn = (c: Category) => posts.filter((p) => p.category === c);

export const fmtDate = (iso: string) => new Date(iso + "T00:00:00Z").toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
export const fmtMonth = (iso: string) => new Date(iso + "T00:00:00Z").toLocaleDateString("en-GB", { month: "short", year: "numeric", timeZone: "UTC" }).toUpperCase();

// Headings in the body, with the ids used for the table of contents.
export const headings = (p: Post) => p.body.flatMap((b) => ("h2" in b ? [{ id: slugify(b.h2), text: b.h2 }] : []));

// Card data passed to client components (serialisable).
export type PostCard = { slug: string; title: string; excerpt: string; category: Category; image: string; alt: string; meta: string; tags: string[] };
export const toCard = (p: Post): PostCard => ({
  slug: p.slug, title: p.fullTitle, excerpt: p.excerpt, category: p.category, image: p.heroImage.src, alt: p.heroImage.alt,
  meta: `${p.readingTime} min read · Updated ${fmtDate(p.updatedAt)}`, tags: p.tags,
});

// Older shape still used by the home page and the site search.
export const articles = posts.map((p) => ({ slug: p.slug, title: p.fullTitle, date: p.updatedAt, excerpt: p.excerpt, image: p.heroImage.src }));
export const getArticle = (slug: string) => articles.find((a) => a.slug === slug);

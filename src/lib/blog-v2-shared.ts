/**
 * Blog v2 (agent posts, schema "tfba-post-v2"): types, formatters and the
 * <head> builder. Small on purpose: the post route's head() imports it, and
 * head() is not code-split, so this file imports nothing: it would pull more
 * code into the main bundle of every page.
 */

/** This site's address, as the other blog routes write it (no import, see above). */
export const SITE_ORIGIN = "https://dubai-yachts.ae";
const BRAND = "Toot Fun Yachts";
const LANG = "en";

export type PostV2Point = { h3: string; text: string };
export type PostV2Extra =
  | { type: "tip"; title: string; text: string }
  | { type: "checklist"; title: string; items: string[] }
  | { type: "table"; title: string; columns: string[]; rows: string[][] };
/** The block a section's points are shown in (the agent picks it per section). Missing: "points". */
export type PostV2Format = "points" | "steps" | "qa" | "cards" | "timeline" | "mistakes";
export type PostV2Section = {
  h2: string;
  intro: string;
  points: PostV2Point[];
  extra: PostV2Extra | null;
  format?: PostV2Format;
};
export type PostV2ImageRef = { src: string; alt: string; width: number; height: number };

/** The JSON file the agent writes (docs/specs/2026-12-07-blog-round2-design.md, section 2). */
export type PostV2 = {
  schema: "tfba-post-v2";
  uid: string;
  site: string;
  lang: string;
  dir: "ltr" | "rtl";
  slug: string;
  url: string;
  published_at: string;
  updated_at: string;
  author: string;
  title: string;
  meta_title: string;
  meta_description: string;
  excerpt: string;
  focus_keyword: string;
  money_keyword: string;
  intro: string;
  sections: PostV2Section[];
  faq_heading: string;
  faq_intro: string;
  faq: { q: string; a: string }[];
  cta_heading: string;
  cta_text: string;
  whatsapp_url: string;
  links: { anchor: string; url: string }[];
  images: { featured: PostV2ImageRef | null; inline: (PostV2ImageRef & { after_section: number })[] };
  word_count: number;
  reading_minutes: number;
};

/** A post as the page renders it: photos are resolved separately (PostV2View). */
export type PostV2Body = Omit<PostV2, "images">;

export type ResolvedImage = { url: string; alt: string; width: number | null; height: number | null };

/** One card on the blog index or in "related articles": an old post or an agent post. */
export type BlogCardView = {
  slug: string;
  title: string;
  text: string;
  tag: string;
  dateLabel: string;
  time: number;
  image: ResolvedImage | null;
  isV2: boolean;
};

/** What the post route's loader returns for an agent post. */
export type PostV2View = {
  kind: "tfba-post-v2";
  post: PostV2Body;
  /** `url` from the file when it is this post's address, else the address built from the slug. */
  canonical: string;
  featured: ResolvedImage | null;
  inline: (ResolvedImage & { afterSection: number })[];
  related: BlogCardView[];
};

export function isPostV2View(value: unknown): value is PostV2View {
  return !!value && typeof value === "object" && (value as { kind?: unknown }).kind === "tfba-post-v2";
}

const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

/**
 * "2026-12-09T11:20:00+04:00" -> "9 December 2026", the style the old posts
 * use. Read straight from the string (the agent writes Dubai time), so the
 * server and the browser always print the same day and hydration matches.
 */
export function formatPostDate(iso: string): string {
  const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(iso || "");
  if (!m) return "";
  const month = MONTHS[Number(m[2]) - 1];
  return month ? `${Number(m[3])} ${month} ${m[1]}` : "";
}

/** Sort key for an old post's display date ("15 August 2026"). */
export function legacyDateTime(label: string): number {
  const m = /^(\d{1,2})\s+(\S+)\s+(\d{4})$/.exec((label || "").trim());
  if (!m) return 0;
  const month = MONTHS.indexOf(m[2] ?? "");
  return month < 0 ? 0 : Date.UTC(Number(m[3]), month, Number(m[1]));
}

export function readingLabel(minutes: number): string {
  const n = Math.max(1, Math.round(Number(minutes) || 1));
  return `${n} min read`;
}

/**
 * Agent posts carry no category, so the card tag is picked from the title and
 * focus keyword, using the tags the old posts already use. First match wins.
 */
const TAG_RULES: [RegExp, string][] = [
  [/fishing|\bfish\b|angling/i, "Fishing"],
  [/birthday|part(y|ies)|wedding|graduation|celebrat/i, "Parties"],
  [/proposal|anniversary|engagement|romantic|honeymoon/i, "Occasions"],
  [/breakfast|dinner|lunch|package|bbq|iftar|catering|\bfood\b/i, "Packages"],
  [/jet ?ski|banana boat|add-on|decor|photographer|\bcake\b/i, "Add-ons"],
  [/azimut|majesty|sunseeker|ferretti|gulf craft|super ?yacht|houseboat|\bfleet\b|\d+\s?(ft|feet|foot)\b/i, "Fleet"],
];

export function tagForPost(title: string, focusKeyword: string): string {
  const text = `${title || ""} ${focusKeyword || ""}`;
  for (const [re, tag] of TAG_RULES) if (re.test(text)) return tag;
  return "Guide";
}

export function absoluteUrl(url: string): string {
  if (/^https?:\/\//i.test(url)) return url;
  return `${SITE_ORIGIN}${url.startsWith("/") ? "" : "/"}${url}`;
}

/** ld+json script for head(); "<" is escaped so post text can never close the tag. */
export function jsonLd(data: unknown) {
  return { type: "application/ld+json", children: JSON.stringify(data).replace(/</g, "\\u003c") };
}

export function postV2Head(view: PostV2View) {
  const p = view.post;
  const url = view.canonical;
  const title = p.meta_title || p.title;
  const description = p.meta_description || p.excerpt || "";
  const image = view.featured ? absoluteUrl(view.featured.url) : null;
  const blogUrl = `${SITE_ORIGIN}/blog/`;

  const meta: Record<string, string>[] = [
    { title },
    { name: "description", content: description },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:url", content: url },
    { property: "og:type", content: "article" },
    { property: "article:published_time", content: p.published_at },
    { property: "article:modified_time", content: p.updated_at || p.published_at },
  ];
  if (image && view.featured) {
    meta.push({ property: "og:image", content: image });
    if (view.featured.width && view.featured.height) {
      meta.push({ property: "og:image:width", content: String(view.featured.width) });
      meta.push({ property: "og:image:height", content: String(view.featured.height) });
    }
    if (view.featured.alt) meta.push({ property: "og:image:alt", content: view.featured.alt });
  }

  const scripts = [
    jsonLd({
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: p.title,
      description,
      ...(image ? { image: [image] } : {}),
      datePublished: p.published_at,
      dateModified: p.updated_at || p.published_at,
      author: { "@type": "Organization", name: p.author || BRAND, url: `${SITE_ORIGIN}/` },
      publisher: {
        "@type": "Organization",
        name: BRAND,
        logo: { "@type": "ImageObject", url: `${SITE_ORIGIN}/favicon.png` },
      },
      mainEntityOfPage: { "@type": "WebPage", "@id": url },
      inLanguage: LANG,
      ...(p.focus_keyword ? { keywords: p.focus_keyword } : {}),
      ...(Number(p.word_count) > 0 ? { wordCount: Number(p.word_count) } : {}),
    }),
  ];
  const faq = Array.isArray(p.faq) ? p.faq.filter((f) => f && f.q && f.a) : [];
  if (faq.length) {
    scripts.push(
      jsonLd({
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      }),
    );
  }
  scripts.push(
    jsonLd({
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_ORIGIN}/` },
        { "@type": "ListItem", position: 2, name: "Blog", item: blogUrl },
        { "@type": "ListItem", position: 3, name: p.title, item: url },
      ],
    }),
  );

  return {
    meta,
    links: [
      { rel: "canonical", href: url },
      { rel: "alternate", hrefLang: LANG, href: url },
      { rel: "alternate", hrefLang: "x-default", href: url },
    ],
    scripts,
  };
}

/**
 * Blog v2: posts the blog agent writes into src/content/blog/ as JSON files
 * (schema "tfba-post-v2", one file per post, any name ending in ".json").
 * The agent only ever adds files there; this module and the post page do the
 * rest. Zero files is a normal state.
 *
 * Loading, kept light for every page of the site:
 *   - CARD_MODULES: eager glob with the ?tfba-card query. The build plugin in
 *     scripts/blog-cards-plugin.mjs reduces each file to its card fields and
 *     turns a broken file into { invalid }, which is skipped here.
 *   - POST_TEXT: lazy glob, one small chunk per post, read only when that
 *     post's page is opened. Parsed here, so bad JSON can not break a build.
 *   - IMAGE_URLS: eager glob over the photo folders. A post names a photo by
 *     its repo path ("src/assets/yachts/x.webp"); this maps it to the URL the
 *     build serves. An unknown path is skipped (warned in dev), never a crash.
 * Import this module dynamically from route loaders, so it stays out of the
 * main bundle. It imports nothing from the rest of the site either (the old
 * posts are passed in), so the bundles of the other pages stay as they were.
 */
import {
  SITE_ORIGIN,
  formatPostDate,
  legacyDateTime,
  tagForPost,
  type BlogCardView,
  type PostV2Body,
  type PostV2Extra,
  type PostV2Format,
  type PostV2View,
  type ResolvedImage,
} from "@/lib/blog-v2-shared";

const BLOG_PATH = "/blog/";

const FORMATS: readonly PostV2Format[] = ["points", "steps", "qa", "cards", "timeline", "mistakes"];
/** The section's block; anything unknown shows as numbered points. */
function normalizeFormat(raw: unknown): PostV2Format {
  return FORMATS.includes(raw as PostV2Format) ? (raw as PostV2Format) : "points";
}

/** The fields read from an old post (src/data/blog.ts). */
export type LegacyPostLike = {
  slug: string;
  title: string;
  description: string;
  tag: string;
  date: string;
  image: string;
};

type ImageRefLike = { src?: unknown; alt?: unknown; width?: unknown; height?: unknown };
type CardData = {
  slug: string;
  url: string;
  title: string;
  excerpt?: string;
  author?: string;
  published_at: string;
  updated_at: string;
  focus_keyword?: string;
  reading_minutes?: number;
  featured: ImageRefLike | null;
};
type CardModule = { invalid: string } | CardData;
type Card = CardData & { file: string };

const CARD_MODULES = import.meta.glob<CardModule>("/src/content/blog/*.json", {
  eager: true,
  query: "?tfba-card",
  import: "default",
});

const POST_TEXT = import.meta.glob<string>("/src/content/blog/*.json", {
  query: "?raw",
  import: "default",
});

const IMAGE_URLS = import.meta.glob<string>(
  [
    "/src/assets/yachts/**/*.{webp,jpg,jpeg,png,avif}",
    "/src/assets/parties/**/*.{webp,jpg,jpeg,png,avif}",
    "/src/assets/fishing/**/*.{webp,jpg,jpeg,png,avif}",
    "/src/assets/packages/**/*.{webp,jpg,jpeg,png,avif}",
    "/src/assets/extras/**/*.{webp,jpg,jpeg,png,avif}",
    "/src/assets/heroes/**/*.{webp,jpg,jpeg,png,avif}",
  ],
  // "?url": own module ids, so these URLs stay in this chunk and the site's
  // other pages keep their bundles exactly as they were.
  { eager: true, query: "?url", import: "default" },
);

function warn(message: string) {
  if (import.meta.env.DEV) console.warn(`[blog] ${message}`);
}

function nfc(value: string): string {
  try {
    return value.normalize("NFC");
  } catch {
    return value;
  }
}

/** "src/assets/x.webp", "/src/assets/x.webp", "./src/assets/x.webp" and "src\\assets\\x.webp" all match. */
function imageKey(path: string): string {
  return nfc(path.trim().replace(/\\/g, "/").replace(/^\.?\/+/, ""));
}

const IMAGES = new Map<string, string>(Object.entries(IMAGE_URLS).map(([key, url]) => [imageKey(key), url]));

function positive(value: unknown): number | null {
  const n = Number(value);
  return Number.isFinite(n) && n > 0 ? Math.round(n) : null;
}

function str(value: unknown): string {
  return typeof value === "string" ? value : "";
}

function time(value: string | undefined): number {
  const t = Date.parse(value ?? "");
  return Number.isNaN(t) ? 0 : t;
}

export function resolveImage(ref: unknown, where: string): ResolvedImage | null {
  if (!ref || typeof ref !== "object") return null;
  const r = ref as ImageRefLike;
  if (typeof r.src !== "string" || !r.src.trim()) return null;
  const url = IMAGES.get(imageKey(r.src));
  if (!url) {
    warn(`${where}: photo "${r.src}" is not in the photo folders, skipped`);
    return null;
  }
  return { url, alt: str(r.alt), width: positive(r.width), height: positive(r.height) };
}

let cardsCache: { legacy: readonly LegacyPostLike[]; cards: Card[] } | null = null;

/** Valid agent posts, newest first. A slug already used by an old post or a newer file is skipped. */
function v2Cards(legacy: readonly LegacyPostLike[]): Card[] {
  if (cardsCache && cardsCache.legacy === legacy) return cardsCache.cards;
  const valid: Card[] = [];
  for (const [file, mod] of Object.entries(CARD_MODULES)) {
    if (!mod || "invalid" in mod) {
      warn(`skipped ${file}: ${mod && "invalid" in mod ? mod.invalid : "empty module"}`);
      continue;
    }
    valid.push({ ...mod, file });
  }
  valid.sort((a, b) => time(b.updated_at) - time(a.updated_at) || a.file.localeCompare(b.file));
  const seen = new Set(legacy.map((p) => nfc(p.slug)));
  const out: Card[] = [];
  for (const card of valid) {
    const key = nfc(card.slug);
    if (seen.has(key)) {
      warn(`skipped ${card.file}: slug "${card.slug}" is already used by another post`);
      continue;
    }
    seen.add(key);
    out.push(card);
  }
  out.sort((a, b) => time(b.published_at) - time(a.published_at));
  cardsCache = { legacy, cards: out };
  return out;
}

let indexCache: { legacy: readonly LegacyPostLike[]; cards: BlogCardView[] } | null = null;

/** Every post for the blog index, old and new, newest first. */
export function blogIndexCards(legacy: readonly LegacyPostLike[]): BlogCardView[] {
  if (indexCache && indexCache.legacy === legacy) return indexCache.cards;
  const fresh: BlogCardView[] = v2Cards(legacy).map((c) => {
    const image = resolveImage(c.featured, c.file);
    return {
      slug: c.slug,
      title: c.title,
      text: str(c.excerpt),
      tag: tagForPost(c.title, str(c.focus_keyword)),
      dateLabel: formatPostDate(c.published_at),
      time: time(c.published_at),
      image: image ? { ...image, alt: image.alt || c.title } : null,
      isV2: true,
    };
  });
  const old: BlogCardView[] = legacy.map((p) => ({
    slug: p.slug,
    title: p.title,
    text: p.description,
    tag: p.tag,
    dateLabel: p.date,
    time: legacyDateTime(p.date),
    image: { url: p.image, alt: p.title, width: 1200, height: 800 },
    isV2: false,
  }));
  const cards = [...fresh, ...old].sort((a, b) => b.time - a.time);
  indexCache = { legacy, cards };
  return cards;
}

const W3C_DATE = /^\d{4}-\d{2}-\d{2}(T\d{2}:\d{2}(:\d{2}(\.\d+)?)?(Z|[+-]\d{2}:\d{2}))?$/;

/** Agent posts for sitemap.xml: slug + lastmod (updated_at, as written when it is already a W3C date). */
export function sitemapEntriesV2(legacy: readonly LegacyPostLike[]): { slug: string; lastmod: string }[] {
  return v2Cards(legacy).map((c) => {
    const value = c.updated_at || c.published_at;
    const lastmod = W3C_DATE.test(value) ? value : new Date(time(value)).toISOString();
    return { slug: c.slug, lastmod };
  });
}

function expectedUrl(slug: string): string {
  return `${SITE_ORIGIN}${BLOG_PATH}${slug}/`;
}

function sameUrl(a: string, b: string): boolean {
  const clean = (u: string) => {
    try {
      return nfc(decodeURI(u));
    } catch {
      return nfc(u);
    }
  };
  return clean(a) === clean(b);
}

function normalizeExtra(raw: unknown): PostV2Extra | null {
  if (!raw || typeof raw !== "object") return null;
  const x = raw as Record<string, unknown>;
  const title = str(x["title"]);
  if (x["type"] === "tip") return { type: "tip", title, text: str(x["text"]) };
  if (x["type"] === "checklist") {
    const items = Array.isArray(x["items"]) ? x["items"].map(str).filter(Boolean) : [];
    return items.length ? { type: "checklist", title, items } : null;
  }
  if (x["type"] === "table") {
    const columns = Array.isArray(x["columns"]) ? x["columns"].map(str) : [];
    const rows = Array.isArray(x["rows"])
      ? x["rows"].filter(Array.isArray).map((row: unknown[]) => row.map(str))
      : [];
    return columns.length && rows.length ? { type: "table", title, columns, rows } : null;
  }
  return null;
}

/** Fills every field the page reads, so a partial file renders what it has instead of crashing. */
function normalizePost(raw: Record<string, unknown>, card: Card): PostV2Body {
  const sections = Array.isArray(raw["sections"]) ? raw["sections"] : [];
  const faq = Array.isArray(raw["faq"]) ? raw["faq"] : [];
  const links = Array.isArray(raw["links"]) ? raw["links"] : [];
  return {
    schema: "tfba-post-v2",
    uid: str(raw["uid"]),
    site: str(raw["site"]),
    lang: str(raw["lang"]) || "en",
    dir: raw["dir"] === "rtl" ? "rtl" : "ltr",
    slug: card.slug,
    url: str(raw["url"]),
    published_at: card.published_at,
    updated_at: card.updated_at,
    author: str(raw["author"]),
    title: card.title,
    meta_title: str(raw["meta_title"]),
    meta_description: str(raw["meta_description"]),
    excerpt: str(raw["excerpt"]),
    focus_keyword: str(raw["focus_keyword"]),
    money_keyword: str(raw["money_keyword"]),
    intro: str(raw["intro"]),
    sections: sections
      .filter((s): s is Record<string, unknown> => !!s && typeof s === "object")
      .map((s) => ({
        h2: str(s["h2"]),
        intro: str(s["intro"]),
        points: (Array.isArray(s["points"]) ? s["points"] : [])
          .filter((p): p is Record<string, unknown> => !!p && typeof p === "object")
          .map((p) => ({ h3: str(p["h3"]), text: str(p["text"]) }))
          .filter((p) => p.h3 || p.text),
        extra: normalizeExtra(s["extra"]),
        format: normalizeFormat(s["format"]),
      }))
      .filter((s) => s.h2),
    faq_heading: str(raw["faq_heading"]),
    faq_intro: str(raw["faq_intro"]),
    faq: faq
      .filter((f): f is Record<string, unknown> => !!f && typeof f === "object")
      .map((f) => ({ q: str(f["q"]), a: str(f["a"]) }))
      .filter((f) => f.q && f.a),
    cta_heading: str(raw["cta_heading"]),
    cta_text: str(raw["cta_text"]),
    whatsapp_url: str(raw["whatsapp_url"]),
    links: links
      .filter((l): l is Record<string, unknown> => !!l && typeof l === "object")
      .map((l) => ({ anchor: str(l["anchor"]), url: str(l["url"]) }))
      .filter((l) => l.anchor && l.url),
    word_count: Number(raw["word_count"]) || 0,
    reading_minutes: Number(raw["reading_minutes"]) || 0,
  };
}

/** Full post for the post page, or null (the route then answers 404). */
export async function loadPostV2(slug: string, legacy: readonly LegacyPostLike[]): Promise<PostV2View | null> {
  const key = nfc(slug);
  const card = v2Cards(legacy).find((c) => nfc(c.slug) === key);
  if (!card) return null;
  const read = POST_TEXT[card.file];
  if (!read) return null;

  let raw: Record<string, unknown>;
  try {
    raw = JSON.parse(await read()) as Record<string, unknown>;
  } catch (err) {
    warn(`could not read ${card.file}: ${(err as Error).message}`);
    return null;
  }
  if (!raw || raw["schema"] !== "tfba-post-v2") return null;

  const post = normalizePost(raw, card);
  const images = (raw["images"] && typeof raw["images"] === "object" ? raw["images"] : {}) as Record<string, unknown>;
  const featured = resolveImage(images["featured"], card.file);
  const count = Math.max(1, post.sections.length);
  const inline = (Array.isArray(images["inline"]) ? images["inline"] : []).flatMap((img: unknown) => {
    const resolved = resolveImage(img, card.file);
    if (!resolved) return [];
    let after = Math.round(Number((img as { after_section?: unknown }).after_section));
    if (!Number.isFinite(after) || after < 1 || after > count) {
      warn(`${card.file}: after_section ${String(after)} is outside 1 to ${count}, photo placed at the nearest section`);
      after = Number.isFinite(after) ? Math.min(Math.max(after, 1), count) : count;
    }
    return [{ ...resolved, afterSection: after }];
  });

  let canonical = expectedUrl(post.slug);
  if (post.url && sameUrl(post.url, canonical)) canonical = post.url;
  else warn(`${card.file}: url "${post.url}" is not ${canonical}; the page uses ${canonical}`);

  const related = blogIndexCards(legacy)
    .filter((c) => nfc(c.slug) !== key)
    .slice(0, 3);

  return { kind: "tfba-post-v2", post, canonical, featured, inline, related };
}

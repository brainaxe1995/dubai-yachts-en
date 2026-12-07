/**
 * Blog v2 card index (tfba-post-v2 JSON files in src/content/blog/).
 *
 * src/data/blog-v2.ts eager-globs every post file with the query `?tfba-card`.
 * This plugin answers those imports with a small module holding only the
 * fields a blog card, the sitemap and the router need, so the client bundle
 * grows by a few hundred bytes per post instead of by the whole article. The
 * full article is imported lazily, one chunk per post, when its page loads.
 *
 * A file that is not valid JSON, or not schema "tfba-post-v2", or misses one
 * of the fields routing needs, becomes `{ invalid: "<reason>" }`: the build
 * warns and the site skips it, so one bad file can never break a deploy.
 */
import { readFileSync } from "node:fs";
import path from "node:path";

const QUERY = "?tfba-card";
const PREFIX = "\0tfba-card:";
// The resolved id must not end in ".json", or Vite's JSON plugin would try to
// parse the JavaScript this plugin returns.
const SUFFIX = ".card.js";

const CARD_FIELDS = [
  "schema",
  "uid",
  "site",
  "lang",
  "dir",
  "slug",
  "url",
  "published_at",
  "updated_at",
  "author",
  "title",
  "excerpt",
  "focus_keyword",
  "money_keyword",
  "reading_minutes",
];

function str(v) {
  return typeof v === "string" && v.trim() !== "";
}

/** Light validation plus the card fields. Pure; exported for tests. */
export function toCard(post) {
  if (!post || typeof post !== "object" || Array.isArray(post)) return { invalid: "not a JSON object" };
  if (post.schema !== "tfba-post-v2") {
    return { invalid: `schema is ${JSON.stringify(post.schema)}, expected "tfba-post-v2"` };
  }
  for (const key of ["slug", "url", "title", "published_at"]) {
    if (!str(post[key])) return { invalid: `missing "${key}"` };
  }
  if (/[\s/?#\\<>&"'%]/.test(post.slug)) return { invalid: `slug "${post.slug}" has a space or one of / ? # \\ < > & " ' %` };
  if (Number.isNaN(Date.parse(post.published_at))) {
    return { invalid: `published_at "${post.published_at}" is not a date` };
  }
  const card = {};
  for (const key of CARD_FIELDS) if (post[key] !== undefined) card[key] = post[key];
  if (!str(card.updated_at) || Number.isNaN(Date.parse(card.updated_at))) card.updated_at = post.published_at;
  const f = post.images && typeof post.images === "object" ? post.images.featured : null;
  card.featured =
    f && str(f.src)
      ? {
          src: f.src,
          alt: typeof f.alt === "string" ? f.alt : "",
          width: Number(f.width) > 0 ? Number(f.width) : null,
          height: Number(f.height) > 0 ? Number(f.height) : null,
        }
      : null;
  return card;
}

export function blogCardsPlugin() {
  let root = process.cwd();
  return {
    name: "tfba-blog-cards",
    enforce: "pre",
    configResolved(config) {
      root = config.root;
    },
    resolveId(source, importer) {
      if (!source.endsWith(QUERY)) return null;
      let file = source.slice(0, -QUERY.length);
      if (file.startsWith("/src/")) file = path.join(root, file);
      else if (!path.isAbsolute(file)) file = path.resolve(importer ? path.dirname(importer) : root, file);
      return PREFIX + file.replace(/\\/g, "/") + SUFFIX;
    },
    load(id) {
      if (!id.startsWith(PREFIX)) return null;
      const file = id.slice(PREFIX.length, -SUFFIX.length);
      this.addWatchFile(file);
      let card;
      try {
        card = toCard(JSON.parse(readFileSync(file, "utf8")));
      } catch (err) {
        card = { invalid: `not valid JSON (${err.message})` };
      }
      if (card.invalid) this.warn(`[blog] skipped ${path.basename(file)}: ${card.invalid}`);
      return `export default ${JSON.stringify(card)};\n`;
    },
  };
}

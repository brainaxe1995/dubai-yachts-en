/**
 * In-text links for blog v2 posts (tfba-post-v2). Pure, no imports.
 *
 * Post text is plain text. For every entry in `links`, the first occurrence of
 * its `anchor` (exact, case-sensitive) becomes a link to its `url`, and each
 * anchor is linked once per post. Texts are searched in the order given, which
 * the page passes in document order: intro, then each section's intro and its
 * point texts, then cta_text. Inside one text the entries are tried in the
 * order of the `links` array and never match inside an earlier link. This is
 * the same rule as the agent's own HTML renderer (agent/src/render/html.mjs),
 * so a post links the same words on every platform.
 */

export type LinkRule = { anchor: string; url: string };
export type TextPart = { text: string; href?: string };

export function planLinks(texts: readonly string[], links: readonly LinkRule[] | null | undefined): TextPart[][] {
  const rules = (Array.isArray(links) ? links : []).filter(
    (l): l is LinkRule =>
      !!l && typeof l.anchor === "string" && l.anchor.length > 0 && typeof l.url === "string" && l.url.length > 0,
  );
  const used = new Set<number>();

  return texts.map((raw) => {
    let parts: TextPart[] = [{ text: typeof raw === "string" ? raw : "" }];
    rules.forEach((rule, ruleIndex) => {
      if (used.has(ruleIndex)) return;
      for (let i = 0; i < parts.length; i++) {
        const part = parts[i];
        if (!part || part.href !== undefined) continue;
        const at = part.text.indexOf(rule.anchor);
        if (at === -1) continue;
        const replacement: TextPart[] = [];
        if (at > 0) replacement.push({ text: part.text.slice(0, at) });
        replacement.push({ text: rule.anchor, href: rule.url });
        const rest = part.text.slice(at + rule.anchor.length);
        if (rest) replacement.push({ text: rest });
        parts = [...parts.slice(0, i), ...replacement, ...parts.slice(i + 1)];
        used.add(ruleIndex);
        return;
      }
    });
    return parts;
  });
}

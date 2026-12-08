import { Fragment, useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowLeft, Calendar, Check, ChevronRight, Clock, Lightbulb, PenLine, Phone } from "lucide-react";
import { Accordion } from "@/components/Accordion";
import { SectionHeading } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { CONTACT } from "@/data/site";
import { imgSrcSet } from "@/lib/img";
import { waBooking } from "@/lib/whatsapp";
import { planLinks, type TextPart } from "@/lib/blog-links";
import {
  formatPostDate,
  readingLabel,
  tagForPost,
  type BlogCardView,
  type PostV2Extra,
  type PostV2Format,
  type PostV2Point,
  type PostV2View,
  type ResolvedImage,
} from "@/lib/blog-v2-shared";

/** UI words of this site (English). */
const L = {
  home: "Home",
  blog: "Blog",
  breadcrumb: "Breadcrumb",
  by: "By",
  whatsapp: "Chat on WhatsApp",
  call: "Call now",
  contents: "In this article",
  contentsAria: "Article contents",
  faq: "Frequently asked questions",
  available: "Available now",
  back: "Back to all articles",
  related: "Related articles",
  relatedSub: "Discover more from the Toot Fun blog.",
  step: "Step",
  mistake: "Mistake",
  q: "Q",
} as const;

const BTN_GOLD =
  "inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 text-sm font-bold text-secondary-foreground shadow-gold transition-all hover:-translate-y-0.5 hover:bg-gold-deep";
const BTN_OUTLINE =
  "inline-flex items-center gap-2 rounded-full border-2 border-gold bg-primary-deep/80 px-6 py-3 text-sm font-bold text-gold shadow-lg backdrop-blur-md transition-all hover:-translate-y-0.5 hover:bg-gold hover:text-secondary-foreground";
/*
 * In-text keyword links (post.links): bold, underlined, in the site's keyword colour.
 * Gold-deep on white is 4.8:1; inside the gold booking box the text is navy (14:1 or more).
 */
const LINK_BODY =
  "tfba-kw text-gold-deep underline decoration-gold decoration-2 underline-offset-[3px] transition-colors hover:text-primary hover:decoration-gold-deep";
const LINK_CTA =
  "tfba-kw text-primary-deep underline decoration-gold-deep decoration-2 underline-offset-[3px] transition-colors hover:text-primary-soft hover:decoration-primary-deep";

function useReadingProgress() {
  const [pct, setPct] = useState(0);
  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const total = doc.scrollHeight - doc.clientHeight;
      setPct(total > 0 ? Math.min(100, (doc.scrollTop / total) * 100) : 0);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return pct;
}

/**
 * Overflow cue for a sideways scroll box. `scrollable`: the content is wider than the box.
 * `more`: the box can still scroll toward its end side (right in LTR, left in RTL).
 * scrollLeft runs 0..max in LTR and 0..-max in RTL.
 */
function useMoreAtEnd() {
  const ref = useRef<HTMLDivElement | null>(null);
  const [scrollable, setScrollable] = useState(false);
  const [more, setMore] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const update = () => {
      const max = el.scrollWidth - el.clientWidth;
      setScrollable(max > 1);
      setMore(max > 1 && Math.abs(el.scrollLeft) < max - 1);
    };
    update();
    el.addEventListener("scroll", update, { passive: true });
    const ro = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(update);
    ro?.observe(el);
    if (el.firstElementChild) ro?.observe(el.firstElementChild);
    return () => {
      el.removeEventListener("scroll", update);
      ro?.disconnect();
    };
  }, []);
  return { ref, scrollable, more };
}

/** Plain text with the planned links. Text stays text: React escapes it, nothing is parsed as HTML. */
function Rich({ parts, linkClass = LINK_BODY }: { parts: TextPart[] | undefined; linkClass?: string }) {
  return (
    <>
      {(parts ?? []).map((part, i) =>
        part.href ? (
          <a key={i} href={part.href} className={linkClass}>
            <strong className="font-bold">{part.text}</strong>
          </a>
        ) : (
          <Fragment key={i}>{part.text}</Fragment>
        ),
      )}
    </>
  );
}

function size(img: ResolvedImage) {
  return img.width && img.height ? { width: img.width, height: img.height } : {};
}

function Photo({ img, eager = false, sizes }: { img: ResolvedImage; eager?: boolean; sizes: string }) {
  const srcSet = imgSrcSet(img.url);
  return (
    <figure className="relative w-full overflow-hidden rounded-3xl bg-primary-deep shadow-luxe ring-1 ring-gold/25">
      <img
        src={img.url}
        {...(srcSet ? { srcSet, sizes } : {})}
        alt={img.alt}
        {...size(img)}
        loading={eager ? "eager" : "lazy"}
        {...(eager ? { fetchPriority: "high" as const } : {})}
        decoding="async"
        className="block h-auto w-full"
      />
    </figure>
  );
}

type TableExtraData = Extract<PostV2Extra, { type: "table" }>;

/*
 * A long word (15+ characters, such as a web address) may break anywhere, so it can never push
 * the table wider than its box. Other cells keep their words whole: overflow-wrap:anywhere on
 * every cell lets the auto layout squeeze short columns and split words like "Guests".
 */
const LONG_WORD = /\S{15,}/;
const cellWrap = (text: string) => (LONG_WORD.test(text) ? " [overflow-wrap:anywhere]" : "");

/**
 * Table that fits its box: full width, no min width, auto layout, cells and header cells wrap.
 * On phones it spans the whole section box (the -mx-5 matches the box's p-5).
 * Sideways scroll stays only as a safety net, with a cue on the side that has more.
 */
function TableExtra({ extra }: { extra: TableExtraData }) {
  const { ref: boxRef, scrollable, more } = useMoreAtEnd();
  return (
    <div className="mt-8">
      {extra.title ? (
        <p className="text-balance font-display text-xl font-semibold leading-snug text-primary md:text-2xl">{extra.title}</p>
      ) : null}
      <div className="relative -mx-5 mt-4 sm:mx-0">
        <div
          ref={boxRef}
          {...(scrollable ? { tabIndex: 0 } : {})}
          className="overflow-x-auto border-y border-border bg-card sm:rounded-xl sm:border"
        >
          <table className="w-full table-auto border-collapse text-[15px] leading-relaxed md:text-base">
            <thead className="bg-primary-deep text-gold">
              <tr>
                {extra.columns.map((c, i) => (
                  <th key={i} scope="col" className={`px-3 py-3 text-start font-bold leading-snug md:px-4${cellWrap(c)}`}>
                    {c}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {extra.rows.map((row, r) => (
                <tr key={r} className="border-t border-border even:bg-muted/60">
                  {extra.columns.map((_, c) => (
                    <td key={c} className={`px-3 py-3 align-top text-foreground md:px-4${cellWrap(row[c] ?? "")}`}>
                      {row[c] ?? ""}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {more ? (
          <span
            aria-hidden
            className="pointer-events-none absolute inset-y-0 end-0 flex w-14 items-center justify-end bg-gradient-to-l from-primary-deep/25 to-transparent pe-1.5 rtl:bg-gradient-to-r sm:rounded-e-xl"
          >
            <span className="grid h-7 w-7 place-items-center rounded-full bg-gold text-primary-deep shadow-lg ring-1 ring-primary-deep/10">
              <ChevronRight className="h-4 w-4 rtl:rotate-180" />
            </span>
          </span>
        ) : null}
      </div>
    </div>
  );
}

/*
 * Extras sit inside the section box. On phones the tip and checklist boxes reach 10 px into
 * the box's 20 px padding (-mx-2.5) with their own 16 px padding, so their text gets about
 * 300 px at 390. From sm up they keep the column width and their larger padding.
 */
function Extra({ extra }: { extra: PostV2Extra }) {
  if (extra.type === "tip") {
    return (
      <aside className="relative -mx-2.5 mt-8 overflow-hidden rounded-2xl border border-gold/40 bg-gradient-to-br from-primary-deep to-primary p-4 shadow-luxe sm:mx-0 sm:p-6 md:p-8">
        {/* Phones: icon inline with the title, text below at full width. sm up: icon column. */}
        <div className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-x-3 gap-y-2 sm:items-start sm:gap-x-4">
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-gold/15 text-gold ring-1 ring-gold/40 sm:row-span-2 sm:h-10 sm:w-10">
            <Lightbulb className="h-5 w-5" aria-hidden />
          </span>
          {extra.title ? (
            <p className="text-balance font-display text-xl font-semibold leading-snug text-gold md:text-2xl">{extra.title}</p>
          ) : null}
          <p className="col-span-2 text-base leading-loose text-primary-foreground/85 sm:col-span-1 sm:col-start-2">
            {extra.text}
          </p>
        </div>
      </aside>
    );
  }
  if (extra.type === "checklist") {
    return (
      <div className="-mx-2.5 mt-8 rounded-2xl border border-gold/30 bg-accent/70 p-4 sm:mx-0 sm:p-6 md:p-8">
        {extra.title ? (
          <p className="text-balance font-display text-xl font-semibold leading-snug text-primary md:text-2xl">{extra.title}</p>
        ) : null}
        <ul className="mt-4 space-y-3">
          {extra.items.map((item, i) => (
            <li key={i} className="flex items-start gap-3 text-base leading-relaxed text-foreground">
              <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-gold text-primary-deep">
                <Check className="h-3.5 w-3.5" strokeWidth={3} aria-hidden />
              </span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    );
  }
  return <TableExtra extra={extra} />;
}

/**
 * A section's points in the block the agent chose for it (each site has its own layouts, so posts
 * do not all look alike). Every block keeps one H3 per point (client heading rule).
 * points: numbered circles · steps: gold rail with "Step N" · qa: question cards · cards: a grid ·
 * timeline: dots on a line · mistakes: red-edged cards with "Mistake N".
 */
function SectionPoints({
  format,
  points,
  parts,
}: {
  format?: PostV2Format | undefined;
  points: PostV2Point[];
  parts: (TextPart[] | undefined)[];
}) {
  const h3 = "min-w-0 text-balance text-xl leading-snug text-foreground md:text-2xl";
  const label = "block text-xs font-bold uppercase tracking-[0.18em]";
  const body = (j: number, more = "") =>
    points[j]?.text ? (
      <p className={`mt-2 text-base leading-loose text-muted-foreground${more}`}>
        <Rich parts={parts[j]} />
      </p>
    ) : null;

  if (format === "steps") {
    return (
      <ol className="mt-7 space-y-7 border-s-2 border-gold/50 ps-5 sm:ps-7">
        {points.map((pt, j) => (
          <li key={j}>
            <span aria-hidden className={`${label} text-gold-deep`}>
              {L.step} {j + 1}
            </span>
            <h3 className={`mt-1 ${h3}`}>{pt.h3}</h3>
            {body(j)}
          </li>
        ))}
      </ol>
    );
  }
  if (format === "qa") {
    return (
      <div className="mt-7 space-y-4">
        {points.map((pt, j) => (
          <div key={j} className="rounded-xl border border-border bg-accent/40 p-4 sm:p-6">
            <div className="flex items-start gap-3">
              <span
                aria-hidden
                className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-primary-deep font-display text-sm font-bold text-gold"
              >
                {L.q}
              </span>
              <h3 className={`flex-1 ${h3}`}>{pt.h3}</h3>
            </div>
            {body(j, " sm:ps-11")}
          </div>
        ))}
      </div>
    );
  }
  if (format === "cards") {
    return (
      <div className="mt-7 grid gap-4 sm:grid-cols-2">
        {points.map((pt, j) => (
          <div key={j} className="rounded-xl border border-border border-t-4 border-t-gold bg-card p-5 shadow-sm">
            <h3 className="text-balance text-lg leading-snug text-foreground md:text-xl">{pt.h3}</h3>
            {body(j)}
          </div>
        ))}
      </div>
    );
  }
  if (format === "timeline") {
    return (
      <ol className="relative mt-7 space-y-7 ps-8 before:absolute before:inset-y-2 before:start-[0.6875rem] before:w-px before:bg-gold/60">
        {points.map((pt, j) => (
          <li key={j} className="relative">
            <span
              aria-hidden
              className="absolute -start-8 top-1 h-[1.375rem] w-[1.375rem] rounded-full border-4 border-card bg-gold shadow ring-1 ring-gold/40"
            />
            <h3 className={h3}>{pt.h3}</h3>
            {body(j)}
          </li>
        ))}
      </ol>
    );
  }
  if (format === "mistakes") {
    return (
      <ol className="mt-7 space-y-4">
        {points.map((pt, j) => (
          <li key={j} className="rounded-e-xl border-s-4 border-destructive/70 bg-destructive/5 p-4 sm:p-5">
            <span aria-hidden className={`${label} text-destructive`}>
              {L.mistake} {j + 1}
            </span>
            <h3 className={`mt-1 ${h3}`}>{pt.h3}</h3>
            {body(j)}
          </li>
        ))}
      </ol>
    );
  }
  return (
    <ol className="mt-7 space-y-6">
      {points.map((pt, j) => (
        <li key={j}>
          {/* Phones: only the H3 row is indented, the text runs under the number.
              sm up: the text lines up with the H3 (36 px number + 16 px gap). */}
          <div className="flex items-start gap-3 sm:gap-4">
            <span
              aria-hidden
              className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-primary-deep text-sm font-bold text-gold ring-1 ring-gold/40 sm:mt-0.5 sm:h-9 sm:w-9"
            >
              {j + 1}
            </span>
            <h3 className={`flex-1 ${h3}`}>{pt.h3}</h3>
          </div>
          {body(j, " sm:ps-[3.25rem]")}
        </li>
      ))}
    </ol>
  );
}

function RelatedCard({ card }: { card: BlogCardView }) {
  return (
    <Link
      to="/blog/$slug/"
      params={{ slug: card.slug }}
      className="group block h-full overflow-hidden rounded-2xl border border-border bg-card shadow-luxe transition-transform hover:-translate-y-1"
    >
      <div className="aspect-[3/2] overflow-hidden bg-primary-deep">
        {card.image ? (
          <img
            src={card.image.url}
            alt={card.image.alt}
            {...size(card.image)}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        ) : null}
      </div>
      <div className="p-5">
        <span className="rounded-full bg-gold px-3 py-0.5 text-xs font-bold text-primary-deep">{card.tag}</span>
        <p className="mt-3 font-display text-lg font-bold leading-snug text-foreground">{card.title}</p>
        <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">{card.text}</p>
      </div>
    </Link>
  );
}

export function PostV2Article({ view }: { view: PostV2View }) {
  const { post, featured, inline, related } = view;
  const progress = useReadingProgress();

  // Links are planned over the texts in document order (blog-links.ts).
  const sectionTexts = post.sections.map((s) => [s.intro, ...s.points.map((p) => p.text)]);
  const planned = planLinks([post.intro, ...sectionTexts.flat(), post.cta_text], post.links);
  let cursor = 1;
  const sectionParts = sectionTexts.map((texts) => {
    const parts = planned.slice(cursor, cursor + texts.length);
    cursor += texts.length;
    return { intro: parts[0], points: parts.slice(1) };
  });
  const introParts = planned[0];
  const ctaParts = planned[planned.length - 1];

  const photosAfter = new Map<number, typeof inline>();
  for (const img of inline) photosAfter.set(img.afterSection, [...(photosAfter.get(img.afterSection) ?? []), img]);

  const date = formatPostDate(post.published_at);
  const tag = tagForPost(post.title, post.focus_keyword);
  const whatsapp = post.whatsapp_url || waBooking();
  const contentSizes = "(min-width: 800px) 736px, calc(100vw - 2rem)";

  return (
    <>
      <div
        className="fixed inset-x-0 top-0 z-[60] h-1 origin-left bg-gradient-to-l from-gold via-gold-deep to-gold-soft transition-transform duration-150 rtl:origin-right"
        style={{ transform: `scaleX(${progress / 100})` }}
        aria-hidden
      />

      <article lang={post.lang} dir={post.dir}>
        {/* Hero band: breadcrumb, the only H1, date / author / reading time, booking buttons. */}
        <section className="relative overflow-hidden surface-navy">
          <span
            aria-hidden
            className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/50 to-transparent"
          />
          <div
            className={`relative mx-auto max-w-4xl px-4 pt-10 text-center md:pt-16 ${
              featured ? "pb-28 md:pb-44" : "pb-14 md:pb-20"
            }`}
          >
            <nav aria-label={L.breadcrumb} className="flex justify-center">
              <ol className="flex flex-wrap items-center gap-1.5 text-xs font-semibold text-primary-foreground/70">
                <li>
                  <Link to="/" className="transition-colors hover:text-gold">
                    {L.home}
                  </Link>
                </li>
                <li aria-hidden>
                  <ChevronRight className="h-3 w-3 text-gold/70 rtl:rotate-180" />
                </li>
                <li>
                  <Link to="/blog/" className="transition-colors hover:text-gold">
                    {L.blog}
                  </Link>
                </li>
              </ol>
            </nav>
            <span className="mt-6 inline-block rounded-full border border-gold/60 bg-primary-deep/70 px-4 py-1.5 text-xs font-bold tracking-wide text-gold shadow-lg">
              {tag}
            </span>
            <h1 className="mx-auto mt-5 max-w-3xl text-balance text-3xl font-extrabold leading-tight text-primary-foreground md:text-5xl">
              {post.title}
            </h1>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs text-primary-foreground/75 md:text-sm">
              {date ? (
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="h-4 w-4 text-gold" aria-hidden />
                  <time dateTime={post.published_at}>{date}</time>
                </span>
              ) : null}
              {post.author ? (
                <span className="inline-flex items-center gap-1.5">
                  <PenLine className="h-4 w-4 text-gold" aria-hidden />
                  {L.by} {post.author}
                </span>
              ) : null}
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-4 w-4 text-gold" aria-hidden />
                {readingLabel(post.reading_minutes)}
              </span>
            </div>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <a href={whatsapp} target="_blank" rel="noopener noreferrer" className={BTN_GOLD}>
                <WhatsAppIcon className="h-4 w-4" />
                {L.whatsapp}
              </a>
              <a href={`tel:${CONTACT.phone}`} className={BTN_OUTLINE}>
                <Phone className="h-4 w-4" aria-hidden />
                {L.call}
              </a>
            </div>
          </div>
        </section>

        {/* Featured photo at its own aspect ratio, lifted over the hero band. */}
        {featured ? (
          <div className="relative z-10 mx-auto -mt-20 max-w-5xl px-4 md:-mt-32">
            <Photo img={featured} eager sizes="(min-width: 1056px) 1024px, calc(100vw - 2rem)" />
          </div>
        ) : null}

        <div className="mx-auto max-w-3xl px-4 pb-4 pt-12 md:pt-16">
          {post.intro ? (
            <p className="intro-lead relative border-s-4 border-gold/60 bg-card p-6 text-lg leading-loose text-foreground shadow-luxe md:text-xl">
              <Rich parts={introParts} />
            </p>
          ) : null}

          {post.sections.length >= 4 ? (
            <nav aria-label={L.contentsAria} className="mt-10 rounded-2xl border border-gold/30 bg-card p-6 shadow-luxe">
              <p className="mb-3 text-xs font-bold uppercase tracking-widest text-gold-deep">{L.contents}</p>
              <ol className="grid gap-2 sm:grid-cols-2">
                {post.sections.map((s, i) => (
                  <li key={i}>
                    <a
                      href={`#section-${i + 1}`}
                      className="flex items-start gap-2 text-sm text-foreground transition-colors hover:text-gold-deep"
                    >
                      <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-gold/20 text-[10px] font-bold text-gold-deep">
                        {i + 1}
                      </span>
                      <span className="leading-snug">{s.h2}</span>
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          ) : null}

          {/* One box per section: H2, intro, numbered H3 points, then the extra. */}
          <div className="mt-12 space-y-10 md:mt-14 md:space-y-14">
            {post.sections.map((s, i) => (
              <Fragment key={i}>
                <Reveal>
                  {/* p-5 on phones: the table and extras inside reach into this padding (see Extra). */}
                  <section
                    id={`section-${i + 1}`}
                    className="scroll-mt-32 rounded-2xl border border-border bg-card p-5 shadow-luxe sm:p-6 md:p-10"
                  >
                    <div className="flex items-center gap-4" aria-hidden>
                      <span className="select-none bg-gradient-to-b from-gold to-gold-deep bg-clip-text font-display text-5xl font-semibold leading-none text-transparent lining-nums md:text-6xl">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="h-px flex-1 bg-gradient-to-r from-gold/60 to-transparent rtl:bg-gradient-to-l" />
                    </div>
                    <h2 className="mt-4 text-balance text-2xl leading-tight text-primary md:text-[2rem]">{s.h2}</h2>
                    <span aria-hidden className="mt-4 block h-[3px] w-14 bg-gradient-to-r from-gold to-gold-deep" />
                    {s.intro ? (
                      <p className="mt-5 text-base leading-loose text-foreground md:text-lg">
                        <Rich parts={sectionParts[i]?.intro} />
                      </p>
                    ) : null}
                    {s.points.length ? (
                      <SectionPoints format={s.format} points={s.points} parts={sectionParts[i]?.points ?? []} />
                    ) : null}
                    {s.extra ? <Extra extra={s.extra} /> : null}
                  </section>
                </Reveal>
                {(photosAfter.get(i + 1) ?? []).map((img, k) => (
                  <Photo key={k} img={img} sizes={contentSizes} />
                ))}
              </Fragment>
            ))}
          </div>

          {post.faq.length ? (
            <section className="mt-16 md:mt-20">
              <Reveal className="mx-auto mb-8 max-w-3xl text-center">
                <h2 className="text-balance text-2xl text-foreground md:text-3xl">{post.faq_heading || L.faq}</h2>
                {post.faq_intro ? (
                  <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground md:text-base">{post.faq_intro}</p>
                ) : null}
                <span
                  aria-hidden
                  className="mx-auto mt-5 block h-px w-24 bg-gradient-to-l from-transparent via-gold to-transparent"
                />
              </Reveal>
              {/*
               * Overrides for this page only; the shared Accordion stays as it is for the rest of the site.
               * Answers (the only p inside it): 16 px in a darker text colour (about 9:1 on white instead
               * of 5.5:1). Questions (h3): balanced lines.
               */}
              <div className="[&_h3]:text-balance [&_p]:text-base [&_p]:text-foreground/80">
                <Accordion items={post.faq} plain />
              </div>
            </section>
          ) : null}

          {/* Booking box: H2, text, WhatsApp, back to the blog. */}
          <Reveal>
            <section className="relative mt-16 overflow-hidden rounded-[2rem] border-2 border-gold/40 bg-gradient-to-br from-[#FFF8E7] via-[#FDECC8] to-[#F5D98A] p-7 shadow-luxe md:mt-20 md:p-12">
              <WhatsAppIcon
                aria-hidden
                className="pointer-events-none absolute -end-6 -top-6 h-40 w-40 text-primary-deep/[0.06] md:h-56 md:w-56"
              />
              <div className="relative z-10">
                <span className="inline-flex items-center gap-2 rounded-full bg-primary-deep px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-gold">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-gold" />
                  {L.available}
                </span>
                {post.cta_heading ? (
                  <h2 className="mt-4 text-balance text-2xl font-extrabold leading-tight text-primary-deep md:text-3xl">
                    {post.cta_heading}
                  </h2>
                ) : null}
                {post.cta_text ? (
                  <p className="mt-3 text-base leading-relaxed text-primary-deep/80">
                    <Rich parts={ctaParts} linkClass={LINK_CTA} />
                  </p>
                ) : null}
                <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-4">
                  <a href={whatsapp} target="_blank" rel="noopener noreferrer" className={BTN_GOLD}>
                    <WhatsAppIcon className="h-4 w-4" />
                    {L.whatsapp}
                  </a>
                  <Link
                    to="/blog/"
                    className="inline-flex items-center gap-2 text-sm font-bold text-primary-deep transition-colors hover:text-gold-deep"
                  >
                    <ArrowLeft className="h-4 w-4 rtl:rotate-180" aria-hidden />
                    {L.back}
                  </Link>
                </div>
              </div>
            </section>
          </Reveal>
        </div>
      </article>

      {related.length ? (
        <section className="bg-background py-16 md:py-20">
          {/* [&_h2]: balanced lines for the shared SectionHeading title, on this page only. */}
          <div className="mx-auto max-w-6xl px-4 [&_h2]:text-balance">
            <SectionHeading title={L.related} subtitle={L.relatedSub} />
            <div className="grid gap-6 md:grid-cols-3">
              {related.map((card) => (
                <Reveal key={card.slug}>
                  <RelatedCard card={card} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      ) : null}
    </>
  );
}

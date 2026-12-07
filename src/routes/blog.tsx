import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Calendar, Tag } from "lucide-react";
import { PageHero, SectionHeading } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { posts } from "@/data/blog";
import { blogIndexCards } from "@/data/blog-v2";
import pageHero from "@/assets/heroes/blog.webp";

export const Route = createFileRoute("/blog")({
  head: () => ({
    meta: [
      { title: "Blog | Yacht Rental Tips & Guide Dubai | Toot Fun Yachts" },
      {
        name: "description",
        content:"Discover our blog and explore the latest tips and ideas on yacht rental, private cruises, yacht parties, and fishing trips in Dubai.",
      },
      { property: "og:title", content: "Blog | Yacht Rental Tips & Guide Dubai | Toot Fun Yachts" },
      { property: "og:description", content: "Discover our blog and explore the latest tips and ideas on yacht rental, private cruises, yacht parties, and fishing trips in Dubai." },
      { property: "og:url", content: "https://dubai-yachts.ae/blog/" },
    ],
    links: [
      { rel: "canonical", href: "https://dubai-yachts.ae/blog/" },
      { rel: "alternate", hrefLang: "en", href: "https://dubai-yachts.ae/blog/" },
      { rel: "alternate", hrefLang: "x-default", href: "https://dubai-yachts.ae/blog/" },
    ],
  }),
  component: Blog,
});

function Blog() {
  const [activeTag, setActiveTag] = useState<string>("All");
  // Old posts and blog agent posts (src/content/blog/*.json), newest first.
  const cards = blogIndexCards(posts);
  // Tag buttons keep the order of the old posts; a new tag is added at the end.
  const tagOrder = [...cards.filter((c) => !c.isV2), ...cards.filter((c) => c.isV2)];
  const tags = ["All", ...Array.from(new Set(tagOrder.map((p) => p.tag)))];
  const filtered = activeTag === "All" ? cards : cards.filter((p) => p.tag === activeTag);

  return (
    <>
      <PageHero
        compact
        image={pageHero}
        eyebrow="Blog"
        title="Blog"
        subtitle="Discover our blog and explore the latest tips and ideas on yacht rental, private cruises, yacht parties, and fishing trips in Dubai."
      />

      <section className="mx-auto max-w-[1440px] px-4 py-12 md:py-16">
        <SectionHeading
          title="Latest Yacht Articles & Tips in Dubai"
          subtitle="Discover the latest articles and tips on yacht rental, yacht parties, fishing trips, and marine experiences in Dubai."
        />
        <div className="mb-10 flex flex-wrap justify-center gap-2">
          {tags.map((t) => {
            const active = activeTag === t;
            return (
              <button
                key={t}
                type="button"
                onClick={() => setActiveTag(t)}
                className={`rounded-full border px-4 py-1.5 text-xs font-bold transition-colors md:text-sm ${
                  active
                    ? "border-gold bg-gold text-primary-deep"
                    : "border-gold/40 bg-card text-foreground hover:border-gold/70"
                }`}
              >
                #{t}
              </button>
            );
          })}
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((p, i) => (
            <Reveal as="article" key={p.slug} delay={i * 60}>
              <Link
                to="/blog/$slug/"
                params={{ slug: p.slug }}
                className="group block h-full overflow-hidden rounded-2xl border border-border bg-card shadow-luxe transition-transform hover:-translate-y-1"
              >
                <div className={`relative aspect-[3/2] overflow-hidden${p.image ? "" : " bg-primary-deep"}`}>
                  {p.image ? (
                    <img
                      src={p.image.url}
                      alt={p.image.alt}
                      loading="lazy"
                      width={p.image.width ?? 1200}
                      height={p.image.height ?? 800}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  ) : null}
                  <span className="absolute end-3 top-3 rounded-full bg-gold px-3 py-1 text-xs font-bold text-primary-deep">
                    {p.tag}
                  </span>
                </div>
                <div className="p-5">
                  <div className="flex items-center gap-3 text-xs text-muted-foreground">
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="h-3 w-3" /> {p.dateLabel}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Tag className="h-3 w-3" /> {p.tag}
                    </span>
                  </div>
                  <h3 className="mt-3 line-clamp-2 text-lg font-bold text-foreground group-hover:text-gold-deep">
                    {p.title}
                  </h3>
                  <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted-foreground">{p.text}</p>
                  <span className="mt-4 inline-block text-sm font-bold text-gold-deep">Read article →</span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}

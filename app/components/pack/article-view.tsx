"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowUpRight, BookOpen } from "lucide-react";
import {
  estimateReadingMinutes,
  getArticleHref,
  prepareArticleHtml,
  type ArticleItem,
} from "@/lib/cms-shared";
import { useLivePortfolio } from "@/lib/use-live-cms";
import ShareArticleButton from "./share-article-button";

export function ArticleView({
  slug,
  initialArticle,
  initialArticles = [],
  knownSlugs = [],
}: {
  slug: string;
  initialArticle?: ArticleItem | null;
  initialArticles?: ArticleItem[];
  knownSlugs?: string[];
}) {
  const { live, loading } = useLivePortfolio();

  const liveArticles = live?.articles;
  const allArticles = Array.isArray(liveArticles) ? liveArticles : initialArticles;
  const article =
    (Array.isArray(liveArticles)
      ? liveArticles.find((item) => item.slug === slug)
      : undefined) || initialArticle || null;

  if (!article) {
    if (loading && slug) {
      return (
        <main className="atmospheric-hero-canvas min-h-[75vh]">
          <div className="page-shell pb-24 pt-28 sm:pt-36">
            <div className="mx-auto max-w-3xl text-center">
              <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-muted-foreground">
                Loading article...
              </p>
              <div className="mx-auto mt-6 h-12 w-3/4 rounded-2xl bg-secondary/70" />
              <div className="mx-auto mt-4 h-5 w-1/2 rounded-xl bg-secondary/60" />
            </div>
          </div>
        </main>
      );
    }

    return (
      <main className="atmospheric-hero-canvas min-h-[75vh]">
        <div className="page-shell pb-24 pt-28 sm:pt-36">
          <div className="surface-card mx-auto max-w-2xl p-8 text-center sm:p-10">
            <div className="mx-auto mb-5 flex h-11 w-11 items-center justify-center rounded-full bg-primary-soft text-primary">
              <BookOpen size={20} aria-hidden="true" />
            </div>
            <h1 className="text-2xl font-semibold tracking-[-0.03em] text-foreground">
              Article not found
            </h1>
            <p className="mx-auto mt-2.5 max-w-[46ch] text-sm leading-7 text-muted-foreground">
              This article may still be a draft, moved, or the CMS is temporarily unreachable.
            </p>
            <Link href="/blogs" className="action-pill-primary mt-6 inline-flex">
              <ArrowLeft size={15} aria-hidden="true" />
              <span>Back to writing</span>
            </Link>
          </div>
        </div>
      </main>
    );
  }

  const related = allArticles.filter((item) => item.slug !== article.slug).slice(0, 3);
  const readingMinutes = estimateReadingMinutes(article.content_html);
  const { html: contentHtml, headings } = prepareArticleHtml(article.content_html);
  const primaryTag = article.tags?.[0] || "Writing";
  const formattedDate = new Date(article.published_at).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <main className="atmospheric-hero-canvas min-h-[80vh]">
      <div className="page-shell pb-24 pt-28 sm:pt-36">
        <header className="mx-auto max-w-3xl text-center">
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex flex-wrap items-center justify-center gap-2 font-mono text-[11px] uppercase tracking-[0.09em] text-muted-foreground"
          >
            <Link href="/" className="transition-colors hover:text-foreground">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <Link href="/blogs" className="transition-colors hover:text-foreground">
              Writing
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-primary">{primaryTag}</span>
          </nav>

          <h1 className="text-balance text-[clamp(2.1rem,5.2vw,3.6rem)] font-semibold leading-[1.06] tracking-[-0.044em] text-foreground [overflow-wrap:anywhere]">
            {article.title}
          </h1>

          {article.excerpt && (
            <p className="mx-auto mt-5 max-w-[58ch] text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
              {article.excerpt}
            </p>
          )}

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4 border-y border-border/80 py-3.5 text-xs text-muted-foreground">
            <time dateTime={article.published_at} className="font-mono">
              {formattedDate}
            </time>
            <span className="text-border-strong" aria-hidden="true">
              ·
            </span>
            <span className="font-mono">{readingMinutes} min read</span>
            <span className="text-border-strong" aria-hidden="true">
              ·
            </span>
            <ShareArticleButton title={article.title} />
          </div>
        </header>

        {article.cover_image && (
          <figure className="mx-auto mt-10 max-w-5xl sm:mt-12">
            <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[26px] border border-border/90 bg-secondary/45 shadow-[0_24px_60px_-30px_rgba(16,21,30,0.22)]">
              <Image
                src={article.cover_image}
                alt={article.title}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 1024px"
                className="object-cover"
              />
            </div>
          </figure>
        )}

        <div className="mx-auto mt-12 grid max-w-6xl gap-10 xl:grid-cols-[210px_minmax(0,68ch)_210px] xl:items-start xl:justify-center xl:gap-12">
          <aside className="hidden xl:sticky xl:top-28 xl:block">
            {headings.length >= 2 && (
              <nav aria-label="Table of contents" className="border-l border-border/80 pl-4">
                <p className="mb-3 font-mono text-[10.5px] font-medium uppercase tracking-[0.1em] text-muted-foreground">
                  On this page
                </p>
                <ul className="space-y-2.5 text-[12.5px] leading-snug">
                  {headings.map((h) => (
                    <li key={h.id} className={h.level === 3 ? "pl-3" : ""}>
                      <a
                        href={`#${h.id}`}
                        className="text-muted-foreground transition-colors hover:text-primary"
                      >
                        {h.text}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            )}
          </aside>

          <article className="mx-auto w-full min-w-0 max-w-[68ch]">
            {headings.length >= 2 && (
              <details className="mb-8 rounded-2xl border border-border/90 bg-card/80 px-5 py-3.5 xl:hidden">
                <summary className="cursor-pointer font-mono text-[11px] font-medium uppercase tracking-[0.09em] text-muted-foreground">
                  Jump to section ({headings.length})
                </summary>
                <ul className="mt-3 space-y-2 text-sm">
                  {headings.map((h) => (
                    <li key={h.id} className={h.level === 3 ? "pl-3" : ""}>
                      <a href={`#${h.id}`} className="text-muted-foreground hover:text-primary">
                        {h.text}
                      </a>
                    </li>
                  ))}
                </ul>
              </details>
            )}

            <div
              className="tinymce-content editorial-prose"
              dangerouslySetInnerHTML={{ __html: contentHtml }}
            />

            <footer className="mt-14 border-t border-border/80 pt-8">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="mr-1 font-mono text-[11px] uppercase tracking-[0.08em] text-muted-foreground">
                    Posted in
                  </span>
                  {(article.tags?.length ? article.tags : ["notes"]).map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-border/90 bg-card px-3 py-1 text-xs font-medium text-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <ShareArticleButton title={article.title} />
              </div>

              <div className="mt-8">
                <Link
                  href="/blogs"
                  className="action-pill-secondary inline-flex min-h-10 px-4 text-xs"
                >
                  <ArrowLeft size={14} aria-hidden="true" />
                  <span>All articles</span>
                </Link>
              </div>
            </footer>
          </article>

          <div className="hidden xl:block" aria-hidden="true" />
        </div>

        {related.length > 0 && (
          <section
            aria-label="Related stories"
            className="mx-auto mt-20 max-w-5xl border-t border-border/80 pt-14"
          >
            <div className="mb-8 flex items-end justify-between gap-4">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-muted-foreground">
                  Keep reading
                </p>
                <h2 className="mt-2 text-2xl font-semibold tracking-[-0.03em] text-foreground sm:text-3xl">
                  Related stories.
                </h2>
              </div>
              <Link href="/blogs" className="text-xs font-semibold text-primary hover:underline">
                View all
              </Link>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => (
                <article key={item.slug} className="group min-w-0">
                  <Link
                    href={getArticleHref(item.slug, knownSlugs)}
                    className="surface-card surface-card-interactive flex h-full flex-col overflow-hidden p-4"
                  >
                    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-border/70 bg-secondary/50">
                      {item.cover_image ? (
                        <Image
                          src={item.cover_image}
                          alt={item.title}
                          fill
                          sizes="(max-width: 767px) 100vw, 320px"
                          className="object-cover"
                        />
                      ) : (
                        <div className="atmospheric-band flex h-full w-full items-end p-4">
                          <span className="font-mono text-[10.5px] uppercase tracking-[0.08em] text-muted-foreground">
                            {item.tags?.[0] || "Article"}
                          </span>
                        </div>
                      )}
                    </div>
                    <div className="flex flex-grow flex-col justify-between px-1 pb-1 pt-4">
                      <div>
                        <p className="font-mono text-[11px] text-muted-foreground">
                          {new Date(item.published_at).toLocaleDateString("en-US", {
                            year: "numeric",
                            month: "short",
                            day: "numeric",
                          })}
                        </p>
                        <h3 className="mt-1.5 line-clamp-2 text-base font-semibold leading-snug tracking-tight text-foreground transition-colors group-hover:text-primary">
                          {item.title}
                        </h3>
                      </div>
                      <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-foreground transition-colors group-hover:text-primary">
                        <span>Read story</span>
                        <ArrowUpRight size={13} aria-hidden="true" />
                      </span>
                    </div>
                  </Link>
                </article>
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}

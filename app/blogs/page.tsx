import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowUpRight, BookOpen } from "lucide-react";
import { estimateReadingMinutes, getArticles } from "@/lib/content";

export default function Page() {
  const articles = getArticles();
  const [featured, ...rest] = articles;

  return (
    <main className="atmospheric-hero-canvas min-h-[75vh]">
      <div className="page-shell pb-20 pt-28 sm:pt-36">
        <Link
          href="/"
          className="action-pill-secondary mb-10 inline-flex min-h-10 px-4 text-xs"
        >
          <ArrowLeft size={14} aria-hidden="true" />
          <span>Back to portfolio</span>
        </Link>

        <div className="mb-12 max-w-2xl">
          <p className="mb-4 font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-muted-foreground">
            Notes / Writing
          </p>
          <h1 className="text-[clamp(2.25rem,5vw,3.5rem)] font-semibold leading-[1.06] tracking-[-0.045em] text-foreground [overflow-wrap:anywhere]">
            Writing.{" "}
            <span className="text-display-muted">Notes from the build.</span>
          </h1>
          <p className="mt-4 text-[15px] leading-7 text-muted-foreground">
            Practical lessons, backend experiments, and engineering notes collected along the way.
          </p>
        </div>

        {!featured ? (
          <div className="surface-card max-w-3xl p-7 sm:p-10">
            <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-full bg-primary-soft text-primary">
              <BookOpen size={20} aria-hidden="true" />
            </div>
            <h2 className="text-xl font-semibold tracking-[-0.025em] text-foreground">
              Articles &amp; Technical Notes
            </h2>
            <p className="mt-2.5 max-w-[56ch] text-sm leading-7 text-muted-foreground">
              No articles have been published from the CMS yet. Publish one from the admin panel to see it appear here on the next sync.
            </p>
            <a
              href="https://github.com/reyhananf"
              target="_blank"
              rel="noopener noreferrer"
              className="action-pill-primary mt-6"
            >
              <span>View GitHub profile</span>
              <ArrowUpRight size={15} aria-hidden="true" />
              <span className="sr-only"> (opens in new tab)</span>
            </a>
          </div>
        ) : (
          <div className="space-y-10">
            {/* Featured latest story */}
            <article className="group">
              <Link
                href={`/blogs/${featured.slug}`}
                className="surface-card surface-card-interactive grid overflow-hidden md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]"
              >
                <div className="relative aspect-[16/10] w-full bg-secondary/50 md:aspect-auto md:min-h-[320px]">
                  {featured.cover_image ? (
                    <Image
                      src={featured.cover_image}
                      alt={featured.title}
                      fill
                      priority
                      sizes="(max-width: 767px) 100vw, 640px"
                      className="object-cover"
                    />
                  ) : (
                    <div className="atmospheric-band flex h-full w-full items-end p-8">
                      <span className="font-mono text-xs uppercase tracking-[0.1em] text-muted-foreground">
                        Latest story
                      </span>
                    </div>
                  )}
                </div>

                <div className="flex flex-col justify-between p-6 sm:p-8 lg:p-10">
                  <div>
                    <div className="mb-4 flex flex-wrap items-center gap-2 font-mono text-[11px] text-muted-foreground">
                      <span className="text-primary">Latest</span>
                      <span aria-hidden="true">·</span>
                      <time dateTime={featured.published_at}>
                        {new Date(featured.published_at).toLocaleDateString("en-US", {
                          year: "numeric",
                          month: "short",
                          day: "numeric",
                        })}
                      </time>
                      <span aria-hidden="true">·</span>
                      <span>{estimateReadingMinutes(featured.content_html)} min read</span>
                    </div>

                    <h2 className="text-2xl font-semibold leading-tight tracking-[-0.03em] text-foreground transition-colors group-hover:text-primary sm:text-3xl">
                      {featured.title}
                    </h2>
                    {featured.excerpt && (
                      <p className="mt-4 text-sm leading-7 text-muted-foreground">
                        {featured.excerpt}
                      </p>
                    )}
                  </div>

                  <div className="mt-8 flex items-center justify-between border-t border-border/70 pt-5">
                    <span className="text-[13px] font-semibold text-foreground transition-colors group-hover:text-primary">
                      Read article
                    </span>
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-foreground text-background transition-[background-color,color] duration-200 group-hover:bg-primary group-hover:text-primary-foreground">
                      <ArrowUpRight size={16} aria-hidden="true" />
                    </span>
                  </div>
                </div>
              </Link>
            </article>

            {rest.length > 0 && (
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {rest.map((article) => (
                  <article key={article.slug} className="group min-w-0">
                    <Link
                      href={`/blogs/${article.slug}`}
                      className="surface-card surface-card-interactive flex h-full flex-col overflow-hidden p-4"
                    >
                      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-border/70 bg-secondary/50">
                        {article.cover_image ? (
                          <Image
                            src={article.cover_image}
                            alt={article.title}
                            fill
                            sizes="(max-width: 767px) 100vw, 360px"
                            className="object-cover"
                          />
                        ) : (
                          <div className="atmospheric-band flex h-full w-full items-end p-5">
                            <span className="font-mono text-[10.5px] uppercase tracking-[0.08em] text-muted-foreground">
                              {article.tags?.[0] || "Article"}
                            </span>
                          </div>
                        )}
                      </div>
                      <div className="flex flex-grow flex-col justify-between px-1 pb-1 pt-5">
                        <div>
                          <p className="font-mono text-[11px] text-muted-foreground">
                            {new Date(article.published_at).toLocaleDateString("en-US", {
                              year: "numeric",
                              month: "short",
                              day: "numeric",
                            })}
                            {" · "}
                            {estimateReadingMinutes(article.content_html)} min read
                          </p>
                          <h2 className="mt-2 line-clamp-2 text-lg font-semibold leading-snug tracking-[-0.025em] text-foreground transition-colors group-hover:text-primary">
                            {article.title}
                          </h2>
                          {article.excerpt && (
                            <p className="mt-2 line-clamp-2 text-[13px] leading-6 text-muted-foreground">
                              {article.excerpt}
                            </p>
                          )}
                        </div>
                      </div>
                    </Link>
                  </article>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </main>
  );
}

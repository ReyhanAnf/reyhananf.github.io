"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Bookmark } from "lucide-react";
import type { DesignRefItem } from "@/lib/cms-shared";
import { useLivePortfolio } from "@/lib/use-live-cms";
import { cn } from "@/lib/utils";

function getHost(url: string) {
  try {
    return new URL(url).hostname;
  } catch {
    return url;
  }
}

export function ReferencesGallery({ refs: initialRefs }: { refs: DesignRefItem[] }) {
  const { live } = useLivePortfolio();
  const refs = Array.isArray(live?.design_refs) ? live.design_refs : initialRefs;
  const [selectedTag, setSelectedTag] = useState("all");

  const allTags = useMemo(() => {
    const set = new Set<string>();
    for (const ref of refs) {
      for (const tag of ref.tags) set.add(tag);
    }
    return Array.from(set).sort();
  }, [refs]);

  const filtered = useMemo(() => {
    if (selectedTag === "all") return refs;
    return refs.filter((ref) => ref.tags.includes(selectedTag));
  }, [refs, selectedTag]);

  if (refs.length === 0) {
    return (
      <div className="surface-card max-w-3xl p-8 sm:p-10">
        <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-full bg-primary-soft text-primary">
          <Bookmark size={20} aria-hidden="true" />
        </div>
        <h2 className="text-xl font-semibold tracking-[-0.025em] text-foreground">
          Curated references coming soon
        </h2>
        <p className="mt-2.5 max-w-[54ch] text-sm leading-7 text-muted-foreground">
          Websites, layouts, typography systems, and interface details saved from the CMS will appear here.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {allTags.length > 0 && (
        <div role="group" aria-label="Filter by tag" className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setSelectedTag("all")}
            aria-pressed={selectedTag === "all"}
            className={cn(
              "inline-flex min-h-10 items-center whitespace-nowrap rounded-full border px-4 text-xs font-medium transition-[background-color,color,border-color] duration-150 active:translate-y-px",
              selectedTag === "all"
                ? "border-foreground bg-foreground text-background"
                : "border-border/80 bg-card text-muted-foreground hover:border-border-strong hover:text-foreground"
            )}
          >
            All
          </button>
          {allTags.map((tag) => {
            const active = selectedTag === tag;
            return (
              <button
                key={tag}
                type="button"
                onClick={() => setSelectedTag(tag)}
                aria-pressed={active}
                className={cn(
                  "inline-flex min-h-10 items-center whitespace-nowrap rounded-full border px-4 text-xs font-medium transition-[background-color,color,border-color] duration-150 active:translate-y-px",
                  active
                    ? "border-foreground bg-foreground text-background"
                    : "border-border/80 bg-card text-muted-foreground hover:border-border-strong hover:text-foreground"
                )}
              >
                {tag}
              </button>
            );
          })}
        </div>
      )}

      <div className="grid gap-6 md:grid-cols-2 md:gap-7">
        {filtered.map((item, idx) => (
          <article
            key={item.id}
            className={cn("group min-w-0", idx % 2 === 1 && "md:mt-10")}
          >
            <a
              href={item.source_url}
              target="_blank"
              rel="noopener noreferrer"
              className="surface-card surface-card-interactive flex h-full flex-col overflow-hidden p-4 sm:p-5"
            >
              {item.screenshot && (
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[20px] border border-border/70 bg-secondary/50">
                  <Image
                    src={item.screenshot}
                    alt={`${item.title} screenshot`}
                    fill
                    sizes="(max-width: 767px) 100vw, 540px"
                    className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                  />
                </div>
              )}

              <div className="flex flex-grow flex-col justify-between px-2 pb-2 pt-5">
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div className="min-w-0">
                      <p className="font-mono text-[11px] font-medium text-muted-foreground">
                        {String(idx + 1).padStart(2, "0")} / {getHost(item.source_url)}
                      </p>
                      <h2 className="mt-1.5 text-xl font-semibold tracking-[-0.03em] text-foreground transition-colors group-hover:text-primary [overflow-wrap:anywhere]">
                        {item.title}
                      </h2>
                    </div>
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-foreground text-background transition-[background-color,color] duration-200 group-hover:bg-primary group-hover:text-primary-foreground">
                      <ArrowUpRight size={16} aria-hidden="true" />
                    </span>
                  </div>

                  {item.notes && (
                    <p className="mt-3 text-[13px] leading-6 text-muted-foreground">
                      {item.notes}
                    </p>
                  )}
                </div>

                {item.tags.length > 0 && (
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-border/80 bg-background px-2.5 py-1 text-[11px] font-medium text-muted-foreground"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </a>
          </article>
        ))}
      </div>
    </div>
  );
}

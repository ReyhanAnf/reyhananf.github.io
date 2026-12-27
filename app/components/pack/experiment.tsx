"use client";

import type { PortfolioProject } from "@/lib/cms-shared";
import { useLivePortfolio } from "@/lib/use-live-cms";
import Image from "next/image";
import { ArrowUpRight, Code2 } from "lucide-react";

export default function Experiment({ initialItems = [] }: { initialItems?: PortfolioProject[] }) {
  const { live } = useLivePortfolio();
  const items = Array.isArray(live?.playground) ? live.playground : initialItems;

  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((experiment, index) => {
        const demo = Boolean(experiment.link && experiment.link !== "#");
        const source = Boolean(experiment.source && experiment.source !== "#");
        const destination = demo ? experiment.link : source ? experiment.source : undefined;
        const number = String(index + 1).padStart(2, "0");

        const media = (
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[20px] border border-border/70 bg-secondary/50">
            {experiment.image && (
              <Image
                src={experiment.image}
                alt={`${experiment.title} preview`}
                fill
                sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 360px"
                className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.025]"
              />
            )}
            {destination && (
              <span className="absolute bottom-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-foreground text-background transition-[background-color,color] duration-200 group-hover:bg-primary group-hover:text-primary-foreground">
                <ArrowUpRight size={15} aria-hidden="true" />
              </span>
            )}
          </div>
        );

        return (
          <article
            key={experiment.slug || experiment.title}
            className="surface-card surface-card-interactive group flex min-w-0 flex-col p-4"
          >
            {destination ? (
              <a
                href={destination}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${demo ? "Open" : "View source for"} ${experiment.title} (opens in new tab)`}
                className="block rounded-[20px]"
              >
                {media}
              </a>
            ) : (
              media
            )}

            <div className="flex flex-grow flex-col px-1.5 pb-1.5 pt-4">
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <span className="font-mono text-[10px] font-medium uppercase tracking-[0.08em] text-muted-foreground">
                    {number} / {experiment.category}
                  </span>
                  <h3 className="mt-1 text-[16px] font-semibold tracking-[-0.02em] text-foreground [overflow-wrap:anywhere]">
                    {destination ? (
                      <a
                        href={destination}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="transition-colors hover:text-primary"
                      >
                        {experiment.title}
                        <span className="sr-only"> (opens in new tab)</span>
                      </a>
                    ) : (
                      experiment.title
                    )}
                  </h3>
                </div>

                {source && (
                  <a
                    href={experiment.source}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Source code for ${experiment.title} (opens in new tab)`}
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-border/80 bg-background text-muted-foreground transition-colors hover:border-primary hover:text-primary"
                  >
                    <Code2 size={15} aria-hidden="true" />
                  </a>
                )}
              </div>

              <p className="mt-2.5 flex-grow text-[13px] leading-6 text-muted-foreground">
                {experiment.description}
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-1.5">
                {experiment.tech.map((techName) => (
                  <span
                    key={techName}
                    className="rounded-full border border-border/80 bg-background px-2.5 py-0.5 text-[11px] font-medium text-muted-foreground"
                  >
                    {techName}
                  </span>
                ))}
                {!destination && (
                  <span className="ml-auto font-mono text-[10px] uppercase tracking-[0.06em] text-muted-foreground">
                    Local
                  </span>
                )}
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}

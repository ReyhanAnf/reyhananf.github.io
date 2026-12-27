"use client";

import type { PortfolioProject } from "@/lib/cms-shared";
import { useLivePortfolio } from "@/lib/use-live-cms";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

function getHostname(url: string) {
  if (!url || url === "#") return null;
  try {
    return new URL(url).hostname;
  } catch {
    return null;
  }
}

export default function Project({ initialProjects = [] }: { initialProjects?: PortfolioProject[] }) {
  const { live } = useLivePortfolio();
  const projects =
    Array.isArray(live?.projects) && live.projects.length > 0 ? live.projects : initialProjects;
  if (projects.length === 0) return null;

  const [featured, ...rest] = projects;
  const featuredHost = getHostname(featured.link) ?? "Featured";

  return (
    <div className="space-y-6 sm:space-y-8">
      <article className="group min-w-0">
        <a
          href={featured.link}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Explore ${featured.title} (opens in new tab)`}
          className="project-card surface-card surface-card-interactive grid overflow-hidden md:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] md:items-stretch"
        >
          <div className="relative flex min-w-0 items-center bg-secondary/55 p-4 sm:p-6 lg:p-8">
            <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl border border-border/80 bg-card md:aspect-[16/10]">
              {featured.image && (
                <Image
                  src={featured.image}
                  alt={`${featured.title} application preview`}
                  fill
                  sizes="(max-width: 767px) 100vw, 640px"
                  className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                />
              )}
            </div>
          </div>

          <div className="flex min-w-0 flex-col justify-between p-6 sm:p-8 lg:p-10">
            <div>
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] font-medium text-muted-foreground">
                <span>
                  <span className="text-primary">01</span> / Featured
                </span>
                <span>{featuredHost}</span>
              </div>

              <h3 className="text-2xl font-semibold leading-tight tracking-[-0.035em] text-foreground transition-colors group-hover:text-primary sm:text-4xl [overflow-wrap:anywhere]">
                {featured.title}
              </h3>
              <p className="mt-4 max-w-[44ch] text-sm leading-7 text-muted-foreground">
                {featured.description}
              </p>

              <ul aria-label="Technologies" className="mt-6 flex flex-wrap gap-2">
                {featured.tech.map((techName) => (
                  <li
                    key={techName}
                    className="rounded-full border border-border/80 bg-background px-3 py-1 text-[11px] font-medium text-muted-foreground"
                  >
                    {techName}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 flex items-center justify-between gap-4 border-t border-border/70 pt-5">
              <span className="text-[13px] font-semibold text-foreground transition-colors group-hover:text-primary">
                Visit live site
              </span>
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-foreground text-background transition-[background-color,color] duration-200 group-hover:bg-primary group-hover:text-primary-foreground">
                <ArrowUpRight size={16} aria-hidden="true" />
              </span>
            </div>
          </div>
        </a>
      </article>

      <div className="grid gap-6 md:grid-cols-2 md:gap-7">
        {rest.map((project, idx) => {
          const number = String(idx + 2).padStart(2, "0");
          const hostname = getHostname(project.link) ?? "Project";
          const isOrphanLast = rest.length % 2 === 1 && idx === rest.length - 1;
          const staggered = !isOrphanLast && idx % 2 === 1;
          return (
            <article
              key={project.slug || project.title}
              className={cn(
                "group min-w-0",
                staggered && "md:mt-10",
                isOrphanLast && "md:col-span-2 md:mt-2"
              )}
            >
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Explore ${project.title} (opens in new tab)`}
                className={cn(
                  "project-card surface-card surface-card-interactive flex h-full flex-col overflow-hidden p-4 sm:p-5",
                  isOrphanLast && "md:grid md:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] md:items-center md:gap-8 md:p-6"
                )}
              >
                <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[20px] border border-border/70 bg-secondary/50">
                  {project.image && (
                    <Image
                      src={project.image}
                      alt={`${project.title} application preview`}
                      fill
                      sizes={isOrphanLast ? "(max-width: 767px) 100vw, 580px" : "(max-width: 767px) 100vw, 540px"}
                      className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                    />
                  )}
                </div>

                <div className={cn("flex flex-grow flex-col justify-between px-2 pb-2 pt-5", isOrphanLast && "md:p-2")}>
                  <div>
                    <div className="flex items-start justify-between gap-4">
                      <div className="min-w-0">
                        <p className="font-mono text-[11px] font-medium text-muted-foreground">
                          {number} / {hostname}
                        </p>
                        <h3 className="mt-1.5 text-xl font-semibold leading-snug tracking-[-0.03em] text-foreground transition-colors group-hover:text-primary [overflow-wrap:anywhere]">
                          {project.title}
                        </h3>
                      </div>
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-foreground text-background transition-[background-color,color] duration-200 group-hover:bg-primary group-hover:text-primary-foreground">
                        <ArrowUpRight size={16} aria-hidden="true" />
                      </span>
                    </div>
                    <p className="mt-3 text-[13px] leading-6 text-muted-foreground">
                      {project.description}
                    </p>
                  </div>

                  <ul aria-label="Technologies" className="mt-5 flex flex-wrap gap-1.5">
                    {project.tech.map((techName) => (
                      <li
                        key={techName}
                        className="rounded-full border border-border/80 bg-background px-2.5 py-1 text-[11px] font-medium text-muted-foreground"
                      >
                        {techName}
                      </li>
                    ))}
                  </ul>
                </div>
              </a>
            </article>
          );
        })}
      </div>
    </div>
  );
}

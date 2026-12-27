"use client";

import { EXPERIENCE } from "@/lib/vars";
import type { SiteProfile } from "@/lib/cms-shared";
import { useLivePortfolio } from "@/lib/use-live-cms";

export default function Experience({ initialProfile }: { initialProfile?: SiteProfile | null }) {
  const { live } = useLivePortfolio();
  const profile = live?.profile && live.profile.full_name ? live.profile : initialProfile;
  const list =
    profile?.experiences && profile.experiences.length > 0
      ? profile.experiences.map((item) => ({
          title: item.role,
          company: item.company,
          date: item.period,
          description: item.summary,
        }))
      : EXPERIENCE;

  return (
    <div className="surface-card overflow-hidden">
      <div className="divide-y divide-border/80">
        {list.map((experience) => {
          const isCurrent = experience.date.includes("Present");
          return (
            <article
              key={`${experience.company}-${experience.date}`}
              className="grid gap-4 p-6 transition-colors duration-150 hover:bg-secondary/35 sm:grid-cols-[minmax(0,165px)_minmax(0,1fr)] sm:gap-x-8 sm:p-7 lg:grid-cols-[minmax(0,175px)_minmax(0,1fr)_minmax(0,1.2fr)] lg:gap-x-10 lg:p-8"
            >
              <div className="flex flex-wrap items-center gap-2.5 sm:flex-col sm:items-start">
                <p className="font-mono text-xs font-medium tabular-nums text-muted-foreground">
                  {experience.date}
                </p>
                {isCurrent && (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-primary-soft px-2.5 py-0.5 text-[11px] font-medium text-primary">
                    <span className="h-1.5 w-1.5 rounded-full bg-primary" aria-hidden="true" />
                    Current
                  </span>
                )}
              </div>

              <div className="min-w-0">
                <h3 className="text-[17px] font-semibold tracking-[-0.025em] text-foreground [overflow-wrap:anywhere]">
                  {experience.title}
                </h3>
                <p className="mt-1 text-[13px] font-medium text-display-muted">
                  {experience.company}
                </p>
              </div>

              <p className="text-[13px] leading-6 text-muted-foreground sm:col-start-2 lg:col-start-auto">
                {experience.description}
              </p>
            </article>
          );
        })}
      </div>
    </div>
  );
}

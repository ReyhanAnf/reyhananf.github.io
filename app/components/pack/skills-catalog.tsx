"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Download, Search, Terminal } from "lucide-react";
import type { SkillItem, SkillPlatform } from "@/lib/cms-shared";
import { useLiveSkills } from "@/lib/use-live-cms";
import { CopyButton } from "./copy-button";
import { cn } from "@/lib/utils";

export function SkillsCatalog({
  skills: initialSkills,
  platforms: initialPlatforms,
}: {
  skills: SkillItem[];
  platforms: SkillPlatform[];
}) {
  const { live } = useLiveSkills();
  const skills = Array.isArray(live?.skills) ? live.skills : initialSkills;
  const platforms = Array.isArray(live?.platforms) ? live.platforms : initialPlatforms;
  const [selectedPlatform, setSelectedPlatform] = useState("all");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return skills.filter((skill) => {
      const matchPlatform =
        selectedPlatform === "all" || skill.platforms.includes(selectedPlatform);
      const matchQuery =
        !q ||
        skill.name.toLowerCase().includes(q) ||
        skill.summary.toLowerCase().includes(q) ||
        skill.category.toLowerCase().includes(q);
      return matchPlatform && matchQuery;
    });
  }, [skills, selectedPlatform, query]);

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div
          role="group"
          aria-label="Filter by platform"
          className="flex flex-wrap items-center gap-2"
        >
          <button
            type="button"
            onClick={() => setSelectedPlatform("all")}
            aria-pressed={selectedPlatform === "all"}
            className={cn(
              "inline-flex min-h-10 items-center whitespace-nowrap rounded-full border px-4 text-xs font-medium transition-[background-color,color,border-color] duration-150 active:translate-y-px",
              selectedPlatform === "all"
                ? "border-foreground bg-foreground text-background"
                : "border-border/80 bg-card text-muted-foreground hover:border-border-strong hover:text-foreground"
            )}
          >
            All
          </button>
          {platforms.map((platform) => {
            const active = selectedPlatform === platform.slug;
            return (
              <button
                key={platform.slug}
                type="button"
                onClick={() => setSelectedPlatform(platform.slug)}
                aria-pressed={active}
                className={cn(
                  "inline-flex min-h-10 items-center whitespace-nowrap rounded-full border px-4 text-xs font-medium transition-[background-color,color,border-color] duration-150 active:translate-y-px",
                  active
                    ? "border-foreground bg-foreground text-background"
                    : "border-border/80 bg-card text-muted-foreground hover:border-border-strong hover:text-foreground"
                )}
              >
                {platform.name}
              </button>
            );
          })}
        </div>

        <label className="relative flex w-full items-center md:w-72">
          <span className="sr-only">Search skills</span>
          <Search
            size={15}
            className="pointer-events-none absolute left-4 text-muted-foreground"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search skills..."
            className="h-11 w-full rounded-full border border-border bg-card pl-10 pr-4 text-[13px] text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-2 focus:outline-offset-2 focus:outline-ring"
          />
        </label>
      </div>

      {filtered.length === 0 ? (
        <div className="surface-card max-w-3xl p-8 sm:p-10">
          <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-full bg-primary-soft text-primary">
            <Terminal size={20} aria-hidden="true" />
          </div>
          <h2 className="text-xl font-semibold tracking-[-0.025em] text-foreground">
            {skills.length === 0 ? "No skills published yet" : "No matching skills"}
          </h2>
          <p className="mt-2.5 max-w-[54ch] text-sm leading-7 text-muted-foreground">
            {skills.length === 0
              ? "Published agent skills and installable SKILL.md packages from the CMS will appear here as soon as they are added and synced."
              : "Try clearing the search query or selecting a different target platform."}
          </p>
        </div>
      ) : (
        <div className="grid gap-5 md:grid-cols-2">
          {filtered.map((skill) => (
            <article
              key={skill.slug}
              className="surface-card surface-card-interactive flex min-w-0 flex-col justify-between p-6 sm:p-7"
            >
              <div>
                <div className="flex items-start justify-between gap-4">
                  <div className="min-w-0">
                    <p className="font-mono text-[11px] font-medium text-muted-foreground">
                      v{skill.version} / {skill.category}
                    </p>
                    <h2 className="mt-1.5 text-xl font-semibold tracking-[-0.03em] text-foreground [overflow-wrap:anywhere]">
                      <Link
                        href={`/skills/${skill.slug}`}
                        className="transition-colors hover:text-primary"
                      >
                        {skill.name}
                      </Link>
                    </h2>
                  </div>

                  <span className="shrink-0 font-mono text-[11px] tabular-nums text-muted-foreground">
                    {skill.download_count} dl
                  </span>
                </div>

                <p className="mt-3 text-[13px] leading-6 text-muted-foreground">
                  {skill.summary}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {skill.platforms.map((platformSlug) => {
                    const label =
                      platforms.find((p) => p.slug === platformSlug)?.name ?? platformSlug;
                    return (
                      <span
                        key={platformSlug}
                        className="rounded-full border border-border/80 bg-background px-2.5 py-0.5 text-[11px] font-medium text-foreground"
                      >
                        {label}
                      </span>
                    );
                  })}
                </div>

                <pre className="mt-5 overflow-x-auto rounded-2xl border border-border/80 bg-foreground px-4 py-3 font-mono text-[12px] leading-relaxed text-background">
                  <code>{skill.install_cmd}</code>
                </pre>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-border/70 pt-4">
                <div className="flex flex-wrap items-center gap-2">
                  <CopyButton value={skill.install_cmd} label="Copy install" copiedLabel="Copied" variant="primary" />
                  <a
                    href={skill.download_url}
                    className="action-pill-secondary min-h-10 px-4 text-xs"
                  >
                    <Download size={14} aria-hidden="true" />
                    <span>Download</span>
                  </a>
                </div>

                <Link
                  href={`/skills/${skill.slug}`}
                  className="inline-flex min-h-10 items-center gap-1 whitespace-nowrap px-2 text-xs font-semibold text-foreground transition-colors hover:text-primary"
                >
                  <span>View SKILL.md</span>
                  <ArrowUpRight size={14} aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

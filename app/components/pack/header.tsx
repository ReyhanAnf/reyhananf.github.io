"use client";

import { ArrowDown, ArrowUpRight, Github, Linkedin } from "lucide-react";
import type { SiteProfile } from "@/lib/cms-shared";
import { useLivePortfolio } from "@/lib/use-live-cms";

const DEFAULT_STACK = ["Laravel", "Livewire", "Vue", "Blade", "Go"];

export default function Header({ initialProfile }: { initialProfile?: SiteProfile | null }) {
  const { live } = useLivePortfolio();
  const profile = live?.profile && live.profile.full_name ? live.profile : initialProfile;
  const fullName = profile?.full_name || "Reyhan Andrea Firdaus";
  const nameParts = fullName.split(" ");
  const lastName = nameParts.length > 1 ? nameParts.pop() : "";
  const firstNames = nameParts.join(" ");
  const roleLine = `${profile?.role_title || "Full Stack Web Developer"} · ${profile?.location || "Indonesia"}`;
  const headline = profile?.headline || "Reliable web applications.";
  const headlineMuted = profile?.headline_muted || "Clear from UI to backend.";
  const bio =
    profile?.bio ||
    "Full stack web developer shipping real products with Laravel, Livewire, Vue, and Blade, while actively exploring Go for backend engineering.";
  const email = profile?.email || "andreafirdausr@gmail.com";
  const githubUrl = profile?.github_url || "https://github.com/reyhananf";
  const linkedinUrl = profile?.linkedin_url || "https://linkedin.com/in/reyhananf";
  const stack = profile?.working_with?.length ? profile.working_with : DEFAULT_STACK;

  return (
    <div id="home" className="atmospheric-hero-canvas overflow-x-clip">
      <div className="hero-hairline-grid pointer-events-none absolute inset-0" aria-hidden="true" />

      <div className="page-shell relative pb-14 pt-28 sm:pb-20 sm:pt-36 lg:pb-24 lg:pt-40">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1.28fr)_minmax(0,0.82fr)] lg:items-end lg:gap-16">
          <div className="min-w-0">
            <h1 className="min-w-0 text-[clamp(2.5rem,7.6vw,5.25rem)] font-semibold leading-[1.03] tracking-[-0.048em] text-foreground [overflow-wrap:anywhere]">
              {firstNames}
              {lastName && (
                <span className="block text-display-muted">{lastName}.</span>
              )}
            </h1>
            <p className="mt-5 font-mono text-xs font-medium tracking-[0.04em] text-muted-foreground">
              {roleLine}
            </p>
            <p className="mt-3 max-w-[34ch] text-xl font-medium leading-[1.3] tracking-[-0.025em] text-foreground sm:text-2xl">
              {headline}{" "}
              {headlineMuted && <span className="text-display-muted">{headlineMuted}</span>}
            </p>
          </div>

          <div className="min-w-0 lg:pb-1">
            <p className="max-w-[44ch] text-[15px] leading-7 text-muted-foreground">
              {bio}
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a href="#projects" className="action-pill-primary">
                Explore work
                <ArrowDown size={15} aria-hidden="true" />
              </a>
              <a href={`mailto:${email}`} className="action-pill-secondary">
                Get in touch
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col justify-between gap-5 border-t border-border/80 pt-6 sm:mt-16 sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-2">
            <span className="mr-1.5 font-mono text-[11px] uppercase tracking-[0.08em] text-muted-foreground">
              Working with
            </span>
            {stack.map((item) => (
              <span
                key={item}
                className="rounded-full border border-border/80 bg-card/85 px-3 py-1 text-xs font-medium text-foreground"
              >
                {item}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs font-medium">
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-9 items-center gap-1.5 whitespace-nowrap rounded-full px-2 text-muted-foreground transition-colors hover:text-foreground"
            >
              <Github size={15} aria-hidden="true" />
              <span>GitHub</span>
              <ArrowUpRight size={12} aria-hidden="true" />
              <span className="sr-only"> (opens in new tab)</span>
            </a>
            <a
              href={linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-9 items-center gap-1.5 whitespace-nowrap rounded-full px-2 text-muted-foreground transition-colors hover:text-foreground"
            >
              <Linkedin size={15} aria-hidden="true" />
              <span>LinkedIn</span>
              <ArrowUpRight size={12} aria-hidden="true" />
              <span className="sr-only"> (opens in new tab)</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

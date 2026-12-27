import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Download } from "lucide-react";
import { getSkillBySlug, getSkillMarkdown, getSkillPlatforms, getSkills } from "@/lib/content";
import { CopyButton } from "@/app/components/pack/copy-button";

export function generateStaticParams() {
  const skills = getSkills();
  if (skills.length === 0) {
    return [{ slug: "placeholder" }];
  }
  return skills.map((skill) => ({ slug: skill.slug }));
}

export default function SkillDetailPage({ params }: { params: { slug: string } }) {
  const skill = getSkillBySlug(params.slug);
  if (!skill) {
    notFound();
  }

  const platforms = getSkillPlatforms();
  const markdown = getSkillMarkdown(skill.slug);

  return (
    <main className="atmospheric-hero-canvas min-h-[75vh]">
      <div className="page-shell pb-20 pt-28 sm:pt-36">
        <Link
          href="/skills"
          className="action-pill-secondary mb-10 inline-flex min-h-10 px-4 text-xs"
        >
          <ArrowLeft size={14} aria-hidden="true" />
          <span>All skills</span>
        </Link>

        <div className="max-w-4xl">
          <p className="mb-3 font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-muted-foreground">
            v{skill.version} / {skill.category}
          </p>
          <h1 className="text-[clamp(2rem,5vw,3.25rem)] font-semibold leading-[1.06] tracking-[-0.045em] text-foreground [overflow-wrap:anywhere]">
            {skill.name}
          </h1>
          <p className="mt-4 max-w-[60ch] text-[15px] leading-7 text-muted-foreground">
            {skill.summary}
          </p>

          <div className="mt-5 flex flex-wrap gap-2">
            {skill.platforms.map((slug) => {
              const name = platforms.find((p) => p.slug === slug)?.name ?? slug;
              return (
                <span
                  key={slug}
                  className="rounded-full border border-border/80 bg-card px-3 py-1 text-xs font-medium text-foreground"
                >
                  {name}
                </span>
              );
            })}
          </div>

          <div className="surface-card mt-8 p-6 sm:p-8">
            <h2 className="text-sm font-semibold text-foreground">Install command</h2>
            <pre className="mt-3 overflow-x-auto rounded-2xl bg-foreground px-4 py-3.5 font-mono text-[13px] leading-relaxed text-background">
              <code>{skill.install_cmd}</code>
            </pre>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <CopyButton value={skill.install_cmd} label="Copy command" copiedLabel="Copied" variant="primary" />
              <a href={skill.download_url} className="action-pill-secondary min-h-10 px-4 text-xs">
                <Download size={14} aria-hidden="true" />
                <span>Download package</span>
              </a>
              {skill.repo_url && (
                <a
                  href={skill.repo_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="action-pill-secondary min-h-10 px-4 text-xs"
                >
                  <span>Source repo</span>
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              )}
            </div>

            {skill.checksum_sha256 && (
              <p className="mt-5 break-all font-mono text-[11px] text-muted-foreground">
                SHA-256: {skill.checksum_sha256}
              </p>
            )}
          </div>

          {markdown && (
            <section className="surface-card mt-6 p-6 sm:p-8" aria-label="SKILL.md content">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                <h2 className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-muted-foreground">
                  SKILL.md
                </h2>
                <CopyButton value={markdown} label="Copy SKILL.md" copiedLabel="Copied" />
              </div>
              <pre className="overflow-x-auto rounded-2xl border border-border/80 bg-background p-5 font-mono text-[13px] leading-6 text-foreground">
                <code>{markdown}</code>
              </pre>
            </section>
          )}
        </div>
      </div>
    </main>
  );
}

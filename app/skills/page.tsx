import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { getSkillPlatforms, getSkills } from "@/lib/content";
import { SkillsCatalog } from "../components/pack/skills-catalog";

export default function SkillsPage() {
  const skills = getSkills();
  const platforms = getSkillPlatforms();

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

        <div className="mb-10 max-w-2xl">
          <p className="mb-3 font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-muted-foreground">
            Registry / Skills
          </p>
          <h1 className="text-[clamp(2.25rem,5vw,3.5rem)] font-semibold leading-[1.06] tracking-[-0.045em] text-foreground [overflow-wrap:anywhere]">
            Skills.{" "}
            <span className="text-display-muted">Installable workflows.</span>
          </h1>
          <p className="mt-4 text-[15px] leading-7 text-muted-foreground">
            Reusable agent skills, prompts, and instruction packs organized by target platform.
          </p>
        </div>

        <SkillsCatalog skills={skills} platforms={platforms} />
      </div>
    </main>
  );
}

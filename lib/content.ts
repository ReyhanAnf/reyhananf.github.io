import portfolioSnapshot from "@/data/portfolio.json";
import skillsSnapshot from "@/data/skills.json";
import fs from "node:fs";
import path from "node:path";
import type {
  ArticleItem,
  DesignRefItem,
  PortfolioProject,
  SiteProfile,
  SkillItem,
  SkillPlatform,
} from "./cms-shared";

export * from "./cms-shared";

export function getSiteProfile(): SiteProfile | null {
  const raw = (portfolioSnapshot as { profile?: SiteProfile | null }).profile;
  return raw && raw.full_name ? raw : null;
}

export function getPortfolioProjects(): PortfolioProject[] {
  return (portfolioSnapshot.projects || []) as PortfolioProject[];
}

export function getPlaygroundItems(): PortfolioProject[] {
  return (portfolioSnapshot.playground || []) as PortfolioProject[];
}

export function getArticles(): ArticleItem[] {
  return (portfolioSnapshot.articles || []) as ArticleItem[];
}

export function getArticleBySlug(slug: string): ArticleItem | undefined {
  return getArticles().find((article) => article.slug === slug);
}

export function getDesignRefs(): DesignRefItem[] {
  return (portfolioSnapshot.design_refs || []) as DesignRefItem[];
}

export function getSkillPlatforms(): SkillPlatform[] {
  return (skillsSnapshot.platforms || []) as SkillPlatform[];
}

export function getSkills(): SkillItem[] {
  return (skillsSnapshot.skills || []) as SkillItem[];
}

export function getSkillBySlug(slug: string): SkillItem | undefined {
  return getSkills().find((skill) => skill.slug === slug);
}

export function getSkillMarkdown(slug: string): string | null {
  const safeSlug = slug.replace(/[^a-zA-Z0-9-_]/g, "");
  if (!safeSlug) return null;
  const localPath = path.join(process.cwd(), "public", "synced", "skills", safeSlug, "SKILL.md");
  try {
    if (fs.existsSync(localPath)) {
      return fs.readFileSync(localPath, "utf-8");
    }
  } catch {
    return null;
  }
  return null;
}

export function getSnapshotUpdatedAt(): string {
  return portfolioSnapshot.generated_at || "";
}

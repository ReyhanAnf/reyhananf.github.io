import portfolioSnapshot from "@/data/portfolio.json";
import skillsSnapshot from "@/data/skills.json";
import fs from "node:fs";
import path from "node:path";

export type ProjectGalleryItem = {
  filename: string;
  original_name?: string;
  caption?: string;
  url: string | null;
};

export type PortfolioProject = {
  slug: string;
  title: string;
  description: string;
  image: string | null;
  gallery?: ProjectGalleryItem[];
  link: string;
  source: string;
  category: string;
  tech: string[];
  featured: boolean;
};

export type ArticleItem = {
  slug: string;
  title: string;
  excerpt: string;
  cover_image: string | null;
  content_html: string;
  tags: string[];
  published_at: string;
};

export type DesignRefAttachment = {
  filename: string;
  original_name?: string;
  kind?: string;
  caption?: string;
  url: string | null;
};

export type DesignRefItem = {
  id: string;
  title: string;
  source_url: string;
  screenshot: string | null;
  attachments?: DesignRefAttachment[];
  tags: string[];
  notes: string;
};

export type ProfileExperience = {
  company: string;
  role: string;
  period: string;
  summary: string;
};

export type SiteProfile = {
  full_name: string;
  role_title: string;
  headline: string;
  headline_muted: string;
  bio: string;
  location: string;
  availability: string;
  email: string;
  github_url: string;
  linkedin_url: string;
  resume_url: string;
  working_with: string[];
  experiences: ProfileExperience[];
};

export type SkillPlatform = {
  slug: string;
  name: string;
  install_hint: string;
};

export type SkillItem = {
  slug: string;
  name: string;
  version: string;
  category: string;
  summary: string;
  platforms: string[];
  repo_url: string | null;
  install_cmd: string;
  skill_md_url: string;
  download_url: string;
  fallback_url: string;
  checksum_sha256: string;
  download_count: number;
  updated_at?: string;
};

export type ArticleHeading = {
  id: string;
  text: string;
  level: 2 | 3;
};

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

export function estimateReadingMinutes(html: string): number {
  const plain = String(html || "")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  if (!plain) return 1;
  const words = plain.split(" ").length;
  return Math.max(1, Math.round(words / 210));
}

function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 64);
}

export function prepareArticleHtml(html: string): {
  html: string;
  headings: ArticleHeading[];
} {
  const headings: ArticleHeading[] = [];
  const usedIds = new Map<string, number>();

  const processed = String(html || "").replace(
    /<(h[23])([^>]*)>([\s\S]*?)<\/\1>/gi,
    (_match, tag: string, attrs: string, inner: string) => {
      const plain = inner.replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();
      const baseId = slugifyHeading(plain) || "section";
      const count = usedIds.get(baseId) || 0;
      usedIds.set(baseId, count + 1);
      const id = count === 0 ? baseId : `${baseId}-${count + 1}`;
      const level: 2 | 3 = tag.toLowerCase() === "h3" ? 3 : 2;
      if (plain) headings.push({ id, text: plain, level });

      if (/\bid=/i.test(attrs)) {
        return `<${tag}${attrs}>${inner}</${tag}>`;
      }
      return `<${tag}${attrs} id="${id}">${inner}</${tag}>`;
    }
  );

  return { html: processed, headings };
}

import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";

const DEFAULT_CMS_URL = "https://cms.reyhananf.web.id";
const CMS_API_URL = (process.env.CMS_API_URL || DEFAULT_CMS_URL).trim().replace(/\/+$/, "");
const ROOT_DIR = process.cwd();
const DATA_DIR = path.join(ROOT_DIR, "data");
const SYNCED_IMAGES_DIR = path.join(ROOT_DIR, "public", "synced", "images");
const SYNCED_SKILLS_DIR = path.join(ROOT_DIR, "public", "synced", "skills");

async function fetchWithTimeout(url, timeoutMs = 15000) {
  return fetch(url, {
    headers: { Accept: "application/json, text/markdown, */*" },
    signal: AbortSignal.timeout(timeoutMs),
  });
}

async function mirrorImage(imageUrl) {
  if (!imageUrl || typeof imageUrl !== "string") return null;
  if (imageUrl.startsWith("/project/") || imageUrl.startsWith("/synced/")) return imageUrl;
  if (!imageUrl.startsWith("http://") && !imageUrl.startsWith("https://")) return imageUrl;

  try {
    const res = await fetchWithTimeout(imageUrl, 12000);
    if (!res.ok) return imageUrl;
    const contentType = res.headers.get("content-type") || "";
    const ext = contentType.includes("webp")
      ? ".webp"
      : contentType.includes("png")
      ? ".png"
      : ".jpg";
    const hash = crypto.createHash("sha256").update(imageUrl).digest("hex").slice(0, 16);
    const filename = `${hash}${ext}`;
    fs.mkdirSync(SYNCED_IMAGES_DIR, { recursive: true });
    const targetPath = path.join(SYNCED_IMAGES_DIR, filename);
    const arrayBuffer = await res.arrayBuffer();
    fs.writeFileSync(targetPath, Buffer.from(arrayBuffer));
    return `/synced/images/${filename}`;
  } catch (err) {
    console.warn(`[sync-cms] Could not mirror image ${imageUrl}:`, err instanceof Error ? err.message : err);
    return imageUrl;
  }
}

async function syncPortfolio() {
  const endpoint = `${CMS_API_URL}/api/v1/portfolio`;
  const res = await fetchWithTimeout(endpoint);
  if (!res.ok) {
    throw new Error(`Portfolio endpoint returned HTTP ${res.status}`);
  }
  const payload = await res.json();
  if (
    !payload ||
    !Array.isArray(payload.projects) ||
    !Array.isArray(payload.playground) ||
    !Array.isArray(payload.articles) ||
    !Array.isArray(payload.design_refs)
  ) {
    throw new Error("Portfolio payload missing required array fields");
  }

  for (const list of [payload.projects, payload.playground]) {
    for (const item of list) {
      if (item.image) item.image = await mirrorImage(item.image);
      if (Array.isArray(item.gallery)) {
        for (const g of item.gallery) {
          if (g?.url) g.url = await mirrorImage(g.url);
        }
      }
    }
  }
  for (const article of payload.articles) {
    if (article.cover_image) article.cover_image = await mirrorImage(article.cover_image);
  }
  for (const ref of payload.design_refs) {
    if (ref.screenshot) ref.screenshot = await mirrorImage(ref.screenshot);
    if (Array.isArray(ref.attachments)) {
      for (const att of ref.attachments) {
        if (att?.kind === "image" && att?.url) {
          att.url = await mirrorImage(att.url);
        }
      }
    }
  }

  fs.mkdirSync(DATA_DIR, { recursive: true });
  fs.writeFileSync(
    path.join(DATA_DIR, "portfolio.json"),
    `${JSON.stringify(payload, null, 2)}\n`,
    "utf-8"
  );
  console.log(
    `[sync-cms] Synced portfolio: ${payload.projects.length} work, ${payload.playground.length} playground, ${payload.articles.length} articles, ${payload.design_refs.length} refs.`
  );
}

async function syncSkills() {
  const endpoint = `${CMS_API_URL}/api/v1/skills/registry.json`;
  const res = await fetchWithTimeout(endpoint);
  if (!res.ok) {
    throw new Error(`Skills registry returned HTTP ${res.status}`);
  }
  const payload = await res.json();
  if (!payload || !Array.isArray(payload.skills)) {
    throw new Error("Skills payload missing required skills array");
  }

  for (const skill of payload.skills) {
    const safeSlug = String(skill.slug || "").replace(/[^a-zA-Z0-9-_]/g, "");
    if (!safeSlug || !skill.skill_md_url) continue;
    try {
      const mdRes = await fetchWithTimeout(skill.skill_md_url, 12000);
      if (mdRes.ok) {
        const mdText = await mdRes.text();
        const dir = path.join(SYNCED_SKILLS_DIR, safeSlug);
        fs.mkdirSync(dir, { recursive: true });
        fs.writeFileSync(path.join(dir, "SKILL.md"), mdText, "utf-8");
      }
    } catch (err) {
      console.warn(`[sync-cms] Could not mirror SKILL.md for ${safeSlug}:`, err instanceof Error ? err.message : err);
    }
  }

  fs.mkdirSync(DATA_DIR, { recursive: true });
  fs.writeFileSync(
    path.join(DATA_DIR, "skills.json"),
    `${JSON.stringify(payload, null, 2)}\n`,
    "utf-8"
  );
  console.log(`[sync-cms] Synced skills: ${payload.skills.length} skill(s).`);
}

async function main() {
  if (!CMS_API_URL) {
    console.log("[sync-cms] CMS_API_URL not set. Keeping existing local snapshots.");
    return;
  }

  try {
    await syncPortfolio();
  } catch (err) {
    console.warn(
      "[sync-cms] Portfolio sync skipped (keeping last valid snapshot):",
      err instanceof Error ? err.message : err
    );
  }

  try {
    await syncSkills();
  } catch (err) {
    console.warn(
      "[sync-cms] Skills sync skipped (keeping last valid snapshot):",
      err instanceof Error ? err.message : err
    );
  }
}

main();

import fs from "fs";
import path from "path";
import matter from "gray-matter";
import readingTime from "reading-time";
import type { Project, ProjectMeta, ProjectFrontmatter } from "./types";

const CONTENT_DIR = path.join(process.cwd(), "content", "projects");
const CONTENT_DIR_KO = path.join(process.cwd(), "content", "projects", "ko");

function getContentDir(locale: "en" | "ko" = "en"): string {
  return locale === "ko" ? CONTENT_DIR_KO : CONTENT_DIR;
}

function getProjectSlugs(): string[] {
  if (!fs.existsSync(CONTENT_DIR)) return [];
  return fs
    .readdirSync(CONTENT_DIR)
    .filter((file) => file.endsWith(".mdx"))
    .map((file) => file.replace(".mdx", ""));
}

function parseProjectFile(slug: string, locale: "en" | "ko" = "en"): Project {
  const filePath = path.join(getContentDir(locale), `${slug}.mdx`);
  const raw = fs.readFileSync(filePath, "utf-8");
  const { data, content } = matter(raw);
  const stats = readingTime(content);

  return {
    ...(data as ProjectFrontmatter),
    slug,
    readingTime: stats.text,
    content,
  };
}

export function getAllProjectMeta(): ProjectMeta[] {
  const slugs = getProjectSlugs();
  return slugs.map((slug) => {
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { content, ...meta } = parseProjectFile(slug);
    return meta;
  });
}

export function getFeaturedProjects(): ProjectMeta[] {
  return getAllProjectMeta().filter((p) => p.featured);
}

// Overload: default locale returns Project (throws if not found)
export function getProjectBySlug(slug: string, locale?: "en"): Project;
// Overload: ko locale returns Project | null (null if Korean file absent)
export function getProjectBySlug(slug: string, locale: "ko"): Project | null;
export function getProjectBySlug(
  slug: string,
  locale: "en" | "ko" = "en"
): Project | null {
  const filePath = path.join(getContentDir(locale), `${slug}.mdx`);
  if (!fs.existsSync(filePath)) {
    if (locale === "ko") return null;
    throw new Error(`Project not found: ${slug}`);
  }
  return parseProjectFile(slug, locale);
}

export function getAllProjectSlugs(): string[] {
  return getProjectSlugs();
}

export function getProjectsByCategory(category: string): ProjectMeta[] {
  return getAllProjectMeta().filter((p) => p.category === category);
}

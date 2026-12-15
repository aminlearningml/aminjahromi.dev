import { readdirSync } from "node:fs";
import { join } from "node:path";
import type { MDXContent } from "mdx/types";

export type ProjectMeta = {
  title: string;
  summary: string;
  status: "live" | "built" | "in progress";
  stack: string;
  role: string;
  /** Position on the homepage, lowest first. */
  order: number;
  /** Use "TODO" for a link that is still missing; leave the key out if there is none. */
  links: { app?: string; code?: string };
};

export type Project = { slug: string; meta: ProjectMeta; Content: MDXContent };

export const projectSlugs = readdirSync(join(process.cwd(), "src/content/projects"))
  .filter((file) => file.endsWith(".mdx"))
  .map((file) => file.replace(/\.mdx$/, ""));

export async function getProject(slug: string): Promise<Project> {
  const { default: Content, meta } = await import(`@/content/projects/${slug}.mdx`);
  return { slug, meta, Content };
}

export async function getProjects(): Promise<Project[]> {
  const projects = await Promise.all(projectSlugs.map(getProject));
  return projects.sort((a, b) => a.meta.order - b.meta.order);
}

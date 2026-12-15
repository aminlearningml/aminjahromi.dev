import type { MetadataRoute } from "next";
import { projectSlugs } from "@/lib/projects";
import { site } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: site.url }, ...projectSlugs.map((slug) => ({ url: `${site.url}/projects/${slug}` }))];
}

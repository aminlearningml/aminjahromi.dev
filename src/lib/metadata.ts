import type { Metadata } from "next";
import { site } from "./site";

export function pageMetadata(page: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  const { title, description, path } = page;
  const images = [{ url: "/og.png", width: 1200, height: 630, alt: site.title }];
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, siteName: site.name, type: "website", images },
    twitter: { card: "summary_large_image", title, description, images },
  };
}

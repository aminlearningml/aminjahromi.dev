import type { Metadata } from "next";
import Link from "next/link";
import { getProject, projectSlugs } from "@/lib/projects";
import { Placeholder } from "@/components/fill";
import { pageMetadata } from "@/lib/metadata";
import { site } from "@/lib/site";
import { sentence } from "@/lib/text";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projectSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const { meta } = await getProject(slug);
  return pageMetadata({
    title: `${meta.title} | ${site.name}`,
    description: meta.summary,
    path: `/projects/${slug}`,
  });
}

const link = "inline-block py-2 font-bold underline decoration-2 underline-offset-4 hover:decoration-4";

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const { meta, Content } = await getProject(slug);
  const links = [
    { label: "Open the app", href: meta.links.app },
    { label: "See the code", href: meta.links.code },
  ].filter(({ href }) => href);

  return (
    <>
      <header className="bg-signal">
        <div className="mx-auto max-w-6xl px-5 pt-4 pb-10 md:px-10 md:pt-8 md:pb-16">
          <Link href="/#projects" className={link}>
            <span aria-hidden>←</span> {site.name}
          </Link>
          <h1 className="display mt-8 text-[clamp(2.5rem,8vw,5.5rem)] leading-[0.95] md:mt-14">
            {meta.title}
          </h1>
          <p className="mt-6 max-w-[40ch] text-2xl leading-snug font-medium">{meta.summary}</p>
          <p className="mt-4">
            {sentence(meta.status)}. Uses {meta.stack}.
          </p>
          {links.length < 2 && (
            <Placeholder>
              the app and code links, at the top of src/content/projects/{slug}.mdx
            </Placeholder>
          )}
          {links.length > 0 && (
            <ul className="mt-2 flex flex-wrap gap-x-6">
              {links.map(({ label, href }) => (
                <li key={label}>
                  <a href={href} className={link}>
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-5 py-12 md:px-10 md:py-20">
        <Content />
        <p className="mt-16">
          <Link href="/#projects" className={link}>
            All projects
          </Link>
        </p>
      </main>
    </>
  );
}

import type { Metadata } from "next";
import { Footer } from "@/components/footer";
import { SpecFields } from "@/components/spec-fields";
import { TextLink } from "@/components/text-link";
import { getProject, projectSlugs } from "@/lib/projects";
import { pageMetadata } from "@/lib/metadata";
import { site } from "@/lib/site";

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

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = await getProject(slug);
  const { meta, Content } = project;
  return (
    <div className="mx-auto max-w-4xl px-5 md:px-10">
      <nav aria-label="Back" className="pt-5 font-mono text-sm">
        <TextLink href="/#projects">
          <span aria-hidden>←</span> {site.name}, projects
        </TextLink>
      </nav>
      <main>
        <header className="py-10 md:py-14">
          <h1 className="text-4xl font-medium tracking-tight md:text-6xl">{meta.title}</h1>
          <p className="mt-5 mb-8 max-w-[50ch] text-xl leading-relaxed">{meta.summary}</p>
          <SpecFields project={project} />
        </header>
        <article className="write-up">
          <Content />
        </article>
      </main>
      <Footer />
    </div>
  );
}

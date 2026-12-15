import Link from "next/link";
import { Game } from "@/components/game";
import { SectionNav } from "@/components/section-nav";
import { ContactHeader } from "@/components/contact-header";
import { getProjects } from "@/lib/projects";
import { sentence } from "@/lib/text";
import { site } from "@/lib/site";
import { work } from "@/lib/work";

const sections = [
  { id: "what-i-do", label: "What I do" },
  { id: "how-i-work", label: "How I work" },
  { id: "projects", label: "Projects" },
];

const links = [
  { label: "GitHub", href: site.github },
  { label: "LinkedIn", href: site.linkedin },
  ...(site.email ? [{ label: "Email", href: `mailto:${site.email}` }] : []),
];

function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section
      id={id}
      className="grid scroll-mt-20 md:scroll-mt-24 gap-x-12 gap-y-6 md:grid-cols-[16rem_minmax(0,1fr)]"
    >
      <h2 className="display text-3xl">{title}</h2>
      <div className="max-w-[60ch] space-y-8">{children}</div>
    </section>
  );
}

export default async function Home() {
  const projects = await getProjects();
  return (
    <>
      <header className="flex min-h-[78svh] flex-col justify-between bg-signal">
        <div className="mx-auto w-full max-w-6xl px-5 pt-[clamp(1.25rem,5svh,2.5rem)] md:px-10 md:pt-[7svh]">
          <h1 className="display text-[clamp(2.75rem,min(10vw,18svh),8rem)] leading-[0.95]">
            {site.name}
          </h1>
          <p className="mt-6 max-w-[32ch] text-2xl leading-snug font-medium md:text-3xl">
            I build the system, think about the product, and use AI where it actually helps.
          </p>
          <p className="mt-4">
            Senior software engineer based in the Netherlands, 6+ years.
          </p>
          <ContactHeader links={links} />
        </div>
        <Game />
      </header>
      <SectionNav sections={sections} />
      <main className="mx-auto max-w-6xl space-y-20 px-5 pt-12 pb-16 md:space-y-28 md:px-10 md:pt-16 md:pb-24">
        <Section id="what-i-do" title="What I do">
          {work.map(({ title, text }) => (
            <div key={title}>
              <h3 className="text-xl font-bold">{sentence(title)}</h3>
              <p className="mt-1">{text}</p>
            </div>
          ))}
        </Section>
        <Section id="how-i-work" title="How I work">
          <p>
            I treat AI as a fast implementer, not a decision-maker. I own the architecture, the
            interfaces and the acceptance criteria, write the tests that define done, and review
            every change for correctness, edge cases and maintainability before it ships.
          </p>
        </Section>
        <Section id="projects" title="Projects">
          {projects.map(({ slug, meta }) => (
            <div key={slug}>
              <h3 className="text-xl font-bold">
                <Link
                  href={`/projects/${slug}`}
                  className="underline decoration-2 underline-offset-4 hover:decoration-4"
                >
                  {meta.title}
                </Link>
              </h3>
              <p className="mt-1">{meta.summary}</p>
              <p className="mt-1 text-muted">{sentence(meta.status)}</p>
            </div>
          ))}
        </Section>
      </main>
    </>
  );
}

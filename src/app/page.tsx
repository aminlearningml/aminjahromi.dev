import { Archivo } from "next/font/google";
import { Game } from "@/components/game";
import { SectionNav } from "@/components/section-nav";
import { getProjects } from "@/lib/projects";
import { site } from "@/lib/site";
import { work } from "@/lib/work";

const archivo = Archivo({ subsets: ["latin"], axes: ["wdth"] });

const display = "font-extrabold tracking-tight [font-stretch:115%]";
const sentence = (text: string) => text[0].toUpperCase() + text.slice(1);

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
      <h2 className={`text-3xl ${display}`}>{title}</h2>
      <div className="max-w-[60ch] space-y-8">{children}</div>
    </section>
  );
}

export default async function Home() {
  const projects = await getProjects();
  return (
    <div className={`${archivo.className} bg-white text-lg leading-relaxed text-black`}>
      <header className="flex min-h-[78svh] flex-col justify-between bg-[#ffd400]">
        <div className="mx-auto w-full max-w-6xl px-5 pt-[clamp(1.25rem,5svh,2.5rem)] md:px-10 md:pt-[7svh]">
          <h1 className={`text-[clamp(2.75rem,min(10vw,18svh),8rem)] leading-[0.95] ${display}`}>
            {site.name}
          </h1>
          <p className="mt-6 max-w-[32ch] text-2xl leading-snug font-medium md:text-3xl">
            I design and build backend systems, mostly in payments and integrations.
          </p>
          <p className="mt-4">
            Senior software engineer in the Netherlands, 6+ years. Open to forward deployed and AI
            engineering roles.
          </p>
        </div>
        <Game />
      </header>
      <SectionNav sections={sections} links={links} />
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
            I use spec-driven development and TDD with AI tools. I define the outcome and the tests
            first, then review what&apos;s generated until it does what it should.
          </p>
        </Section>
        <Section id="projects" title="Projects">
          {projects.map(({ slug, meta }) => (
            <div key={slug}>
              <h3 className="text-xl font-bold">{meta.title}</h3>
              <p className="mt-1">{meta.summary}</p>
              <p className="mt-1 text-[#595959]">{sentence(meta.status)}</p>
            </div>
          ))}
        </Section>
      </main>
    </div>
  );
}

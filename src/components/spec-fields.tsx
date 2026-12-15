import type { Project } from "@/lib/projects";
import { TextLink } from "./text-link";

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="grid grid-cols-[5rem_1fr] items-baseline border-b border-line py-2 last:border-b-0">
      <dt className="text-muted">{label}</dt>
      <dd>{children}</dd>
    </div>
  );
}

/** The labelled block on project cards and at the top of each write-up. */
export function SpecFields({ project, writeUp }: { project: Project; writeUp?: boolean }) {
  const { slug, meta } = project;
  const external = Object.entries(meta.links);
  return (
    <dl className="border-y border-line font-mono text-sm">
      <Field label="STATUS">
        <span
          aria-hidden
          className={`mr-2 inline-block size-2 rounded-full border border-accent ${
            meta.status === "in progress" ? "" : "bg-accent"
          }`}
        />
        {meta.status}
      </Field>
      <Field label="STACK">{meta.stack}</Field>
      <Field label="ROLE">{meta.role}</Field>
      {(writeUp || external.length > 0) && (
        <Field label="LINKS">
          <span className="flex flex-wrap gap-x-5">
            {external.map(([label, href]) =>
              href === "TODO" ? (
                <span key={label} className="py-2 text-muted">{`${label} [TODO]`}</span>
              ) : (
                <TextLink key={label} href={href}>
                  {label} <span aria-hidden>→</span>
                  <span className="sr-only">: {meta.title}</span>
                </TextLink>
              ),
            )}
            {writeUp && (
              <TextLink href={`/projects/${slug}`}>
                write-up <span aria-hidden>→</span>
                <span className="sr-only">: {meta.title}</span>
              </TextLink>
            )}
          </span>
        </Field>
      )}
    </dl>
  );
}

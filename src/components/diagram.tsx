import { Fragment } from "react";

type Node = { name: string; note?: string };

/** Left-to-right flow (top-to-bottom on phones). Each step holds one or more parallel nodes. */
export function Diagram({ caption, steps }: { caption: string; steps: Node[][] }) {
  return (
    <figure className="mt-8 font-mono text-sm">
      <div className="flex flex-col items-stretch gap-3 md:flex-row md:items-center">
        {steps.map((nodes, i) => (
          <Fragment key={i}>
            {i > 0 && (
              <span aria-hidden className="text-center text-accent">
                <span className="md:hidden">↓</span>
                <span className="hidden md:inline">→</span>
              </span>
            )}
            <ul className="flex-1 space-y-3">
              {nodes.map((node) => (
                <li key={node.name} className="border border-line px-4 py-3">
                  {node.name}
                  {node.note && <span className="mt-1 block text-muted">{node.note}</span>}
                </li>
              ))}
            </ul>
          </Fragment>
        ))}
      </div>
      <figcaption className="mt-4 text-muted">{caption}</figcaption>
    </figure>
  );
}

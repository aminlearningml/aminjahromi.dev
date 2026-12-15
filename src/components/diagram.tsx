import { Fragment } from "react";

type Node = { name: string; note?: string };

/** Left-to-right flow (top-to-bottom on phones). Each step holds one or more parallel nodes. */
export function Diagram({ caption, steps }: { caption: string; steps: Node[][] }) {
  return (
    <figure className="mt-8">
      <div className="flex flex-col items-stretch gap-3 md:flex-row">
        {steps.map((nodes, i) => (
          <Fragment key={i}>
            {i > 0 && (
              <span aria-hidden className="self-center text-2xl leading-none font-bold">
                <span className="md:hidden">↓</span>
                <span className="hidden md:inline">→</span>
              </span>
            )}
            <ul className="flex flex-1 flex-col gap-3">
              {nodes.map((node) => (
                <li key={node.name} className="flex-1 bg-signal px-4 py-3 leading-snug">
                  <span className="font-bold">{node.name}</span>
                  {node.note && <span className="mt-1 block text-base">{node.note}</span>}
                </li>
              ))}
            </ul>
          </Fragment>
        ))}
      </div>
      <figcaption className="mt-4 text-base text-muted">{caption}</figcaption>
    </figure>
  );
}

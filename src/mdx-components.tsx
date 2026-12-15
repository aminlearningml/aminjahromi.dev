import type { MDXComponents } from "mdx/types";
import { Diagram } from "@/components/diagram";
import { Fill } from "@/components/fill";

const components: MDXComponents = {
  h2: ({ children }) => <h2 className="display mt-16 text-3xl first:mt-0">{children}</h2>,
  p: ({ children }) => <p className="mt-5 max-w-[60ch]">{children}</p>,
  ul: ({ children }) => (
    <ul className="mt-5 max-w-[60ch] list-[square] space-y-3 pl-5">{children}</ul>
  ),
  Diagram,
  Fill,
};

export function useMDXComponents(): MDXComponents {
  return components;
}

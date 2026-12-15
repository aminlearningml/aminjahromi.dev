import type { MDXComponents } from "mdx/types";
import { Diagram } from "@/components/diagram";

const components: MDXComponents = {
  h2: ({ children }) => (
    <h2 className="mt-14 border-t border-line pt-5 font-mono text-lg">{children}</h2>
  ),
  p: ({ children }) => <p className="mt-5 max-w-[65ch] text-lg leading-relaxed">{children}</p>,
  ul: ({ children }) => (
    <ul className="mt-5 max-w-[65ch] list-[square] space-y-3 pl-5 text-lg leading-relaxed marker:text-muted">
      {children}
    </ul>
  ),
  Diagram,
};

export function useMDXComponents(): MDXComponents {
  return components;
}

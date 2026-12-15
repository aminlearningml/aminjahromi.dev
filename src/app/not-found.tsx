import type { Metadata } from "next";
import { TextLink } from "@/components/text-link";

export const metadata: Metadata = { title: "Page not found | Amin Jahromi" };

export default function NotFound() {
  return (
    <main className="mx-auto max-w-4xl px-5 py-24 md:px-10">
      <p className="font-mono text-sm text-muted">404</p>
      <h1 className="mt-3 text-4xl font-medium">page not found</h1>
      <p className="mt-6 font-mono">
        <TextLink href="/">back to the homepage</TextLink>
      </p>
    </main>
  );
}

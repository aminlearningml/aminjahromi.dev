import type { Metadata } from "next";
import Link from "next/link";
import { Game } from "@/components/game";

export const metadata: Metadata = { title: "Page not found | Amin Jahromi" };

export default function NotFound() {
  return (
    <main className="flex min-h-svh flex-col justify-between bg-signal">
      <div className="mx-auto w-full max-w-6xl px-5 pt-10 md:px-10 md:pt-16">
        <h1 className="display text-[clamp(2.5rem,8vw,5.5rem)] leading-[0.95]">Page not found</h1>
        <p className="mt-6 text-2xl leading-snug font-medium">
          There is nothing at this address, but the game still works.
        </p>
        <Link
          href="/"
          className="mt-4 inline-block py-2 font-bold underline decoration-2 underline-offset-4 hover:decoration-4"
        >
          Go to the homepage
        </Link>
      </div>
      <Game />
    </main>
  );
}

import { site } from "@/lib/site";
import { GameOfLife } from "./game-of-life";

export function Footer() {
  return (
    <footer className="mt-20 flex flex-wrap items-center justify-between gap-6 border-t border-line py-8 font-mono text-sm text-muted">
      <p>AJ.DEV {site.version}</p>
      <GameOfLife />
    </footer>
  );
}

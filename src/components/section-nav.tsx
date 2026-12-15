"use client";

import { useEffect, useState } from "react";

function currentSection(ids: string[]) {
  const top = (id: string) => document.getElementById(id)?.getBoundingClientRect().top ?? Infinity;
  if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
    // The last sections may not reach the top, so trust the link that was clicked.
    const clicked = ids.find((id) => `#${id}` === window.location.hash);
    return clicked && top(clicked) >= 0 ? clicked : ids[ids.length - 1];
  }
  return ids.filter((id) => top(id) < window.innerHeight * 0.35).at(-1) ?? null;
}

/** Section links that stay at the top of the screen, plus links to other sites. */
export function SectionNav({
  sections,
  links,
}: {
  sections: { id: string; label: string }[];
  links: { label: string; href: string }[];
}) {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const update = () => setActive(currentSection(sections.map(({ id }) => id)));
    update();
    const events = ["scroll", "resize", "hashchange"] as const;
    events.forEach((event) => window.addEventListener(event, update, { passive: true }));
    return () => events.forEach((event) => window.removeEventListener(event, update));
  }, [sections]);

  const item = "inline-block py-2 underline decoration-2 underline-offset-4 hover:decoration-4";
  const external = links.map(({ label, href }) => (
    <li key={label}>
      <a href={href} className={item}>
        {label}
      </a>
    </li>
  ));

  return (
    <>
      <nav aria-label="Main" className="sticky top-0 z-10 bg-white font-bold md:text-xl">
        <div className="mx-auto flex max-w-6xl justify-between px-5 py-2 md:px-10 md:py-3">
          <ul className="flex gap-x-5 md:gap-x-8">
            {sections.map(({ id, label }) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  aria-current={active === id ? "location" : undefined}
                  className={`${item} aria-[current=location]:bg-[#ffd400] aria-[current=location]:shadow-[0_0_0_0.3rem_#ffd400]`}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
          <ul className="hidden gap-x-8 md:flex">{external}</ul>
        </div>
      </nav>
      {/* On phones these don't fit next to the section links. */}
      <ul className="flex gap-x-5 px-5 font-bold md:hidden">{external}</ul>
    </>
  );
}

/** Links to other sites and email, shown under the intro. */
export function ContactHeader({ links }: { links: { label: string; href: string }[] }) {
  return (
    <ul className="mt-4 flex flex-wrap gap-x-5 font-bold md:gap-x-8 md:text-xl">
      {links.map(({ label, href }) => (
        <li key={label}>
          <a
            href={href}
            className="inline-block py-2 underline decoration-2 underline-offset-4 hover:decoration-4"
          >
            {label}
          </a>
        </li>
      ))}
    </ul>
  );
}

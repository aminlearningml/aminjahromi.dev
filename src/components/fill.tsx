/** A reminder box that only shows while running the site locally. */
export function Placeholder({ children }: { children: React.ReactNode }) {
  if (process.env.NODE_ENV === "production") return null;
  return (
    <div className="mt-5 max-w-[60ch] border-2 border-dashed border-black px-4 py-3 text-base">
      <strong>To fill in:</strong> {children}
    </div>
  );
}

/**
 * A part of a write-up that is still to be written. While empty, visitors see nothing,
 * not even the title. Anything written between the tags is shown as normal text.
 */
export function Fill({
  title,
  ask,
  children,
}: {
  title?: string;
  ask: string;
  children?: React.ReactNode;
}) {
  if (!children) return <Placeholder>{title ? `${title}. ${ask}` : ask}</Placeholder>;
  return (
    <>
      {title && <h2 className="display mt-16 text-3xl">{title}</h2>}
      {children}
    </>
  );
}

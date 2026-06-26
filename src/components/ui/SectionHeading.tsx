import type { ReactNode } from "react";

/**
 * Cabeçalho de secção reutilizável.
 * O título usa a cor "caramel" tal como "Sobre mim" no wireframe.
 */
export default function SectionHeading({
  eyebrow,
  title,
  children,
}: {
  eyebrow?: string;
  title: ReactNode;
  children?: ReactNode;
}) {
  return (
    <header className="max-w-2xl">
      {eyebrow ? (
        <p className="mb-3 font-body text-eyebrow uppercase tracking-[0.18em] text-bronze">
          {eyebrow}
        </p>
      ) : null}
      <h1 className="font-display text-display-sm font-semibold text-caramel sm:text-display">
        {title}
      </h1>
      {children ? (
        <p className="mt-4 font-body text-lg leading-relaxed text-ink">{children}</p>
      ) : null}
    </header>
  );
}

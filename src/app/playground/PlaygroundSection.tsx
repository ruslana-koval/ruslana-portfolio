import type { ReactNode } from "react";

type PlaygroundSectionProps = {
  title: string;
  note?: string;
  children: ReactNode;
};

export const PlaygroundSection = ({
  title,
  note,
  children,
}: PlaygroundSectionProps) => (
  <section className="border-t border-line py-10">
    <h2 className="text-h3">{title}</h2>
    {note && (
      <p className="mt-1 max-w-prose text-body-lg text-ink-secondary">{note}</p>
    )}
    <div className="mt-6">{children}</div>
  </section>
);

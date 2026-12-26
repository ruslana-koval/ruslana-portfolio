import type { ReactNode } from "react";

type PageIntroProps = {
  eyebrow: string;
  title: ReactNode;
  text: string;
  /** Under the text, for example buttons. */
  children?: ReactNode;
};

/** Top of a text page: small label, large title and a lead. */
export const PageIntro = ({
  eyebrow,
  title,
  text,
  children,
}: PageIntroProps) => (
  <header className="flex flex-col items-start gap-4">
    <p className="text-body font-semibold">{eyebrow}</p>
    <h1 className="text-display-sm md:text-display-xl">{title}</h1>
    <p className="max-w-150 text-lead text-ink-secondary">{text}</p>
    {children}
  </header>
);

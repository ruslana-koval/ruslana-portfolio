import type { ReactNode } from "react";

type CvSectionProps = {
  title: string;
  children: ReactNode;
};

export const CvSection = ({ title, children }: CvSectionProps) => (
  <section className="flex flex-col gap-3">
    <h2 className="border-b border-line pb-1.5 text-label-caps text-accent-indigo uppercase">
      {title}
    </h2>
    {children}
  </section>
);

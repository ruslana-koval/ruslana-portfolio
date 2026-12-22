import type { ReactNode } from "react";
import { Reveal } from "@/components/ui/Reveal";

type AboutSectionProps = {
  title: string;
  children: ReactNode;
};

/** Heading on the left, content on the right. */
export const AboutSection = ({ title, children }: AboutSectionProps) => (
  <section>
    <Reveal className="grid gap-4 @3xl:grid-cols-[19.75rem_minmax(0,1fr)] @3xl:gap-6">
      <h2 className="text-h2">{title}</h2>
      {children}
    </Reveal>
  </section>
);

import { Reveal } from "@/components/ui/Reveal";
import type { TypeSpecimenContent } from "@/content/cases/types";

type TypeSpecimenProps = TypeSpecimenContent;

/** Name of the typeface in large letters with its weights and characters. */
export const TypeSpecimen = ({
  label,
  weights,
  name,
  glyphs,
}: TypeSpecimenProps) => (
  <Reveal className="flex flex-col items-center gap-10 py-8 @3xl:px-8 @3xl:pb-10.5">
    <div className="flex w-full flex-wrap justify-between gap-x-6 gap-y-1 text-body-lg leading-none text-ink-body">
      <h3 className="font-normal">{label}</h3>
      <p>{weights}</p>
    </div>
    <p className="text-impact font-bold @3xl:text-8xl">{name}</p>
    <div className="text-center text-body-lg leading-relaxed break-all text-on-cover">
      {glyphs.map((line) => (
        <p key={line}>{line}</p>
      ))}
    </div>
  </Reveal>
);

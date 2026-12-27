import { PhotoCloud } from "@/components/about/PhotoCloud";
import { Chip } from "@/components/ui/Chip";
import { Reveal } from "@/components/ui/Reveal";
import { BEYOND_WORK } from "@/content/about";

export const BeyondWorkSection = () => (
  <section aria-labelledby="beyond-work-title">
    <PhotoCloud>
      <Reveal className="relative z-10 flex flex-col items-start gap-4 @3xl:mx-auto @3xl:max-w-110 @3xl:items-center @3xl:text-center">
        <h2
          id="beyond-work-title"
          className="text-stat @3xl:max-w-min @3xl:text-cloud"
        >
          {BEYOND_WORK.title}
        </h2>
        <p className="max-w-[60ch] text-body-lg leading-row @3xl:max-w-105">{BEYOND_WORK.text}</p>
        <ul className="flex flex-wrap gap-2 @3xl:justify-center">
          {BEYOND_WORK.chips.map((chip) => (
            <li key={chip} className="flex">
              <Chip size="compact">{chip}</Chip>
            </li>
          ))}
        </ul>
      </Reveal>
    </PhotoCloud>
  </section>
);

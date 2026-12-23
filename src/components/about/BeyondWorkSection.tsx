import { PhotoCloud } from "@/components/about/PhotoCloud";
import { Chip } from "@/components/ui/Chip";
import { Reveal } from "@/components/ui/Reveal";
import { BEYOND_WORK } from "@/content/about";

export const BeyondWorkSection = () => (
  <section aria-labelledby="beyond-work-title">
    <PhotoCloud>
      <Reveal className="relative z-10 mx-auto flex max-w-110 flex-col items-center gap-4 text-center">
        <h2
          id="beyond-work-title"
          className="max-w-min text-display-2xl @3xl:text-cloud"
        >
          {BEYOND_WORK.title}
        </h2>
        <p className="max-w-105 text-body-lg leading-row">{BEYOND_WORK.text}</p>
        <ul className="flex flex-wrap justify-center gap-2">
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

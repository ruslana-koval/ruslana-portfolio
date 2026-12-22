import { AboutSection } from "@/components/about/AboutSection";
import { LANGUAGES } from "@/content/about";

export const LanguagesSection = () => (
  <AboutSection title={LANGUAGES.title}>
    <dl>
      {LANGUAGES.items.map(({ name, level }) => (
        <div
          key={name}
          className="flex gap-4 border-b border-line py-3.5 sm:gap-6"
        >
          <dt className="w-24 shrink-0 text-list leading-row font-medium sm:w-30">
            {name}
          </dt>
          <dd className="min-w-0 flex-1 text-body-lg leading-row text-ink-secondary">
            {level}
          </dd>
        </div>
      ))}
    </dl>
  </AboutSection>
);

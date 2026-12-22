import { AboutSection } from "@/components/about/AboutSection";
import { EDUCATION } from "@/content/about";

export const EducationSection = () => (
  <AboutSection title={EDUCATION.title}>
    <ul>
      {EDUCATION.items.map(({ year, name, description }) => (
        <li
          key={name}
          className="flex gap-4 border-b border-line py-4 sm:gap-6"
        >
          <p className="w-14 shrink-0 text-body-lg leading-row text-ink-secondary">
            {year}
          </p>
          <div className="flex min-w-0 flex-1 flex-col gap-1">
            <h3 className="text-list leading-row font-medium">{name}</h3>
            <p className="text-body-lg leading-row text-ink-secondary">
              {description}
            </p>
          </div>
        </li>
      ))}
    </ul>
  </AboutSection>
);

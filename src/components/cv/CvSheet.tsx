import { CvSection } from "@/components/cv/CvSection";
import { BoldText } from "@/components/ui/BoldText";
import { CV } from "@/content/cv";
import { classNames } from "@/lib/class-names";

const NEW_TAB = { target: "_blank", rel: "noopener noreferrer" };

type CvSheetProps = { className?: string };

/** The CV as a sheet of A4 paper. It grows when the text needs more room. */
export const CvSheet = ({ className }: CvSheetProps) => {
  const { experience, skills, education, languages } = CV;

  return (
    <article
      className={classNames(
        "flex flex-col gap-6 bg-surface text-body-lg text-ink sm:aspect-[210/297] sm:text-body",
        className,
      )}
    >
      <header className="flex flex-col gap-4 sm:flex-row sm:justify-between">
        <div>
          <h1 className="text-h2 font-bold">{CV.name}</h1>
          <p className="mt-1 text-heading-sm font-medium text-accent-indigo">
            {CV.role}
          </p>
        </div>
        <address className="flex flex-col items-start not-italic sm:items-end">
          <span>{CV.location}</span>
          {CV.links.map(({ label, href }) => (
            <a
              key={href}
              href={href}
              {...(href.startsWith("http") && NEW_TAB)}
              className="inline-flex items-center rounded-glyph text-accent-indigo underline-offset-4 hover:underline max-sm:min-h-11 sm:min-h-6"
            >
              {label}
            </a>
          ))}
        </address>
      </header>

      <div className="flex flex-col gap-2">
        <p>
          <BoldText>{CV.summary}</BoldText>
        </p>
        <p>
          <BoldText>{CV.industries}</BoldText>
        </p>
      </div>

      <CvSection title={experience.title}>
        {experience.items.map(({ title, period, points }) => (
          <div key={title} className="flex flex-col gap-1.5">
            <div className="flex items-baseline justify-between gap-4">
              <h3 className="font-semibold">{title}</h3>
              <p className="shrink-0 text-ink-secondary">{period}</p>
            </div>
            <ul className="flex list-disc flex-col gap-1 pl-4.5 marker:text-accent-indigo">
              {points.map((point) => (
                <li key={point}>
                  <BoldText>{point}</BoldText>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </CvSection>

      <CvSection title={skills.title}>
        <ul className="flex flex-col gap-1.5">
          {skills.items.map((item) => (
            <li key={item}>
              <BoldText>{item}</BoldText>
            </li>
          ))}
        </ul>
      </CvSection>

      <CvSection title={education.title}>
        <ul className="flex flex-col gap-1.5">
          {education.items.map(({ year, name, school }) => (
            <li key={year} className="flex justify-between gap-4">
              <p>
                <strong className="font-semibold">{name}</strong> — {school}
              </p>
              <p className="shrink-0 text-ink-secondary">{year}</p>
            </li>
          ))}
        </ul>
      </CvSection>

      <CvSection title={languages.title}>
        <p>
          <BoldText>{languages.text}</BoldText>
        </p>
      </CvSection>
    </article>
  );
};

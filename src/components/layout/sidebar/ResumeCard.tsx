import { CvLink } from "@/components/cv/CvLink";
import { Icon } from "@/components/ui/Icon";
import { RESUME } from "@/content/site";

/** Opens the CV. The small button on it downloads the file. */
export const ResumeCard = () => (
  <div className="group/resume glass-rim flex w-full items-center gap-2.75 rounded-card bg-glass-thick bg-sheen-thick py-3.25 pr-2.75 pl-3.25 shadow-rest transition-transform duration-press ease-out motion-safe:active:scale-98">
    <span className="flex size-9 shrink-0 items-center justify-center rounded-pill bg-ink bg-sheen-ink text-ink-inverse shadow-button">
      <Icon name="file-text" />
    </span>
    {/* The link covers the card, so a click anywhere opens the CV. */}
    <CvLink className="flex min-w-0 flex-1 flex-col gap-px outline-none after:absolute after:inset-0 after:rounded-card after:outline-focus-ring focus-visible:after:outline-3">
      <span className="text-body font-semibold">{RESUME.title}</span>
      <span className="text-body-sm text-ink-secondary">{RESUME.meta}</span>
    </CvLink>
    <a
      href={RESUME.href}
      download
      aria-label={RESUME.downloadLabel}
      className="glass-rim z-10 flex size-11 shrink-0 items-center justify-center rounded-tile bg-glass bg-sheen shadow-glass-control transition duration-hover ease-out hover:bg-glass-thick hover:shadow-hover active:bg-state-pressed active:shadow-glass-track lg:size-8.5"
    >
      <Icon name="download" />
    </a>
  </div>
);

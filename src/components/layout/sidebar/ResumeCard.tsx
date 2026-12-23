import { Icon } from "@/components/ui/Icon";
import { RESUME } from "@/content/site";

export const ResumeCard = () => (
  <a
    href={RESUME.href}
    download
    className="group/resume glass-rim flex w-full items-center gap-2.75 rounded-card bg-glass-thick bg-sheen-thick py-3.25 pr-2.75 pl-3.25 text-left shadow-rest transition-transform duration-press ease-out motion-safe:active:scale-98"
  >
    <span className="flex size-9 shrink-0 items-center justify-center rounded-pill bg-ink bg-sheen-ink text-ink-inverse shadow-button">
      <Icon name="file-text" />
    </span>
    <span className="flex min-w-0 flex-1 flex-col gap-px">
      <span className="text-body font-semibold">{RESUME.title}</span>
      <span className="text-body-sm text-ink-secondary">{RESUME.meta}</span>
    </span>
    <span className="glass-rim flex size-8.5 shrink-0 items-center justify-center rounded-tile bg-glass bg-sheen shadow-glass-control transition duration-hover ease-out group-hover/resume:shadow-hover">
      <Icon name="download" />
    </span>
  </a>
);

import { PROFILE, SOCIAL } from "@/content/site";
import { classNames } from "@/lib/class-names";

const COPYRIGHT_YEAR = 2026;

const LINK =
  "inline-flex items-center gap-1 rounded-glyph underline-offset-4 transition-colors duration-hover ease-out hover:text-ink hover:underline max-lg:min-h-11 lg:min-h-6";

/** Same footer on every page. It is rendered by `ContentCard`. */
export const Footer = () => (
  <footer className="flex flex-col gap-x-6 gap-y-1 border-t border-line pt-5 text-body text-ink-secondary md:flex-row md:flex-wrap md:items-center md:justify-between lg:pt-7">
    <p>
      © {COPYRIGHT_YEAR} {PROFILE.fullName} · {PROFILE.location}
    </p>
    <ul className="flex flex-wrap items-center gap-x-6">
      <li>
        <a href={`mailto:${PROFILE.email}`} className={LINK}>
          {PROFILE.email}
        </a>
      </li>
      <li>
        <a
          href={SOCIAL.linkedinUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={LINK}
        >
          LinkedIn <span aria-hidden="true">↗</span>
        </a>
      </li>
      <li>
        {/* Browsers scroll "#top" to the start of the page without a target. */}
        <a href="#top" className={classNames(LINK, "font-semibold")}>
          Back to top <span aria-hidden="true">↑</span>
        </a>
      </li>
    </ul>
  </footer>
);

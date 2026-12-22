import Link from "next/link";
import { PROFILE } from "@/content/site";

const LINK =
  "rounded-glyph underline-offset-4 hover:underline max-lg:inline-flex max-lg:min-h-11 max-lg:items-center";

export const Footer = () => (
  <footer className="flex flex-col gap-x-6 border-t border-line pt-4 text-body text-ink-secondary sm:flex-row sm:flex-wrap sm:items-center sm:justify-between lg:pt-7">
    <p>
      {PROFILE.name}, {PROFILE.city}.{" "}
      <a href={`mailto:${PROFILE.email}`} className={LINK}>
        {PROFILE.email}
      </a>
    </p>
    <Link href="/" className={`${LINK} font-semibold text-ink`}>
      Back to the start page
    </Link>
  </footer>
);

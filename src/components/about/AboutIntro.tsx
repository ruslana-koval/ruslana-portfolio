import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { ABOUT_INTRO } from "@/content/about";
import { PROFILE } from "@/content/site";

export const AboutIntro = () => (
  <section className="flex flex-col gap-8 @3xl:flex-row @3xl:items-center @3xl:gap-12">
    <div className="flex min-w-0 flex-1 flex-col items-start gap-4">
      <p className="text-body font-semibold">{ABOUT_INTRO.eyebrow}</p>
      <h1 className="text-display-sm md:text-display-xl">{ABOUT_INTRO.name}</h1>
      <p className="max-w-135 text-lead text-ink-secondary">
        {ABOUT_INTRO.bio}
      </p>
      <div className="pt-3">
        <Button href={`mailto:${PROFILE.email}`}>
          {ABOUT_INTRO.contactLabel}
        </Button>
      </div>
    </div>
    <div className="relative aspect-91/110 w-full max-w-91 shrink-0 overflow-hidden rounded-card">
      <Image
        src={ABOUT_INTRO.portrait}
        alt={ABOUT_INTRO.portraitAlt}
        fill
        preload
        sizes="364px"
        className="object-cover"
      />
    </div>
  </section>
);

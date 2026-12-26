import Image from "next/image";
import { CvLink } from "@/components/cv/CvLink";
import { Button, getButtonClasses } from "@/components/ui/Button";
import { HERO } from "@/content/home";
import { CONTACT_PATH, PROFILE } from "@/content/site";

export const HeroSection = () => (
  <section className="flex flex-col items-start gap-6">
    <div className="flex items-center gap-3">
      <Image
        src="/images/shell/avatar.png"
        alt=""
        width={40}
        height={40}
        className="shrink-0"
      />
      <div>
        <p className="text-body font-semibold">{PROFILE.name}</p>
        <p className="text-body-sm text-ink-secondary">{PROFILE.role}</p>
      </div>
    </div>
    <h1 className="max-w-160 text-display-sm text-pretty md:text-display">{HERO.title}</h1>
    <div className="flex flex-wrap gap-2.5">
      <Button href={CONTACT_PATH}>{HERO.contactLabel}</Button>
      <CvLink className={getButtonClasses("secondary")}>
        {HERO.resumeLabel}
      </CvLink>
    </div>
  </section>
);

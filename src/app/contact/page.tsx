import { ContactFacts } from "@/components/contact/ContactFacts";
import { CopyEmailButton } from "@/components/contact/CopyEmailButton";
import { ContentCard } from "@/components/layout/ContentCard";
import { PageIntro } from "@/components/layout/PageIntro";
import { Button } from "@/components/ui/Button";
import { CONTACT_PAGE } from "@/content/contact";
import { CONTACT_PATH } from "@/content/site";
import { getPageMetadata } from "@/lib/page-metadata";

const { eyebrow, title, intro, email, writeLabel } = CONTACT_PAGE;

export const metadata = getPageMetadata({
  title: "Contact — Ruslana, Product Designer",
  description: intro,
  path: CONTACT_PATH,
});

export default function ContactPage() {
  return (
    <ContentCard>
      <div className="flex flex-col gap-10">
        <PageIntro eyebrow={eyebrow} title={title} text={intro}>
          {/* Smaller on phones, so the address stays on one line. */}
          <p className="text-card-title sm:text-h3">{email}</p>
          <div className="flex flex-wrap gap-2.5">
            <Button href={`mailto:${email}`}>{writeLabel}</Button>
            <CopyEmailButton />
          </div>
        </PageIntro>
        <ContactFacts />
      </div>
    </ContentCard>
  );
}

import { Reveal } from "@/components/ui/Reveal";
import { CONTACT_PAGE } from "@/content/contact";

export const ContactFacts = () => (
  <dl className="grid gap-4 md:grid-cols-3">
    {CONTACT_PAGE.facts.map(({ label, value }) => (
      <Reveal
        key={label}
        className="flex flex-col gap-1 rounded-fact bg-surface-subtle px-5.25 py-5"
      >
        <dt className="text-body-sm text-ink-secondary">{label}</dt>
        <dd className="text-heading-sm">{value}</dd>
      </Reveal>
    ))}
  </dl>
);

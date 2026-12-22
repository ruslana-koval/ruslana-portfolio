import { ContentCard } from "@/components/layout/ContentCard";

type PagePlaceholderProps = {
  title: string;
};

/** Stands in for a page until it is built from Figma. */
export const PagePlaceholder = ({ title }: PagePlaceholderProps) => (
  <ContentCard>
    <h1 className="text-h2">{title}</h1>
    <p className="mt-2 text-body-lg text-ink-secondary">
      This page is coming soon.
    </p>
  </ContentCard>
);

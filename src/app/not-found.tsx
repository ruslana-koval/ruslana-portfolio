import { ContentCard } from "@/components/layout/ContentCard";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <ContentCard>
      <h1 className="text-h2">Page not found</h1>
      <p className="mt-2 mb-6 text-body-lg text-ink-secondary">
        The link may be old or mistyped.
      </p>
      <Button href="/">Go to the start page</Button>
    </ContentCard>
  );
}

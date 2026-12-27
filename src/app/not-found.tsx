import type { Metadata } from "next";
import { ContentCard } from "@/components/layout/ContentCard";
import { Button } from "@/components/ui/Button";
import { getPageTitle } from "@/lib/page-metadata";

export const metadata: Metadata = {
  title: getPageTitle("Page not found"),
  description: "This page does not exist. Go to the start page or see the work.",
};

export default function NotFound() {
  return (
    <ContentCard>
      <p className="text-body font-semibold">404</p>
      <h1 className="mt-4 text-display-sm md:text-display">Page not found</h1>
      <p className="mt-3 mb-6 text-body-lg text-ink-secondary">
        The link may be old or mistyped.
      </p>
      <div className="flex flex-wrap gap-2.5">
        <Button href="/">Go to Home</Button>
        <Button variant="secondary" href="/#work">
          See my work
        </Button>
      </div>
    </ContentCard>
  );
}

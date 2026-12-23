"use client";

import type { ComponentPropsWithoutRef, MouseEvent } from "react";
import Link from "next/link";
import { useOpenCv } from "@/components/cv/CvViewerProvider";
import { RESUME } from "@/content/site";

type CvLinkProps = Omit<
  ComponentPropsWithoutRef<typeof Link>,
  "href" | "onClick"
>;

/**
 * Opens the CV over the page. It is a real link to the CV page, so it can be
 * copied, opened in a new tab and used without JavaScript.
 */
export const CvLink = (props: CvLinkProps) => {
  const openCv = useOpenCv();

  const openOverPage = (event: MouseEvent<HTMLAnchorElement>) => {
    const isNewTab =
      event.metaKey || event.ctrlKey || event.shiftKey || event.altKey;
    if (!openCv || isNewTab) return;
    event.preventDefault();
    openCv();
  };

  return (
    <Link
      {...props}
      href={RESUME.pageHref}
      aria-haspopup={openCv ? "dialog" : undefined}
      onClick={openOverPage}
    />
  );
};

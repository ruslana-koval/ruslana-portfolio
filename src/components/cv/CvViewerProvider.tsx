"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { CvDialog } from "@/components/cv/CvDialog";
import { RESUME } from "@/content/site";

const OpenCvContext = createContext<(() => void) | null>(null);

/** `null` where the CV cannot open over the page, so links work as usual. */
export const useOpenCv = () => useContext(OpenCvContext);

type CvViewerProviderProps = {
  children: ReactNode;
};

/** Lets every `CvLink` inside open the CV over the current page. */
export const CvViewerProvider = ({ children }: CvViewerProviderProps) => {
  const pathname = usePathname();
  // The page it was opened on: going back in the browser also closes it.
  const [openedOn, setOpenedOn] = useState<string | null>(null);

  // The CV page already shows the document.
  const openCv =
    pathname === RESUME.pageHref ? null : () => setOpenedOn(pathname);

  return (
    <OpenCvContext value={openCv}>
      {children}
      {openedOn === pathname && <CvDialog onClose={() => setOpenedOn(null)} />}
    </OpenCvContext>
  );
};

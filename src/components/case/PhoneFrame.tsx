import Image from "next/image";
import type { ReactNode } from "react";
import { classNames } from "@/lib/class-names";

const FRAME = {
  src: "/images/courtspace/phone-frame.webp",
  width: 803,
  height: 1644,
};

type PhoneFrameProps = {
  /** App screens. Each one fills the display of the phone. */
  children: ReactNode;
  className?: string;
};

/** Empty phone. The display cuts its content to the rounded corners. */
export const PhoneFrame = ({ children, className }: PhoneFrameProps) => (
  <div className={classNames("relative aspect-[803/1644]", className)}>
    <Image {...FRAME} alt="" sizes="340px" className="size-full" />
    <div className="absolute top-[1.46%] left-[3.86%] h-[96.96%] w-[92.15%] overflow-hidden rounded-[15.5%/7.2%]">
      {children}
    </div>
  </div>
);

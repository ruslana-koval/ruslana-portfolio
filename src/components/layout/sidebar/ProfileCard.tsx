import Image from "next/image";
import { PROFILE } from "@/content/site";

export const ProfileCard = () => (
  <div className="glass-rim flex shrink-0 items-center gap-3 rounded-card bg-glass-thick bg-sheen-thick p-3.25 shadow-rest">
    <Image
      src="/images/shell/avatar.png"
      alt=""
      width={46}
      height={46}
      className="shrink-0"
    />
    <div className="flex min-w-0 flex-col items-start gap-0.5">
      <p className="text-body font-semibold">{PROFILE.name}</p>
      <p className="text-body-sm whitespace-nowrap text-ink-secondary">
        {PROFILE.role}
      </p>
      <p className="flex items-center gap-1.25 rounded-pill bg-success-surface px-2 py-0.75 text-badge text-success">
        <span aria-hidden="true" className="size-1.5 rounded-pill bg-current" />
        {PROFILE.status}
      </p>
    </div>
  </div>
);

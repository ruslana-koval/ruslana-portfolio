"use client";

import { useId } from "react";
import { Icon } from "@/components/ui/Icon";
import { Tooltip } from "@/components/ui/Tooltip";

/** Not active yet. The popover is in Figma, node 23:1449. */
export const SettingsButton = () => {
  const tooltipId = useId();

  return (
    <span className="group/tooltip relative block">
      <button
        type="button"
        aria-disabled="true"
        aria-describedby={tooltipId}
        className="flex h-11 w-full cursor-not-allowed items-center gap-2.5 rounded-control bg-glass-track px-3 text-body-lg text-ink-secondary"
      >
        <Icon name="settings" className="size-4.5" />
        Settings
      </button>
      <Tooltip id={tooltipId} text="Coming soon" />
    </span>
  );
};

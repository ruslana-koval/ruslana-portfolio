import Image from "next/image";
import { IconButton } from "@/components/ui/IconButton";

type WindowControlsProps = {
  toggleId?: string;
  toggleLabel: string;
  onToggle: () => void;
};

export const WindowControls = ({
  toggleId,
  toggleLabel,
  onToggle,
}: WindowControlsProps) => (
  <div className="flex shrink-0 items-center justify-between pt-1 pr-0.5 pb-0.5 pl-2">
    <Image
      src="/images/shell/window-controls.svg"
      alt=""
      width={52}
      height={12}
    />
    <IconButton
      id={toggleId}
      icon="sidebar"
      label={toggleLabel}
      onClick={onToggle}
    />
  </div>
);

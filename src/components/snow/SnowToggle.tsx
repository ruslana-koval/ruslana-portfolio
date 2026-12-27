import { getIconButtonClasses } from "@/components/ui/IconButton";
import { classNames } from "@/lib/class-names";

type SnowToggleProps = {
  isOn: boolean;
  onToggle: () => void;
};

export const SnowToggle = ({ isOn, onToggle }: SnowToggleProps) => (
  <div className="fixed right-4 bottom-[calc(--spacing(4)+env(safe-area-inset-bottom))] z-50 print:hidden">
    <button
      type="button"
      aria-label={isOn ? "Turn snow off" : "Turn snow on"}
      onClick={onToggle}
      // Thick glass keeps the icon clear on dark cases. The `after` part makes
      // the touch area 44px.
      className={getIconButtonClasses(
        "glass",
        "size-9! bg-glass-thick! after:absolute after:-inset-1 after:rounded-pill",
      )}
    >
      <span
        aria-hidden="true"
        className={classNames(
          "text-title-sm transition duration-hover ease-out",
          !isOn && "opacity-50 grayscale",
        )}
      >
        ❄️
      </span>
    </button>
  </div>
);

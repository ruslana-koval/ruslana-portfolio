import { HistoryButtons } from "@/components/layout/HistoryButtons";
import { LocalTime } from "@/components/layout/LocalTime";
import { SearchTrigger } from "@/components/search/SearchTrigger";
import { IconButton } from "@/components/ui/IconButton";
import { classNames } from "@/lib/class-names";

type TopBarProps = {
  isSidebarVisible: boolean;
  showSidebarId: string;
  onShowSidebar: () => void;
  onOpenMenu: () => void;
};

export const TopBar = ({
  isSidebarVisible,
  showSidebarId,
  onShowSidebar,
  onOpenMenu,
}: TopBarProps) => (
  <header className="flex items-center justify-between gap-2 lg:gap-4 lg:pt-1">
    <div className="flex items-center gap-2">
      <IconButton
        icon="sidebar"
        label="Open menu"
        aria-haspopup="dialog"
        variant="glass"
        onClick={onOpenMenu}
        className="lg:hidden"
      />
      <IconButton
        id={showSidebarId}
        icon="sidebar"
        label="Show sidebar"
        variant="glass"
        onClick={onShowSidebar}
        className={classNames("hidden", !isSidebarVisible && "lg:flex")}
      />
      <HistoryButtons className="hidden md:flex" />
    </div>
    <SearchTrigger />
    <LocalTime className="hidden shrink-0 pr-3.5 md:flex" />
  </header>
);

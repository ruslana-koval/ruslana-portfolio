import Image from "next/image";
import Link from "next/link";
import { IDLE_ROW } from "@/components/ui/active-lens";
import { SlidingLens } from "@/components/ui/SlidingLens";
import {
  getProjectHref,
  getProjectThumbnail,
  type Project,
} from "@/content/projects";
import { classNames } from "@/lib/class-names";

type ProjectRowProps = {
  project: Project;
  isActive?: boolean;
};

/** Place it in an `isolate` group, see `SlidingLens`. */
export const ProjectRow = ({ project, isActive = false }: ProjectRowProps) => (
  <span className="relative block">
    <SlidingLens
      id={getProjectHref(project)}
      isActive={isActive}
      cornerClassName="rounded-control"
    />
    <Link
      href={getProjectHref(project)}
      aria-current={isActive ? "page" : undefined}
      className={classNames(
        "flex h-11 items-center gap-2.5 rounded-control px-1.5 transition duration-select ease-out motion-safe:active:scale-98",
        !isActive && IDLE_ROW,
      )}
    >
      <Image
        src={getProjectThumbnail(project)}
        alt=""
        width={32}
        height={32}
        className="rounded-thumbnail"
      />
      <span className="flex min-w-0 flex-col">
        <span className="truncate text-body-sm font-semibold">
          {project.title}
        </span>
        <span className="truncate text-caption text-ink-secondary">
          {project.sidebarMeta}
        </span>
      </span>
    </Link>
  </span>
);

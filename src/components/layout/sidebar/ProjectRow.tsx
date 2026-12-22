import Image from "next/image";
import Link from "next/link";
import { ACTIVE_LENS, IDLE_ROW } from "@/components/ui/active-lens";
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

export const ProjectRow = ({ project, isActive = false }: ProjectRowProps) => (
  <Link
    href={getProjectHref(project)}
    aria-current={isActive ? "page" : undefined}
    className={classNames(
      "flex h-11 items-center gap-2.5 rounded-control px-1.5 transition duration-select ease-out motion-safe:active:scale-98",
      isActive ? ACTIVE_LENS : IDLE_ROW,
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
);

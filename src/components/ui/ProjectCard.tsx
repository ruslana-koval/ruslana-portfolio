import Image from "next/image";
import Link from "next/link";
import { CoverVideo } from "@/components/ui/CoverVideo";
import { Icon } from "@/components/ui/Icon";
import {
  COVER_SIZE,
  getProjectCover,
  getProjectHref,
  type Project,
} from "@/content/projects";

type ProjectCardProps = {
  project: Project;
  /** `sizes` hint for the cover, because the grid decides the card width. */
  imageSizes?: string;
};

/**
 * "See more" card at the end of a case. The mono line needs `jetbrainsMono`
 * from `@/fonts/cases` on a parent element.
 */
export const ProjectCard = ({
  project,
  imageSizes = "(min-width: 768px) 50vw, 100vw",
}: ProjectCardProps) => (
  <Link
    href={getProjectHref(project)}
    className="group relative block h-80 rounded-cover"
  >
    {/* The link itself stays put, so the card cannot slip from the pointer. */}
    <span className="absolute inset-0 rounded-cover transition-transform duration-lift ease-calm before:absolute before:inset-0 before:rounded-cover before:opacity-0 before:shadow-hover before:transition-opacity before:duration-lift group-hover:before:opacity-100 motion-safe:group-hover:-translate-y-1">
      <span className="absolute inset-0 overflow-clip rounded-cover bg-cover-backdrop">
        <span className="absolute inset-0 transition-transform duration-lift ease-calm motion-safe:group-hover:scale-103">
          {project.coverVideo ? (
            <CoverVideo
              video={project.coverVideo}
              image={{ src: getProjectCover(project), alt: "", ...COVER_SIZE }}
              sizes={imageSizes}
            />
          ) : (
            <Image
              src={getProjectCover(project)}
              alt=""
              fill
              sizes={imageSizes}
              className="object-cover"
            />
          )}
        </span>
        <span className="absolute top-4 right-4 flex size-11 items-center justify-center rounded-pill border border-glass-arrow bg-glass-arrow text-ink-inverse backdrop-blur-glass transition duration-lift ease-calm group-hover:bg-glass-caption motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5">
          <Icon name="arrow-up-right-bold" className="size-4.5" />
        </span>
        <span className="absolute inset-x-3 bottom-3 flex flex-col gap-1.5 rounded-cover-panel border border-glass-dark-rim bg-glass-cover px-5 pt-4.5 pb-5 backdrop-blur-cover not-supports-backdrop-filter:bg-canvas">
          <span className="font-mono text-cover-meta text-on-cover-meta">
            {project.cardMeta}
          </span>
          <span className="text-cover-title text-ink-inverse">{project.title}</span>
          <span className="text-cover-body text-on-cover">
            {project.description}
          </span>
        </span>
      </span>
    </span>
  </Link>
);

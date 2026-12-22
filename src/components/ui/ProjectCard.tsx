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
    className="group relative block h-80 overflow-clip rounded-cover bg-cover-backdrop transition-shadow duration-lift ease-out hover:shadow-hover"
  >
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
    <span className="absolute top-4 right-4 flex size-11 items-center justify-center rounded-pill border border-glass-arrow bg-glass-arrow text-ink-inverse backdrop-blur-glass transition-colors duration-hover ease-out group-hover:bg-glass-caption">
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
  </Link>
);

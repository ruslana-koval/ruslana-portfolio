import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { getProjectCover, getProjectHref, type Project } from "@/content/projects";

const CARD = "relative block h-80 overflow-clip rounded-cover bg-cover-backdrop";
const DEFAULT_SIZES = "(min-width: 768px) 50vw, 100vw";

type ProjectCardStaticProps = Pick<
  Project,
  "title" | "cardMeta" | "description"
> & {
  cover: string;
  /** `sizes` hint for the cover, because the grid decides the card width. */
  imageSizes?: string;
};

const CardContent = ({
  title,
  cardMeta,
  description,
  cover,
  imageSizes = DEFAULT_SIZES,
}: ProjectCardStaticProps) => (
  <>
    <Image
      src={cover}
      alt=""
      fill
      sizes={imageSizes}
      className="object-cover"
    />
    <span className="absolute inset-x-3 bottom-3 flex flex-col gap-1.5 rounded-cover-panel border border-glass-dark-rim bg-glass-cover px-5 pt-4.5 pb-5 backdrop-blur-cover not-supports-backdrop-filter:bg-canvas">
      <span className="font-mono text-cover-meta text-on-cover-meta">
        {cardMeta}
      </span>
      <span className="text-cover-title text-ink-inverse">{title}</span>
      <span className="text-cover-body text-on-cover">{description}</span>
    </span>
  </>
);

/** Same card for work without a page: no link and no arrow. */
export const ProjectCardStatic = (props: ProjectCardStaticProps) => (
  <div className={CARD}>
    <CardContent {...props} />
  </div>
);

type ProjectCardProps = {
  project: Project;
  imageSizes?: string;
};

/**
 * "See more" card at the end of a case. The mono line needs `jetbrainsMono`
 * from `@/fonts/cases` on a parent element.
 */
export const ProjectCard = ({ project, imageSizes }: ProjectCardProps) => (
  <Link
    href={getProjectHref(project)}
    className={`group ${CARD} transition-shadow duration-lift ease-out hover:shadow-hover`}
  >
    <CardContent
      {...project}
      cover={getProjectCover(project)}
      imageSizes={imageSizes}
    />
    <span className="absolute top-4 right-4 flex size-11 items-center justify-center rounded-pill border border-glass-arrow bg-glass-arrow text-ink-inverse backdrop-blur-glass transition-colors duration-hover ease-out group-hover:bg-glass-caption">
      <Icon name="arrow-up-right-bold" className="size-4.5" />
    </span>
  </Link>
);

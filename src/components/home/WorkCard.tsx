import Image from "next/image";
import Link from "next/link";
import { CARD_LIFT, COVER_ZOOM } from "@/components/ui/card-motion";
import { CoverVideo } from "@/components/ui/CoverVideo";
import { GlassCaption } from "@/components/ui/GlassCaption";
import type { WorkItem } from "@/content/home";
import { COVER_SIZE, getProject, getProjectHref } from "@/content/projects";
import { classNames } from "@/lib/class-names";

const SIZES = "(min-width: 90rem) 474px, (min-width: 48rem) 45vw, 90vw";

type WorkCardProps = {
  item: WorkItem;
  isEager?: boolean;
};

export const WorkCard = ({ item, isEager = false }: WorkCardProps) => {
  const project = getProject(item.slug);
  const image = { src: item.cover, alt: item.coverAlt, ...COVER_SIZE };
  const loading = isEager ? "eager" : "lazy";

  return (
    <Link
      href={getProjectHref(project)}
      className="group flex flex-col gap-3.5 rounded-card"
    >
      <span className={classNames("relative block rounded-card", CARD_LIFT)}>
        <span className="relative block overflow-clip rounded-card border border-line bg-surface-placeholder shadow-rest">
          <span className={classNames("block", COVER_ZOOM)}>
            {project.coverVideo ? (
              <span className="relative block aspect-[1400/1075]">
                <CoverVideo
                  video={project.coverVideo}
                  image={image}
                  sizes={SIZES}
                  loading={loading}
                />
              </span>
            ) : (
              <Image
                {...image}
                alt={image.alt}
                sizes={SIZES}
                loading={loading}
                className="h-auto w-full"
              />
            )}
          </span>
          <GlassCaption className="absolute bottom-2.75 left-2.75">
            {project.sidebarMeta}
          </GlassCaption>
        </span>
      </span>
      <h3 className="text-title-sm">{project.title}</h3>
    </Link>
  );
};

import Image from "next/image";
import Link from "next/link";
import { GlassCaption } from "@/components/ui/GlassCaption";
import type { WorkItem } from "@/content/home";
import { getProject, getProjectHref } from "@/content/projects";

// Size of the exported covers.
const COVER_WIDTH = 1400;
const COVER_HEIGHT = 1075;

type WorkCardProps = {
  item: WorkItem;
  isEager?: boolean;
};

export const WorkCard = ({ item, isEager = false }: WorkCardProps) => {
  const project = getProject(item.slug);

  return (
    <Link
      href={getProjectHref(project)}
      className="group flex flex-col gap-3.5 rounded-card"
    >
      <span className="relative block overflow-clip rounded-card border border-line bg-surface-placeholder shadow-rest transition-shadow duration-lift ease-out group-hover:shadow-hover">
        <Image
          src={item.cover}
          alt={item.coverAlt}
          width={COVER_WIDTH}
          height={COVER_HEIGHT}
          sizes="(min-width: 90rem) 474px, (min-width: 48rem) 45vw, 90vw"
          loading={isEager ? "eager" : "lazy"}
          className="h-auto w-full"
        />
        <GlassCaption className="absolute bottom-2.75 left-2.75">
          {project.sidebarMeta}
        </GlassCaption>
      </span>
      <h3 className="text-title-sm">{project.title}</h3>
    </Link>
  );
};

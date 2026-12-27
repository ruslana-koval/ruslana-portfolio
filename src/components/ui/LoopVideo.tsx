"use client";

import { type CSSProperties, useEffect, useRef } from "react";
import { isMotionPaused, registerLoop } from "@/lib/motion-pause";

type LoopVideoProps = {
  src: string;
  /** Smaller file for phones. */
  phoneSrc?: string;
  /** Without it the first frame of the video stands in. */
  poster?: string;
  /** A picture lies behind the video, so it needs no poster of its own. */
  hasBackdrop?: boolean;
  /** Description for screen readers. Without it the video is decorative. */
  label?: string;
  className?: string;
  style?: CSSProperties;
};

const MOTION_OK = "(prefers-reduced-motion: no-preference)";
const PHONE = "(max-width: 47.99rem)";

/** Share of the video that must be on screen before it plays. */
const VISIBLE_SHARE = 0.2;

/** How far below or above the screen a video starts to load. */
const LOAD_MARGIN = "50% 0px";

/**
 * Silent looped video that plays only while it is on screen and the visitor has
 * not paused the page. There is no `autoPlay`, because it makes the browser
 * download every video at once. Even the metadata waits until the video is
 * close to the screen.
 * With reduced motion the browser skips the source and shows the still picture.
 * A video without one still loads then, but stays on its first frame.
 */
export const LoopVideo = ({
  src,
  phoneSrc,
  poster,
  hasBackdrop = false,
  label,
  className,
  style,
}: LoopVideoProps) => {
  const ref = useRef<HTMLVideoElement>(null);
  const hasStill = hasBackdrop || poster !== undefined;

  useEffect(() => {
    const video = ref.current;
    if (!video) return;

    const motionQuery = window.matchMedia(MOTION_OK);
    let isVisible = false;

    const update = () => {
      if (isVisible && motionQuery.matches && !isMotionPaused()) {
        // Rejects when the browser blocks autoplay. The poster stays then.
        video.play().catch(() => undefined);
      } else {
        video.pause();
      }
    };
    const handleMotionChange = () => {
      // Checks the source again: brings back the poster or the video.
      video.load();
      update();
    };

    // Browsers only let a script start a video that is muted.
    video.muted = true;

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        update();
      },
      { threshold: VISIBLE_SHARE },
    );
    observer.observe(video);

    const loadObserver = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        video.preload = "metadata";
        loadObserver.disconnect();
      },
      { rootMargin: LOAD_MARGIN },
    );
    loadObserver.observe(video);
    motionQuery.addEventListener("change", handleMotionChange);
    const unregister = registerLoop(update);

    return () => {
      unregister();
      observer.disconnect();
      loadObserver.disconnect();
      motionQuery.removeEventListener("change", handleMotionChange);
    };
  }, []);

  return (
    <video
      ref={ref}
      muted
      loop
      playsInline
      preload="none"
      poster={poster}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      className={className}
      style={style}
    >
      {phoneSrc && (
        <source
          src={phoneSrc}
          type="video/mp4"
          media={hasStill ? `${MOTION_OK} and ${PHONE}` : PHONE}
        />
      )}
      <source
        src={src}
        type="video/mp4"
        media={hasStill ? MOTION_OK : undefined}
      />
    </video>
  );
};

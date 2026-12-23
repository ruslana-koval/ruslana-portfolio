import { useEffect, useRef } from "react";
import type { CloudPhoto } from "@/content/about";
import { prefersReducedMotion } from "@/lib/motion";
import { CLOUD_WIDTH, placeOnSphere } from "@/lib/photo-sphere";

const FULL_TURN = Math.PI * 2;

/** The cloud turns in from this angle when it scrolls into view. */
const INTRO_YAW = -FULL_TURN * 0.45;
const INTRO_VISIBLE_SHARE = 0.35;

/** Turn for every pixel the pointer moves. */
const RADIANS_PER_PX = 0.005;
/** Photos may tip up and down only a little, so they stay inside the section. */
const MAX_PITCH = 0.2;

/** Time in seconds in which the motion loses about two thirds of its speed. */
const GLIDE_S = 0.5;
const RETURN_S = 0.8;

/** A pointer that stays still this long lets the cloud go back to rest. */
const HOLD_MS = 2000;

const REST_ANGLE = 0.0005;
const REST_SPEED = 0.005;
const MAX_FRAME_S = 0.05;

const clamp = (value: number, limit: number) =>
  Math.min(limit, Math.max(-limit, value));

/**
 * Photo cloud that turns around its text like a globe. It follows the pointer,
 * glides on, and goes back to the Figma layout when the pointer rests. The
 * photos are the direct children of `listRef`, in the order of `photos`.
 */
export const usePhotoSphere = (photos: CloudPhoto[]) => {
  const rootRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const list = listRef.current;
    if (!root || !list || prefersReducedMotion()) return;

    let yaw = 0;
    let pitch = 0;
    let yawSpeed = 0;
    let pitchSpeed = 0;
    let isOnPhoto = false;
    let holdUntil = 0;
    let pointer: { x: number; y: number } | null = null;
    let frame = 0;
    let lastTime = 0;

    const draw = () => {
      const scale = root.clientWidth / CLOUD_WIDTH;
      photos.forEach((photo, index) => {
        const item = list.children[index] as HTMLElement;
        const place = placeOnSphere(photo, yaw, pitch);
        item.style.setProperty("--shift-x", `${place.shiftX * scale}px`);
        item.style.setProperty("--shift-y", `${place.shiftY}px`);
        item.style.setProperty("--fade", `${place.opacity}`);
        item.style.setProperty("--soften", `${place.blur}px`);
        item.style.zIndex = `${place.layer}`;
        item.toggleAttribute("data-front", place.isFront);
      });
    };

    const tick = (time: number) => {
      const seconds = Math.min(MAX_FRAME_S, (time - lastTime) / 1000);
      lastTime = time;

      yaw += yawSpeed * seconds;
      pitch = clamp(pitch + pitchSpeed * seconds, MAX_PITCH);
      const glide = Math.exp(-seconds / GLIDE_S);
      yawSpeed *= glide;
      pitchSpeed *= glide;

      const isGliding = Math.hypot(yawSpeed, pitchSpeed) > REST_SPEED;
      let isDone = isOnPhoto && !isGliding;
      if (!isOnPhoto && time > holdUntil) {
        // The nearest full turn looks the same as 0, so never spin back.
        const home = Math.round(yaw / FULL_TURN) * FULL_TURN;
        const pull = 1 - Math.exp(-seconds / RETURN_S);
        yaw += (home - yaw) * pull;
        pitch -= pitch * pull;

        const distance = Math.hypot(home - yaw, pitch);
        isDone = !isGliding && distance < REST_ANGLE;
        if (isDone) {
          yaw = 0;
          pitch = 0;
        }
      }

      draw();
      frame = isDone ? 0 : requestAnimationFrame(tick);
    };

    const start = () => {
      if (frame) return;
      lastTime = performance.now();
      frame = requestAnimationFrame(tick);
    };

    const steer = (event: PointerEvent) => {
      const target = event.target as Element;
      // The open photo is a dialog inside the cloud.
      if (target.closest("dialog")) return;

      const previous = pointer;
      pointer = { x: event.clientX, y: event.clientY };
      holdUntil = performance.now() + HOLD_MS;
      // A photo under the mouse slows down and stays, so it is easy to click.
      isOnPhoto =
        event.pointerType === "mouse" &&
        target.closest("button") !== null;
      start();
      if (!previous || isOnPhoto) return;

      yawSpeed += ((pointer.x - previous.x) * RADIANS_PER_PX) / GLIDE_S;
      pitchSpeed += ((pointer.y - previous.y) * RADIANS_PER_PX) / GLIDE_S;
    };

    const release = () => {
      pointer = null;
      isOnPhoto = false;
      holdUntil = 0;
      start();
    };

    const intro = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        intro.disconnect();
        start();
      },
      { threshold: INTRO_VISIBLE_SHARE },
    );
    if (root.getBoundingClientRect().top >= window.innerHeight) {
      yaw = INTRO_YAW;
      draw();
      intro.observe(root);
    }

    const resize = new ResizeObserver(draw);
    resize.observe(root);
    root.addEventListener("pointermove", steer);
    root.addEventListener("pointerleave", release);
    root.addEventListener("pointercancel", release);

    return () => {
      cancelAnimationFrame(frame);
      intro.disconnect();
      resize.disconnect();
      root.removeEventListener("pointermove", steer);
      root.removeEventListener("pointerleave", release);
      root.removeEventListener("pointercancel", release);
    };
  }, [photos]);

  return { rootRef, listRef };
};

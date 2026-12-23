import type { CloudPhoto, PhotoDepth } from "@/content/about";

/** Size of the cloud in Figma. */
export const CLOUD_WIDTH = 972;
const CLOUD_HEIGHT = 680;

/** Distance from the plane of the text; positive is closer to the viewer. */
const DEPTH_Z: Record<PhotoDepth, number> = {
  front: 300,
  near: 120,
  middle: -120,
  far: -330,
};

/** Figma look of every depth, from far to front. Values between are mixed. */
const LOOKS = [
  { z: DEPTH_Z.far, opacity: 0.35, blur: 2 },
  { z: DEPTH_Z.middle, opacity: 0.6, blur: 1.5 },
  { z: DEPTH_Z.near, opacity: 0.85, blur: 0.75 },
  { z: DEPTH_Z.front, opacity: 1, blur: 0 },
];

/** Photos with a shadow in Figma are the ones in front. */
const SHADOW_Z = 200;

/** The text has `z-10`. Photos get 0–9 behind it and 11–20 in front of it. */
const TEXT_LAYER = 10;
const Z_PER_LAYER = 50;

const getLook = (z: number) => {
  const last = LOOKS[LOOKS.length - 1];
  if (z <= LOOKS[0].z) return LOOKS[0];
  if (z >= last.z) return last;

  const index = LOOKS.findIndex((look) => look.z >= z);
  const from = LOOKS[index - 1];
  const to = LOOKS[index];
  const share = (z - from.z) / (to.z - from.z);
  return {
    opacity: from.opacity + (to.opacity - from.opacity) * share,
    blur: from.blur + (to.blur - from.blur) * share,
  };
};

const getLayer = (z: number) => {
  const step = Math.min(9, Math.floor(Math.abs(z) / Z_PER_LAYER));
  return z > 0 ? TEXT_LAYER + 1 + step : TEXT_LAYER - 1 - step;
};

export type SpherePlacement = {
  /** Shift from the place in Figma, in Figma pixels. */
  shiftX: number;
  shiftY: number;
  opacity: number;
  blur: number;
  layer: number;
  isFront: boolean;
};

/**
 * Turns a photo around the middle of the cloud. With both angles at 0 the
 * result is exactly the Figma layout. Angles are in radians.
 */
export const placeOnSphere = (
  { x, y, width, height, depth }: CloudPhoto,
  yaw: number,
  pitch: number,
): SpherePlacement => {
  const startX = x + width / 2 - CLOUD_WIDTH / 2;
  const startY = y + height / 2 - CLOUD_HEIGHT / 2;
  const startZ = DEPTH_Z[depth];

  const turnedX = startX * Math.cos(yaw) + startZ * Math.sin(yaw);
  const sideZ = startZ * Math.cos(yaw) - startX * Math.sin(yaw);
  const turnedY = startY * Math.cos(pitch) + sideZ * Math.sin(pitch);
  const z = sideZ * Math.cos(pitch) - startY * Math.sin(pitch);

  const { opacity, blur } = getLook(z);

  return {
    shiftX: turnedX - startX,
    shiftY: turnedY - startY,
    opacity,
    blur,
    layer: getLayer(z),
    isFront: z > SHADOW_Z,
  };
};

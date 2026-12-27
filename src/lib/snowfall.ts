import {
  createSprites,
  DOT_SIZES,
  STAR_SIZES,
  type FlakeShape,
  type SpriteCache,
} from "@/lib/snow-sprites";

type Range = readonly [min: number, max: number];

const STAR_SHARE = 0.7;

/**
 * Depth goes from 0, far away, to 1, close. Far flakes are smaller, slower and
 * more transparent. The dots are the far layer.
 */
const DEPTH: Record<FlakeShape, Range> = { star: [0.2, 1], dot: [0, 0.3] };
const OPACITY: Range = [0.5, 0.9];
/** Speeds in CSS pixels per second. */
const FALL_SPEED: Range = [20, 60];
const DRIFT_SPEED: Range = [-6, 6];
const SWAY_SPEED: Range = [4, 14];
/** Radians per second. */
const SWAY_RATE: Range = [0.3, 0.9];
const SPIN_SPEED: Range = [Math.PI / 9, (Math.PI * 2) / 9];

/** Flakes on a typical screen. Other screens get the same density. */
const PHONE = { flakes: 25, area: 390 * 844 };
const DESKTOP = { flakes: 50, area: 1440 * 900 };
const PHONE_MAX_WIDTH = 768;
const MAX_FLAKES = 80;

/** More than 2 costs memory and shows no difference on such small flakes. */
const MAX_PIXEL_RATIO = 2;
/** After a slow frame the flakes go on from where they were, without a jump. */
const MAX_STEP_SECONDS = 0.05;

/** Half of the largest flake: it turns around only when fully out of view. */
const EDGE = 16;

type Flake = {
  shape: FlakeShape;
  /** Position of the size in the list of sizes of this shape. */
  sizeIndex: number;
  x: number;
  y: number;
  angle: number;
  opacity: number;
  fallSpeed: number;
  driftSpeed: number;
  swaySpeed: number;
  swayRate: number;
  swayPhase: number;
  spinSpeed: number;
};

const pickBetween = ([min, max]: Range, part: number) =>
  min + part * (max - min);
const randomIn = (range: Range) => pickBetween(range, Math.random());

const createFlake = (width: number, height: number): Flake => {
  const shape = Math.random() < STAR_SHARE ? "star" : "dot";
  const sizes = shape === "star" ? STAR_SIZES : DOT_SIZES;
  const sizeIndex = Math.floor(Math.random() * sizes.length);
  const depth = pickBetween(DEPTH[shape], sizeIndex / (sizes.length - 1));

  return {
    shape,
    sizeIndex,
    x: Math.random() * width,
    y: Math.random() * height,
    angle: Math.random() * Math.PI * 2,
    opacity: pickBetween(OPACITY, depth),
    fallSpeed: pickBetween(FALL_SPEED, depth),
    driftSpeed: randomIn(DRIFT_SPEED),
    swaySpeed: randomIn(SWAY_SPEED),
    swayRate: randomIn(SWAY_RATE),
    swayPhase: Math.random() * Math.PI * 2,
    spinSpeed: randomIn(SPIN_SPEED) * (Math.random() < 0.5 ? -1 : 1),
  };
};

const countFlakes = (width: number, height: number) => {
  const { flakes, area } = width < PHONE_MAX_WIDTH ? PHONE : DESKTOP;
  return Math.min(MAX_FLAKES, Math.round((flakes * width * height) / area));
};

/**
 * Draws falling snow until the returned function is called. The loop rests
 * while the tab is hidden and while the canvas is off screen or not displayed.
 */
export const startSnowfall = (canvas: HTMLCanvasElement) => {
  const context = canvas.getContext("2d");
  if (!context) return;

  let sprites: SpriteCache | undefined;
  let pixelRatio = 0;
  let flakes: Flake[] = [];
  let width = 0;
  let height = 0;
  let isOnScreen = false;
  let frameId = 0;
  let lastTime = 0;

  const move = (flake: Flake, seconds: number) => {
    flake.swayPhase += flake.swayRate * seconds;
    flake.x +=
      (flake.driftSpeed + Math.sin(flake.swayPhase) * flake.swaySpeed) *
      seconds;
    flake.y += flake.fallSpeed * seconds;
    flake.angle += flake.spinSpeed * seconds;

    if (flake.y > height + EDGE) {
      flake.y = -EDGE;
      flake.x = Math.random() * width;
    }
    if (flake.x > width + EDGE) flake.x = -EDGE;
    else if (flake.x < -EDGE) flake.x = width + EDGE;
  };

  const draw = () => {
    if (!sprites) return;
    const { star, dot } = sprites;
    context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
    context.clearRect(0, 0, width, height);

    flakes.forEach(({ shape, sizeIndex, x, y, angle, opacity }) => {
      const { image, side } = (shape === "star" ? star : dot)[sizeIndex];
      const cos = Math.cos(angle) * pixelRatio;
      const sin = Math.sin(angle) * pixelRatio;
      context.setTransform(cos, sin, -sin, cos, x * pixelRatio, y * pixelRatio);
      context.globalAlpha = opacity;
      context.drawImage(image, -side / 2, -side / 2, side, side);
    });
  };

  const tick = (time: number) => {
    const seconds = Math.min((time - lastTime) / 1000, MAX_STEP_SECONDS);
    lastTime = time;
    flakes.forEach((flake) => move(flake, seconds));
    draw();
    frameId = requestAnimationFrame(tick);
  };

  const updateLoop = () => {
    const shouldRun = isOnScreen && !document.hidden;
    if (shouldRun && !frameId) {
      lastTime = performance.now();
      frameId = requestAnimationFrame(tick);
    } else if (!shouldRun && frameId) {
      cancelAnimationFrame(frameId);
      frameId = 0;
    }
  };

  const resize = () => {
    // No size while a dialog hides the canvas: keep the flakes for later.
    if (!canvas.clientWidth || !canvas.clientHeight) return;
    width = canvas.clientWidth;
    height = canvas.clientHeight;

    const ratio = Math.min(window.devicePixelRatio, MAX_PIXEL_RATIO);
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    if (ratio !== pixelRatio) {
      pixelRatio = ratio;
      sprites = createSprites(canvas, ratio);
    }

    const count = countFlakes(width, height);
    flakes = Array.from(
      { length: count },
      (_, index) => flakes[index] ?? createFlake(width, height),
    );
    // A new size clears the canvas, so draw before the browser paints it.
    draw();
  };

  const resizeObserver = new ResizeObserver(resize);
  const screenObserver = new IntersectionObserver(([entry]) => {
    isOnScreen = entry.isIntersecting;
    updateLoop();
  });
  resizeObserver.observe(canvas);
  screenObserver.observe(canvas);
  document.addEventListener("visibilitychange", updateLoop);

  return () => {
    cancelAnimationFrame(frameId);
    resizeObserver.disconnect();
    screenObserver.disconnect();
    document.removeEventListener("visibilitychange", updateLoop);
  };
};

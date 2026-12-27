type Range = readonly [min: number, max: number];

/** Sizes in CSS pixels, speeds in pixels per second. */
const DIAMETER: Range = [1, 3.5];
const OPACITY: Range = [0.35, 0.8];
const FALL_SPEED: Range = [20, 60];
const DRIFT_SPEED: Range = [-6, 6];
const SWAY_SPEED: Range = [3, 10];
/** Radians per second. */
const SWAY_RATE: Range = [0.3, 0.9];

/** Flakes on a typical screen. Other screens get the same density. */
const PHONE = { flakes: 25, area: 390 * 844 };
const DESKTOP = { flakes: 50, area: 1440 * 900 };
const PHONE_MAX_WIDTH = 768;
const MAX_FLAKES = 80;

/** More than 2 costs memory and shows no difference on soft dots. */
const MAX_PIXEL_RATIO = 2;
/** After a slow frame the flakes go on from where they were, without a jump. */
const MAX_STEP_SECONDS = 0.05;

const SPRITE_SIZE = 32;
/** The picture of a flake is wider than its dot: the rest is the faint shade. */
const SPRITE_SCALE = 2;

type Flake = {
  x: number;
  y: number;
  diameter: number;
  opacity: number;
  fallSpeed: number;
  driftSpeed: number;
  swaySpeed: number;
  swayRate: number;
  swayPhase: number;
};

const randomIn = ([min, max]: Range) => min + Math.random() * (max - min);

const createFlake = (width: number, height: number): Flake => ({
  x: Math.random() * width,
  y: Math.random() * height,
  diameter: randomIn(DIAMETER),
  opacity: randomIn(OPACITY),
  fallSpeed: randomIn(FALL_SPEED),
  driftSpeed: randomIn(DRIFT_SPEED),
  swaySpeed: randomIn(SWAY_SPEED),
  swayRate: randomIn(SWAY_RATE),
  swayPhase: Math.random() * Math.PI * 2,
});

const countFlakes = (width: number, height: number) => {
  const { flakes, area } = width < PHONE_MAX_WIDTH ? PHONE : DESKTOP;
  return Math.min(MAX_FLAKES, Math.round((flakes * width * height) / area));
};

/** Fills a circle that fades out from `solidPart` of its radius to the edge. */
const paintSoftDot = (
  context: CanvasRenderingContext2D,
  centerY: number,
  radius: number,
  solidPart: number,
  [color, clearColor]: readonly [string, string],
) => {
  const centerX = SPRITE_SIZE / 2;
  const gradient = context.createRadialGradient(
    centerX,
    centerY,
    0,
    centerX,
    centerY,
    radius,
  );
  gradient.addColorStop(solidPart, color);
  gradient.addColorStop(1, clearColor);
  context.fillStyle = gradient;
  context.fillRect(0, 0, SPRITE_SIZE, SPRITE_SIZE);
};

/** A soft dot with a shade under it, drawn once and copied for every flake. */
const createSprite = (canvas: HTMLCanvasElement) => {
  const styles = getComputedStyle(canvas);
  const readColors = (name: string) =>
    [
      styles.getPropertyValue(name),
      styles.getPropertyValue(`${name}-clear`),
    ] as const;

  const sprite = document.createElement("canvas");
  sprite.width = SPRITE_SIZE;
  sprite.height = SPRITE_SIZE;
  const context = sprite.getContext("2d");
  if (!context) return sprite;

  const center = SPRITE_SIZE / 2;
  const dotRadius = center / SPRITE_SCALE;
  // The shade sits lower than the dot. An even one looks like a ring on white.
  const shadeOffset = dotRadius * 0.45;
  paintSoftDot(
    context,
    center + shadeOffset,
    center - shadeOffset,
    0.3,
    readColors("--color-snow-shade"),
  );
  paintSoftDot(context, center, dotRadius, 0.6, readColors("--color-snow"));
  return sprite;
};

/**
 * Draws falling snow until the returned function is called. The loop rests
 * while the tab is hidden and while the canvas is off screen or not displayed.
 */
export const startSnowfall = (canvas: HTMLCanvasElement) => {
  const context = canvas.getContext("2d");
  if (!context) return;

  const sprite = createSprite(canvas);
  let flakes: Flake[] = [];
  let width = 0;
  let height = 0;
  let isOnScreen = false;
  let frameId = 0;
  let lastTime = 0;

  const move = (flake: Flake, seconds: number) => {
    const edge = flake.diameter * SPRITE_SCALE;
    flake.swayPhase += flake.swayRate * seconds;
    flake.x +=
      (flake.driftSpeed + Math.sin(flake.swayPhase) * flake.swaySpeed) *
      seconds;
    flake.y += flake.fallSpeed * seconds;

    if (flake.y > height + edge) {
      flake.y = -edge;
      flake.x = Math.random() * width;
    }
    if (flake.x > width + edge) flake.x = -edge;
    else if (flake.x < -edge) flake.x = width + edge;
  };

  const draw = () => {
    context.clearRect(0, 0, width, height);
    flakes.forEach(({ x, y, diameter, opacity }) => {
      const size = diameter * SPRITE_SCALE;
      context.globalAlpha = opacity;
      context.drawImage(sprite, x - size / 2, y - size / 2, size, size);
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
    context.setTransform(ratio, 0, 0, ratio, 0, 0);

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

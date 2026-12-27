/** Sizes in CSS pixels. Every flake has one of these, so no picture is scaled. */
export const STAR_SIZES = [8, 10, 14, 18, 24] as const;
export const DOT_SIZES = [2, 3, 4] as const;

export type FlakeShape = "star" | "dot";

export type Sprite = {
  image: HTMLCanvasElement;
  /** Side of the picture in CSS pixels, with room for the shade. */
  side: number;
};

export type SpriteCache = Record<FlakeShape, Sprite[]>;

type Colors = { snow: string; shade: string };

const ARMS = 6;
const STROKE_MIN = 1;
const STROKE_MAX = 1.5;
/** The shade shows this far around the flake. */
const SHADE_WIDTH = 1;
const BRANCH_ANGLE = Math.PI / 3.4;

/** Where a side branch starts and how long it is, as parts of the arm. */
type Branch = { at: number; length: number };
const FEW_BRANCHES: Branch[] = [{ at: 0.55, length: 0.36 }];
const MORE_BRANCHES: Branch[] = [
  { at: 0.38, length: 0.26 },
  { at: 0.66, length: 0.3 },
];
/** Below this size two branches would merge into a blot. */
const MORE_BRANCHES_FROM = 14;

const createStarPath = (size: number, armLength: number) => {
  const path = new Path2D();
  const branches = size < MORE_BRANCHES_FROM ? FEW_BRANCHES : MORE_BRANCHES;

  for (let arm = 0; arm < ARMS; arm += 1) {
    const angle = (arm * Math.PI * 2) / ARMS;
    const pointAt = (part: number) =>
      [
        Math.cos(angle) * armLength * part,
        Math.sin(angle) * armLength * part,
      ] as const;

    path.moveTo(0, 0);
    path.lineTo(...pointAt(1));
    branches.forEach(({ at, length }) => {
      const [x, y] = pointAt(at);
      [-BRANCH_ANGLE, BRANCH_ANGLE].forEach((turn) => {
        path.moveTo(x, y);
        path.lineTo(
          x + Math.cos(angle + turn) * armLength * length,
          y + Math.sin(angle + turn) * armLength * length,
        );
      });
    });
  }
  return path;
};

const paintStar = (
  context: CanvasRenderingContext2D,
  size: number,
  { snow, shade }: Colors,
) => {
  const [smallest] = STAR_SIZES;
  const largest = STAR_SIZES[STAR_SIZES.length - 1];
  const stroke =
    STROKE_MIN +
    ((STROKE_MAX - STROKE_MIN) * (size - smallest)) / (largest - smallest);
  const path = createStarPath(size, (size - stroke) / 2);

  context.lineCap = "round";
  context.lineJoin = "round";
  context.strokeStyle = shade;
  context.lineWidth = stroke + SHADE_WIDTH * 2;
  context.stroke(path);
  context.strokeStyle = snow;
  context.lineWidth = stroke;
  context.stroke(path);
};

const paintDot = (
  context: CanvasRenderingContext2D,
  size: number,
  { snow, shade }: Colors,
) => {
  const fillCircle = (radius: number, color: string) => {
    context.beginPath();
    context.arc(0, 0, radius, 0, Math.PI * 2);
    context.fillStyle = color;
    context.fill();
  };
  fillCircle(size / 2 + SHADE_WIDTH, shade);
  // The blur of the same colour gives the dot its soft edge.
  context.shadowColor = snow;
  context.shadowBlur = size / 2;
  fillCircle(size / 2 - 0.25, snow);
};

const createSprite = (
  size: number,
  pixelRatio: number,
  paint: (context: CanvasRenderingContext2D) => void,
): Sprite => {
  const image = document.createElement("canvas");
  const pixels = Math.ceil((size + SHADE_WIDTH * 4) * pixelRatio);
  image.width = pixels;
  image.height = pixels;
  const context = image.getContext("2d");
  if (context) {
    context.setTransform(pixelRatio, 0, 0, pixelRatio, pixels / 2, pixels / 2);
    paint(context);
  }
  return { image, side: pixels / pixelRatio };
};

/** Draws every shape and size once. The flakes are copies of these pictures. */
export const createSprites = (
  canvas: HTMLCanvasElement,
  pixelRatio: number,
): SpriteCache => {
  const styles = getComputedStyle(canvas);
  const colors: Colors = {
    snow: styles.getPropertyValue("--color-snow"),
    shade: styles.getPropertyValue("--color-snow-shade"),
  };
  return {
    star: STAR_SIZES.map((size) =>
      createSprite(size, pixelRatio, (context) =>
        paintStar(context, size, colors),
      ),
    ),
    dot: DOT_SIZES.map((size) =>
      createSprite(size, pixelRatio, (context) =>
        paintDot(context, size, colors),
      ),
    ),
  };
};

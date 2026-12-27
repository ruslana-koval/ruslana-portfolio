/** Part of a picture in percent of its width and height. */
export type Region = { x: number; y: number; width: number; height: number };

/** Silent looped video. The poster shows before it plays. */
export type LoopVideoSource = {
  src: string;
  /** Smaller file for phones. */
  phoneSrc?: string;
  poster: string;
  /**
   * For a recording of a device screen: where the screen is in the still
   * picture of the device. Without it the video replaces the whole picture.
   */
  screen?: Region & {
    /** Any CSS `border-radius`. */
    radius?: string;
    /** Visible part of the recording. Cuts off black bars. */
    crop?: Region;
    /** CSS `clip-path` for a screen that is not a straight rectangle. */
    clipPath?: string;
    /** Picture of the screen shape, for a device that lies at an angle. */
    mask?: string;
    /** Clockwise turn of the recording inside the screen, in degrees. */
    rotation?: number;
  };
};

/** Video that shows only the part of its frame that is visible in Figma. */
export const getCroppedVideo = (
  folder: string,
  name: string,
  crop: Region,
): LoopVideoSource => ({
  src: `${folder}/${name}.mp4`,
  poster: `${folder}/${name}-poster.jpg`,
  screen: { x: 0, y: 0, width: 100, height: 100, crop },
});

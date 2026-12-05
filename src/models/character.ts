/**
 * Frames of Aseel's animated character (cut from the motion video, background removed),
 * served from `public/character/fNNN.webp`. All frames share one crop, so they line up.
 */
export const CHARACTER = {
  width: 655,
  height: 681,
  fps: 24,
  /** centre of her face in frame pixels, used for gaze tracking */
  face: { x: 321, y: 141 },
}

const range = (prefix: string, a: number, b: number) =>
  Array.from({ length: b - a + 1 }, (_, i) => `${prefix}${String(a + i).padStart(3, '0')}`)

/**
 * Frame ids: `g…` come from the intro video (headphones on, look around, take them off, wave),
 * `f…` are head turns with the headphones around her neck.
 */
export type FrameId = string

const pad = (prefix: string, n: number) => `${prefix}${String(n).padStart(3, '0')}`

/** Head turns, far left to far right, with the headphones ON (from the intro video). */
export const LISTEN_LOOK_FRAMES: FrameId[] = [33, 31, 30, 29, 26, 19, 18, 1, 38, 39, 7, 8, 9].map((n) => pad('g', n))

/** Head turns, far left to far right, with the headphones around her neck. */
export const LOOK_FRAMES: FrameId[] = [29, 24, 20, 18, 17, 38, 39, 1, 2, 6, 7, 8, 13].map((n) => pad('f', n))

/** On load: headphones on, she looks right, left and back to the front (then follows the pointer). */
export const INTRO_FRAMES: FrameId[] = range('g', 1, 39)

/** Then, once: she takes the headphones off, waves hi and settles. */
export const REMOVE_FRAMES: FrameId[] = range('g', 58, 124)

/** With headphones on she follows the pointer this long, unless the visitor interacts first. */
export const LISTEN_MS = 5000

/** Waving hi on hover or click: raise the hand, keep waving while hovered, then lower it. */
export const WAVE_IN_FRAMES = range('g', 79, 100)
export const WAVE_LOOP_FRAMES = [...range('g', 86, 100), ...range('g', 87, 99).reverse()]
export const WAVE_OUT_FRAMES = range('g', 101, 110)

export const ALL_FRAMES: FrameId[] = [...new Set([...LISTEN_LOOK_FRAMES, ...LOOK_FRAMES, ...INTRO_FRAMES, ...REMOVE_FRAMES])]

export const frameSrc = (id: FrameId) => `${import.meta.env.BASE_URL}character/${id}.webp`

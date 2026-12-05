/**
 * Frames of Aseel's animated character (cut from the motion video, background removed),
 * served from `public/character/gNNN.webp`. All frames share one crop, so they line up.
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

/** Frame ids `gNNN`: frames of the source video (headphones on, look around, take them off, wave). */
export type FrameId = string

/**
 * Head turns with the headphones ON, as one continuous path from far left to far right, each with its
 * head direction (-1 left .. 1 right, measured from the frames). Neighbouring frames are consecutive video
 * frames, so moving along the path looks like the video itself (no ghosting between distant poses).
 */
const LEFT = [26, 25, 24, 23, 22, 21, 20, 19, 18, 17, 16]
const LEFT_X = [-1, -0.99, -0.98, -0.97, -0.95, -0.92, -0.89, -0.84, -0.69, -0.39, 0]
const RIGHT = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
const RIGHT_X = [0.09, 0.12, 0.25, 0.47, 0.6, 0.79, 0.94, 0.99, 0.997, 1]
export const LOOK_PATH: { id: FrameId; x: number }[] = [
  ...LEFT.map((n, i) => ({ id: `g${String(n).padStart(3, '0')}`, x: LEFT_X[i] })),
  ...RIGHT.map((n, i) => ({ id: `g${String(n).padStart(3, '0')}`, x: RIGHT_X[i] })),
]

/** On load: headphones on, she looks right, left and back to the front (then follows the pointer). */
export const INTRO_FRAMES: FrameId[] = range('g', 1, 39)

/** On the first click: she takes the headphones off and waves hi. */
export const REMOVE_FRAMES: FrameId[] = range('g', 58, 124)

/** Later clicks: she waves hi again. */
export const WAVE_FRAMES: FrameId[] = range('g', 79, 124)

export const ALL_FRAMES: FrameId[] = [...new Set([...INTRO_FRAMES, ...REMOVE_FRAMES])]

export const frameSrc = (id: FrameId) => `${import.meta.env.BASE_URL}character/${id}.webp`

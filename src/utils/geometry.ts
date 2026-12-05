import { clamp } from './math'

export interface Point {
  x: number
  y: number
}

/**
 * Where the character should look: pointer offset from her face, normalised to -1..1.
 * `range` is the distance (px) at which the gaze saturates.
 */
export function gazeVector(pointer: Point, face: Point, range: number): Point {
  return {
    x: clamp((pointer.x - face.x) / range, -1, 1),
    y: clamp((pointer.y - face.y) / range, -1, 1),
  }
}

/** Angle in degrees from `origin` to `target` (0 = pointing right, clockwise positive like SVG). */
export function angleBetween(origin: Point, target: Point): number {
  return (Math.atan2(target.y - origin.y, target.x - origin.x) * 180) / Math.PI
}

/** Map a point given in SVG viewBox units to screen pixels for an element's bounding box. */
export function svgToScreen(p: Point, rect: DOMRect, viewBox: { width: number; height: number }): Point {
  return { x: rect.left + rect.width * (p.x / viewBox.width), y: rect.top + rect.height * (p.y / viewBox.height) }
}

export const distance = (a: Point, b: Point) => Math.hypot(a.x - b.x, a.y - b.y)

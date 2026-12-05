// Turns pointer / touch input into the character's gaze (scene tilt, head, eyes) and state changes.
import { useMotionValue, useReducedMotion, useSpring } from 'framer-motion'
import { useCallback, useEffect, useRef, type RefObject } from 'react'
import { CHARACTER } from '../models/character'
import { gazeVector, svgToScreen } from '../utils/geometry'
import { randomBetween } from '../utils/math'
import { useMood } from './useMood'

const VIEWBOX = { width: CHARACTER.width, height: CHARACTER.height }
const FACE = CHARACTER.face

/** no pointer for this long: she glances around on her own */
const LOOK_AROUND_AFTER_MS = 4000

export function useCharacterTracking(stageRef: RefObject<HTMLElement | null>) {
  const reduce = useReducedMotion()
  const { mood } = useMood()
  const moodRef = useRef(mood)
  moodRef.current = mood

  const rawX = useMotionValue(0)
  const rawY = useMotionValue(0)
  // critically damped springs: smooth easing, no overshoot or jitter
  const lookX = useSpring(rawX, { stiffness: 70, damping: 20, mass: 0.8, restDelta: 0.0005 })
  const lookY = useSpring(rawY, { stiffness: 70, damping: 20, mass: 0.8, restDelta: 0.0005 })
  const lastMove = useRef(Date.now())

  const track = useCallback(
    (x: number, y: number) => {
      const el = stageRef.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      const face = svgToScreen(FACE, rect, VIEWBOX)
      const gaze = gazeVector({ x, y }, face, Math.max(380, rect.width))
      rawX.set(gaze.x)
      rawY.set(gaze.y)
    },
    [stageRef, rawX, rawY],
  )

  useEffect(() => {
    const onPointer = (e: PointerEvent) => {
      track(e.clientX, e.clientY)
      lastMove.current = Date.now()
    }
    window.addEventListener('pointermove', onPointer, { passive: true })
    window.addEventListener('pointerdown', onPointer, { passive: true })
    return () => {
      window.removeEventListener('pointermove', onPointer)
      window.removeEventListener('pointerdown', onPointer)
    }
  }, [track])

  // idle life: she glances around on her own 
  useEffect(() => {
    if (reduce) return
    const id = window.setInterval(() => {
      const idleFor = Date.now() - lastMove.current
      const current = moodRef.current
      if (idleFor > LOOK_AROUND_AFTER_MS && current === 'idle') {
        rawX.set(randomBetween(-0.6, 0.6))
        rawY.set(randomBetween(-0.25, 0.25))
      }
    }, 2400)
    return () => window.clearInterval(id)
  }, [reduce, rawX, rawY])

  return { mood, lookX, lookY }
}

// Turns pointer / touch input into the character's gaze (scene tilt, head, eyes) and state changes.
import { useMotionValue, useSpring } from 'framer-motion'
import { useCallback, useEffect, useRef, type RefObject } from 'react'
import { CHARACTER } from '../models/character'
import { gazeVector, svgToScreen } from '../utils/geometry'
import { useMood } from './useMood'

const VIEWBOX = { width: CHARACTER.width, height: CHARACTER.height }
const FACE = CHARACTER.face


export function useCharacterTracking(stageRef: RefObject<HTMLElement | null>) {
  const { mood } = useMood()
  const moodRef = useRef(mood)
  moodRef.current = mood

  const rawX = useMotionValue(0)
  const rawY = useMotionValue(0)
  // critically damped springs: smooth easing, no overshoot or jitter
  const lookX = useSpring(rawX, { stiffness: 38, damping: 15, mass: 1, restDelta: 0.0005 })
  const lookY = useSpring(rawY, { stiffness: 38, damping: 15, mass: 1, restDelta: 0.0005 })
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


  return { mood, lookX, lookY }
}

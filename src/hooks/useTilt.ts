import { useMotionValue, useSpring, useTransform } from 'framer-motion'
import type { PointerEvent } from 'react'

/** Pointer-driven 3D tilt (plus spotlight CSS vars) for cards. */
export function useTilt(maxX = 5, maxY = 6) {
  const mx = useMotionValue(0.5)
  const my = useMotionValue(0.5)
  const rotateX = useSpring(useTransform(my, [0, 1], [maxX, -maxX]), { stiffness: 200, damping: 20 })
  const rotateY = useSpring(useTransform(mx, [0, 1], [-maxY, maxY]), { stiffness: 200, damping: 20 })

  const onPointerMove = (e: PointerEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect()
    mx.set((e.clientX - r.left) / r.width)
    my.set((e.clientY - r.top) / r.height)
    e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`)
    e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`)
  }
  const onPointerLeave = () => {
    mx.set(0.5)
    my.set(0.5)
  }
  return { style: { rotateX, rotateY, transformPerspective: 900 }, onPointerMove, onPointerLeave }
}

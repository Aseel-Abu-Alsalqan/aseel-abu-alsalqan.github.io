// Controller: feeds pointer position into CSS vars for the card spotlight hover effect.
import type { PointerEvent } from 'react'

export function spotlightHandlers() {
  return {
    onPointerMove(e: PointerEvent<HTMLElement>) {
      const r = e.currentTarget.getBoundingClientRect()
      e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`)
      e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`)
    },
  }
}

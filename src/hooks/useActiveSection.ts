// Controller: tracks which section is on screen for the navigation highlight.
import { useEffect, useState } from 'react'
import { NAV_TARGET_EVENT } from '../services/navigationService'

/** distance below the top of the viewport that counts as "reading this section" (sticky header + a little) */
const READ_LINE = 120

/**
 * The active section is the last one whose top has passed the reading line; at the very bottom of the
 * page it is the last section. While a nav click is scrolling, the highlight goes straight to the target
 * instead of hopping through every section on the way.
 */
export function useActiveSection(ids: readonly string[]) {
  const [active, setActive] = useState<string>('top')

  useEffect(() => {
    let raf = 0
    let lockedTo: string | null = null
    let unlockTimer = 0

    const compute = () => {
      raf = 0
      if (lockedTo) return
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4
      let current = 'top'
      for (const id of ids) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top - READ_LINE <= 0) current = id
      }
      if (atBottom && ids.length) current = ids[ids.length - 1]
      setActive(current)
    }

    const onScroll = () => {
      if (lockedTo) {
        // keep the lock until scrolling has settled
        window.clearTimeout(unlockTimer)
        unlockTimer = window.setTimeout(release, 160)
        return
      }
      if (!raf) raf = requestAnimationFrame(compute)
    }

    const release = () => {
      lockedTo = null
      compute()
    }

    const onTarget = (e: Event) => {
      const id = (e as CustomEvent<string>).detail
      lockedTo = id
      setActive(id)
      window.clearTimeout(unlockTimer)
      // released after the smooth scroll settles (or right away if nothing scrolls)
      unlockTimer = window.setTimeout(release, 1200)
    }

    compute()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    window.addEventListener(NAV_TARGET_EVENT, onTarget)
    return () => {
      cancelAnimationFrame(raf)
      window.clearTimeout(unlockTimer)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      window.removeEventListener(NAV_TARGET_EVENT, onTarget)
    }
  }, [ids])

  return active
}

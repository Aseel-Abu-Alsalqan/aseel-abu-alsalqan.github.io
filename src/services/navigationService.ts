// Navigation service: in-page scrolling, URL hash and focus management.
import { navSections } from '../models/siteConfig'

/** Fired when a nav link starts scrolling to a section, so the highlight can go straight there. */
export const NAV_TARGET_EVENT = 'nav:target'

export const navigationService = {
  getSections: () => navSections,

  scrollTo(id: string) {
    const el = document.getElementById(id)
    if (!el) return
    window.dispatchEvent(new CustomEvent(NAV_TARGET_EVENT, { detail: id }))
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' })
    try {
      history.replaceState(null, '', id === 'top' ? location.pathname + location.search : `#${id}`)
    } catch {
      /* sandboxed frames may refuse history updates */
    }
    // move focus so keyboard and screen-reader users land in the section
    if (!el.hasAttribute('tabindex')) el.setAttribute('tabindex', '-1')
    el.focus({ preventScroll: true })
  },
}

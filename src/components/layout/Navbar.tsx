import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion'
import { useEffect, useState, type MouseEvent } from 'react'
import { useActiveSection } from '../../hooks/useActiveSection'
import { useScrolled } from '../../hooks/useScrolled'
import { navigationService } from '../../services/navigationService'
import Icon from '../ui/Icon'

const SECTIONS = navigationService.getSections()
const IDS = SECTIONS.map((s) => s.id)

export default function Navbar() {
  const active = useActiveSection(IDS)
  const [open, setOpen] = useState(false)
  const scrolled = useScrolled()
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 24 })

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const go = (id: string) => (e: MouseEvent) => {
    e.preventDefault()
    if (open) {
      // let the mobile menu collapse first, otherwise the smooth scroll is interrupted
      setOpen(false)
      window.setTimeout(() => navigationService.scrollTo(id), 260)
    } else navigationService.scrollTo(id)
  }

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled || open ? 'border-b border-line bg-paper/85 backdrop-blur-xl' : 'bg-transparent'
      }`}
    >
      {/* scroll progress reads like a test run */}
      <motion.div className="absolute inset-x-0 top-0 h-[2px] origin-left bg-gradient-to-r from-rose to-pink" style={{ scaleX: progress }} aria-hidden="true" />
      <nav className="container-x flex h-[68px] items-center justify-between gap-4" aria-label="Main">
        <a href="#top" onClick={go('top')} className="group flex items-center gap-3">
          <span className="grid h-9 w-9 place-items-center rounded-full bg-pink font-display text-[18px] font-semibold text-paper transition-transform group-hover:rotate-12">
            A
          </span>
          <span className="font-display text-[18px] font-medium">Aseel Ibrahim</span>
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {SECTIONS.map((s) => (
            <li key={s.id}>
              <a
                href={`#${s.id}`}
                onClick={go(s.id)}
                aria-current={active === s.id ? 'true' : undefined}
                className={`relative block rounded-full px-4 py-2 text-[14px] font-medium transition-colors ${
                  active === s.id ? 'text-pink-deep' : 'text-ink hover:text-pink'
                }`}
              >
                {active === s.id && (
                  <motion.span layoutId="nav-pill" className="absolute inset-0 -z-10 rounded-full bg-pink-soft" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />
                )}
                {s.label}
              </a>
            </li>
          ))}
        </ul>

        <a href="#contact" onClick={go('contact')} className="btn-primary hidden !min-h-10 !py-2 !text-[14px] lg:inline-flex">
          Let's talk
        </a>

        <button
          type="button"
          className="grid h-11 w-11 place-items-center rounded-full border border-line lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((v) => !v)}
        >
          <Icon name={open ? 'close' : 'menu'} />
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.ul
            id="mobile-menu"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="container-x overflow-hidden lg:hidden"
          >
            {SECTIONS.map((s, i) => (
              <motion.li key={s.id} initial={{ x: -12, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.04 * i }}>
                <a
                  href={`#${s.id}`}
                  onClick={go(s.id)}
                  className={`flex min-h-12 items-center justify-between border-b border-line text-[18px] font-display ${active === s.id ? 'text-pink' : ''}`}
                >
                  {s.label}
                  <Icon name="arrow" className="h-4 w-4 opacity-60" />
                </a>
              </motion.li>
            ))}
            <li className="py-5">
              <a href="#contact" onClick={go('contact')} className="btn-primary w-full">
                Let's talk
              </a>
            </li>
          </motion.ul>
        )}
      </AnimatePresence>
    </header>
  )
}

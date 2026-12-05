import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { useId, useState } from 'react'
import { useTilt } from '../../hooks/useTilt'
import type { Project } from '../../models/types'
import CheckBadge from '../ui/CheckBadge'
import Chip from '../ui/Chip'

/**
 * Project card: context, bold title and a one-line description up front; the highlights open on click,
 * like the experience cards, so the section stays light. Subtle 3D tilt and pointer spotlight.
 */
export default function ProjectCard({ project, featured }: { project: Project; featured: boolean }) {
  const reduce = useReducedMotion()
  const { style, onPointerMove, onPointerLeave } = useTilt()
  const [open, setOpen] = useState(false)
  const panelId = useId()

  return (
    <motion.article
      onPointerMove={reduce ? undefined : onPointerMove}
      onPointerLeave={onPointerLeave}
      style={reduce ? undefined : style}
      className="card spotlight group overflow-hidden transition-colors hover:border-pink/45"
    >
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls={panelId}
        className="no-press flex w-full items-start justify-between gap-4 p-7 text-left sm:p-8"
      >
        <div>
          <p className="eyebrow !text-[11.5px] !text-pink">{project.context}</p>
          <h3 className={`mt-3 font-display font-bold leading-tight text-ink ${featured ? 'text-[26px] sm:text-[30px]' : 'text-[23px]'}`}>{project.title}</h3>
          <p className="mt-3 text-muted">{project.description}</p>
        </div>
        <motion.span
          animate={{ rotate: open ? 45 : 0 }}
          className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-line text-[22px] leading-none text-pink transition-colors group-hover:border-pink/50"
          aria-hidden="true"
        >
          +
        </motion.span>
        <span className="sr-only">{open ? 'Hide highlights' : 'Show highlights'}</span>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={panelId}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <ul className="space-y-2.5 border-t border-line px-7 pb-2 pt-5 sm:px-8">
              {project.highlights.map((h) => (
                <li key={h} className="flex items-start gap-2.5 text-[15px] text-ink">
                  <span className="mt-0.5"><CheckBadge /></span>
                  {h}
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>

      <ul className="flex flex-wrap gap-2 px-7 pb-7 pt-4 sm:px-8 sm:pb-8" aria-label="Stack">
        {project.stack.map((s) => (
          <Chip key={s}>{s}</Chip>
        ))}
      </ul>
    </motion.article>
  )
}

import { AnimatePresence, motion } from 'framer-motion'
import { useId } from 'react'
import { useHoverReveal } from '../../hooks/useHoverReveal'
import type { AboutFact } from '../../models/types'
import Icon from '../ui/Icon'

/** About-section tile. Tiles with details behave like buttons that reveal a card of key points. */
export default function FactTile({ fact }: { fact: AboutFact }) {
  const { open, wrapperProps, triggerProps } = useHoverReveal<HTMLDivElement>()
  const panelId = useId()
  const interactive = Boolean(fact.details?.length)

  const body = (
    <>
      <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-2xl transition-colors ${open ? 'bg-pink text-white' : 'bg-pink/10 text-pink'}`}>
        <Icon name={fact.icon} className="h-5 w-5" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-[13px] text-muted">{fact.label}</span>
        <span className="mt-0.5 block font-display text-[21px] leading-snug text-ink">{fact.value}</span>
        {fact.sub && <span className="mt-1 block text-[13px] text-muted">{fact.sub}</span>}
      </span>
      {interactive && (
        <motion.span animate={{ rotate: open ? 180 : 0 }} className="mt-1 text-pink" aria-hidden="true">
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2"><path d="m6 9 6 6 6-6" /></svg>
        </motion.span>
      )}
    </>
  )

  const tileClass = 'card flex h-full w-full items-start gap-4 p-5 text-left transition-colors sm:p-6'

  if (!interactive) return <div className={tileClass}>{body}</div>

  return (
    <div {...wrapperProps} className={`relative h-full ${open ? 'z-30' : 'z-0'}`}>
      <button type="button" {...triggerProps} aria-controls={panelId} className={`${tileClass} cursor-pointer ${open ? 'border-pink/60' : 'hover:border-pink/40'}`}>
        {body}
        <span className="sr-only">{open ? '(details shown)' : '(show details)'}</span>
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            id={panelId}
            role="region"
            aria-label={`${fact.label} details`}
            initial={{ opacity: 0, y: -6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.98 }}
            transition={{ duration: 0.18 }}
            className="absolute inset-x-0 top-[calc(100%+8px)] rounded-2xl border border-pink/40 bg-surface p-5 shadow-[0_24px_60px_-20px_rgba(18,16,20,.3)]"
          >
            <ul className="space-y-3">
              {fact.details!.map((d) => (
                <li key={d.title + (d.meta ?? '')} className="flex gap-3">
                  <span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-pink" aria-hidden="true" />
                  <span className="min-w-0">
                    <span className="block font-semibold text-ink">{d.title}</span>
                    {d.meta && <span className="block text-[13px] font-semibold text-ink">{d.meta}</span>}
                    {d.text && <span className="mt-1 block text-[14px] text-muted">{d.text}</span>}
                  </span>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

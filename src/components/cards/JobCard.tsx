import { AnimatePresence, motion } from 'framer-motion'
import { spotlightHandlers } from '../../hooks/useSpotlight'
import type { ExperienceItem } from '../../models/types'
import Chip from '../ui/Chip'

interface JobCardProps {
  job: ExperienceItem
  expanded: boolean
  onToggle: () => void
  panelId: string
}

/** Expandable role card for the experience timeline. */
export default function JobCard({ job, expanded, onToggle, panelId }: JobCardProps) {
  return (
    <article className="card spotlight overflow-hidden transition-colors hover:border-pink/40" {...spotlightHandlers()}>
      <button type="button" onClick={onToggle} aria-expanded={expanded} aria-controls={panelId} className="relative flex w-full items-start justify-between gap-4 p-6 text-left sm:p-7">
        <div>
          <p className="mb-1 text-[14px] text-muted sm:hidden">
            {job.start} to {job.end}
          </p>
          <h3 className="font-display text-[24px] leading-tight text-ink sm:text-[28px]">{job.role}</h3>
          <p className="mt-1 text-[16px]">
            <span className="font-semibold text-ink">{job.company}</span>
            <span className="text-muted"> · {job.location} · {job.duration}</span>
          </p>
          <p className="mt-3 max-w-2xl text-muted">{job.summary}</p>
          {job.current && (
            <span className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-pink-soft px-3 py-1 text-[13px] font-semibold text-pink-deep">Current role</span>
          )}
        </div>
        <motion.span
          animate={{ rotate: expanded ? 45 : 0 }}
          className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-line text-[22px] leading-none text-pink"
          aria-hidden="true"
        >
          +
        </motion.span>
        <span className="sr-only">{expanded ? 'Hide details' : 'Show details'}</span>
      </button>

      <AnimatePresence initial={false}>
        {expanded && (
          <motion.div
            id={panelId}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="border-t border-line px-6 pb-7 pt-5 sm:px-7">
              <ul className="space-y-3">
                {job.points.map((p) => (
                  <li key={p} className="flex gap-3 text-[16px] text-ink">
                    <span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-pink" aria-hidden="true" />
                    {p}
                  </li>
                ))}
              </ul>
              <ul className="mt-6 flex flex-wrap gap-2" aria-label="Tools used">
                {job.tools.map((t) => (
                  <Chip key={t}>{t}</Chip>
                ))}
              </ul>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </article>
  )
}

import type { ReactNode } from 'react'
import Reveal from './Reveal'

/** Section title with a small "test status" label, e.g. "About · passed". */
export default function SectionHeading({ label, title, children }: { label: string; title: ReactNode; children?: ReactNode }) {
  return (
    <Reveal className="mb-12 max-w-3xl sm:mb-16">
      <p className="eyebrow mb-4 inline-flex items-center gap-2.5">
        <span className="grid h-5 w-5 place-items-center rounded-full bg-pink-soft text-pink-deep">
          <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="3" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
        </span>
        {label}
      </p>
      <h2 className="font-display text-[34px] leading-[1.1] font-medium tracking-[-0.01em] text-ink sm:text-[48px]">{title}</h2>
      {children && <p className="mt-5 max-w-2xl text-[17px] text-muted">{children}</p>}
    </Reveal>
  )
}

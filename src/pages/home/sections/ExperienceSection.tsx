import { motion, useScroll, useSpring } from 'framer-motion'
import { useRef } from 'react'
import JobCard from '../../../components/cards/JobCard'
import { useToggleSet } from '../../../hooks/useToggleSet'
import { portfolioService } from '../../../services/portfolioService'
import Reveal from '../../../components/ui/Reveal'
import SectionHeading from '../../../components/ui/SectionHeading'

export default function ExperienceSection() {
  const jobs = portfolioService.getExperience()
  const ref = useRef<HTMLOListElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 70%', 'end 60%'] })
  const fill = useSpring(scrollYProgress, { stiffness: 100, damping: 24 })
  const open = useToggleSet<number>([0])

  return (
    <section id="experience" className="section">
      <div className="container-x">
        <SectionHeading label="Professional experience" title={<>From first test case <span className="text-rose">to leading QA strategy.</span></>}>
          Five chapters since 2019, across Jordan and a remote role for a US company. Open any role for the full detail.
        </SectionHeading>

        <ol ref={ref} className="relative ml-3 sm:ml-[190px]">
          {/* timeline rail + scroll-driven progress */}
          <span className="absolute left-0 top-2 bottom-2 w-[2px] -translate-x-1/2 rounded-full bg-pink-soft" aria-hidden="true" />
          <motion.span style={{ scaleY: fill }} className="absolute left-0 top-2 bottom-2 w-[3px] -translate-x-1/2 origin-top rounded-full bg-gradient-to-b from-pink-deep via-pink to-rose shadow-[0_0_10px_rgba(181,87,122,.45)]" aria-hidden="true" />

          {jobs.map((job, i) => (
            <li key={job.company + job.role} className="relative pb-8 pl-8 last:pb-0 sm:pl-12">
              {/* node */}
              <span
                className={`absolute left-0 top-7 grid h-5 w-5 -translate-x-1/2 place-items-center rounded-full border-2 ${
                  job.current ? 'border-pink bg-pink' : 'border-pink/60 bg-paper'
                }`}
                aria-hidden="true"
              >
                <span className={`h-2 w-2 rounded-full ${job.current ? 'animate-pulse bg-white' : 'bg-pink'}`} />
              </span>
              {/* date column on wide screens */}
              <div className="absolute right-[calc(100%+28px)] top-6 hidden w-[160px] text-right sm:block">
                <p className="font-display text-[18px] text-ink">{job.start}</p>
                <p className="text-[14px] text-muted">to {job.end}</p>
              </div>

              <Reveal delay={0.05}>
                <JobCard job={job} expanded={open.has(i)} onToggle={() => open.toggle(i)} panelId={`job-panel-${i}`} />
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

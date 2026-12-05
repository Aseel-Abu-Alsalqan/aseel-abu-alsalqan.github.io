import { motion, useReducedMotion } from 'framer-motion'
import type { MouseEvent } from 'react'
import InteractiveStage from '../../../components/hero/InteractiveStage'
import Chip from '../../../components/ui/Chip'
import Icon from '../../../components/ui/Icon'
import { useMood } from '../../../hooks/useMood'
import { navigationService } from '../../../services/navigationService'
import { portfolioService } from '../../../services/portfolioService'

const ease = [0.22, 1, 0.36, 1] as const

export default function HeroSection() {
  const profile = portfolioService.getProfile()
  const hero = portfolioService.getHeroContent()
  const reduce = useReducedMotion()
  const { setHover } = useMood()

  const go = (id: string) => (e: MouseEvent) => {
    e.preventDefault()
    navigationService.scrollTo(id)
  }
  // hovering either call-to-action makes her wave
  const hoverProps = {
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    onFocus: () => setHover(true),
    onBlur: () => setHover(false),
  }
  const enter = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 30 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, delay, ease },
  })

  return (
    <section id="top" className="bg-atmosphere relative isolate overflow-hidden pt-[68px]">
      <div className="dot-grid pointer-events-none absolute inset-0 -z-10" aria-hidden="true" />
      <div className="container-x grid min-h-[calc(100svh-68px)] items-center gap-x-10 gap-y-6 py-10 lg:grid-cols-[1.05fr_1fr] lg:grid-rows-[auto_auto] lg:py-16">
        {/* name + title */}
        <motion.div className="lg:col-start-1 lg:row-start-1 lg:self-end" {...enter(0)}>
          <h1 className="font-display text-[clamp(56px,9.5vw,112px)] leading-[0.95] font-semibold tracking-[-0.015em] text-ink">
            {profile.name.split(' ')[0]}
            <br />
            <span className="font-medium text-rose">{profile.name.split(' ').slice(1).join(' ')}</span>
          </h1>
          <p className="eyebrow mt-6 flex flex-wrap items-center gap-x-3 gap-y-1">
            <span>{profile.title}</span>
            <span className="h-1 w-1 rounded-full bg-rose" aria-hidden="true" />
            <span className="text-muted">{profile.subtitle}</span>
          </p>
        </motion.div>

        {/* interactive character */}
        <motion.div
          className="relative mx-auto w-full max-w-[520px] lg:col-start-2 lg:row-span-2 lg:row-start-1"
          initial={reduce ? false : { opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.15, ease }}
        >
          <InteractiveStage />
        </motion.div>

        {/* intro + calls to action */}
        <motion.div className="lg:col-start-1 lg:row-start-2 lg:self-start" {...enter(0.25)}>
          <p className="max-w-[540px] text-[17px] text-muted">{profile.intro}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#experience" onClick={go('experience')} {...hoverProps} className="btn-primary group">
              Explore my work
              <Icon name="arrow" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a href="#contact" onClick={go('contact')} {...hoverProps} className="btn-ghost">
              Contact me
            </a>
          </div>
          <ul className="mt-10 flex flex-wrap gap-2" aria-label="Core tools">
            {hero.coreTools.map((t) => (
              <Chip key={t} as="li">{t}</Chip>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  )
}

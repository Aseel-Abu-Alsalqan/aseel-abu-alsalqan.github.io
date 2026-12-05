import { AnimatePresence, motion } from 'framer-motion'
import { useState } from 'react'
import CheckBadge from '../../../components/ui/CheckBadge'
import Reveal from '../../../components/ui/Reveal'
import SectionHeading from '../../../components/ui/SectionHeading'
import { portfolioService } from '../../../services/portfolioService'

export default function SkillsSection() {
  const groups = portfolioService.getSkillGroups()
  const types = portfolioService.getTestingTypes()
  const [activeId, setActiveId] = useState(groups[0].id)
  const active = groups.find((g) => g.id === activeId) ?? groups[0]

  return (
    <section id="skills" className="section border-y border-line bg-blush/60">
      <div className="container-x">
        <SectionHeading label="Technical skills" title={<>The toolkit behind <span className="text-rose">every passing build.</span></>}>
          Tools and technologies I have used across my roles, grouped by what they help me test.
        </SectionHeading>

        <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
          {/* group buttons: a 2-column grid */}
          <Reveal>
            <div className="grid grid-cols-2 gap-3" role="tablist" aria-label="Skill groups">
              {groups.map((g) => {
                const on = g.id === activeId
                return (
                  <button
                    key={g.id}
                    role="tab"
                    id={`tab-${g.id}`}
                    aria-selected={on}
                    aria-controls="skill-panel"
                    onClick={() => setActiveId(g.id)}
                    className={`relative flex min-h-[76px] flex-col justify-between gap-2 rounded-2xl border p-4 text-left transition-colors ${
                      on ? 'border-pink text-white' : 'border-line bg-white text-ink hover:border-pink/50 hover:text-pink'
                    }`}
                  >
                    {on && <motion.span layoutId="skill-pill" className="absolute inset-0 rounded-2xl bg-pink" transition={{ type: 'spring', stiffness: 360, damping: 32 }} />}
                    <span className="relative text-[15px] leading-snug font-semibold">{g.name}</span>
                    <span className={`relative text-[13px] ${on ? 'text-white/85' : 'text-muted'}`}>{g.items.length} tools</span>
                  </button>
                )
              })}
            </div>
          </Reveal>

          {/* tools of the selected group, beside the buttons */}
          <Reveal delay={0.1} className="card p-6 sm:p-8 lg:sticky lg:top-24">
            <div id="skill-panel" role="tabpanel" aria-labelledby={`tab-${active.id}`}>
              <AnimatePresence mode="wait">
                <motion.div key={active.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.25 }}>
                  <h3 className="font-display text-[28px] text-ink">{active.name}</h3>
                  <p className="text-muted">{active.blurb}</p>
                  <ul className="mt-6 flex flex-wrap gap-2.5">
                    {active.items.map((item, i) => (
                      <motion.li
                        key={item}
                        initial={{ opacity: 0, scale: 0.85 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: i * 0.03 }}
                        whileHover={{ y: -3 }}
                        className="chip !border-pink/20 !bg-white !px-4 !py-2 !text-[15px] hover:!border-pink"
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-pink" aria-hidden="true" />
                        {item}
                      </motion.li>
                    ))}
                  </ul>
                </motion.div>
              </AnimatePresence>
            </div>
          </Reveal>
        </div>

        {/* testing types */}
        <Reveal delay={0.1} className="mt-14">
          <h3 className="eyebrow mb-5">Types of testing I perform</h3>
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-7">
            {types.map((t, i) => (
              <motion.li
                key={t}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.04 }}
                className="flex items-center gap-2 rounded-2xl border border-line bg-white px-3 py-3 text-[14px] text-ink"
              >
                <CheckBadge />
                {t}
              </motion.li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}

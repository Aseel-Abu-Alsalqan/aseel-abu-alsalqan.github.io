import StrengthCard from '../../../components/cards/StrengthCard'
import { portfolioService } from '../../../services/portfolioService'
import Reveal from '../../../components/ui/Reveal'
import SectionHeading from '../../../components/ui/SectionHeading'

export default function StrengthsSection() {
  const items = portfolioService.getStrengths()
  return (
    <section id="strengths" className="section">
      <div className="container-x">
        <SectionHeading label="What I bring" title={<>Six things your team <span className="text-rose">can count on.</span></>}>
          Each strength is backed by the roles where I practised it.
        </SectionHeading>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((s, i) => (
            <Reveal key={s.title} delay={(i % 3) * 0.08}>
              <StrengthCard strength={s} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

import FactTile from '../../../components/cards/FactTile'
import Reveal from '../../../components/ui/Reveal'
import SectionHeading from '../../../components/ui/SectionHeading'
import { portfolioService } from '../../../services/portfolioService'

export default function AboutSection() {
  const facts = portfolioService.getAboutFacts()
  return (
    <section id="about" className="section">
      <div className="container-x">
        <SectionHeading label="About me" title={<>Quality is a habit, <span className="text-rose">not a phase.</span></>}>
          Hover or tap a card to see the details.
        </SectionHeading>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {facts.map((f, i) => (
            <li key={f.id} className="relative hover:z-20 focus-within:z-20">
              <Reveal delay={(i % 3) * 0.06} className="h-full">
                <FactTile fact={f} />
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

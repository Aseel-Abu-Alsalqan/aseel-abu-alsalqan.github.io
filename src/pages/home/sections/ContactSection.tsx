import ContactCard from '../../../components/cards/ContactCard'
import CvCard from '../../../components/cards/CvCard'
import CvViewer from '../../../components/cv/CvViewer'
import { useModal } from '../../../hooks/useModal'
import { contactService } from '../../../services/contactService'
import { portfolioService } from '../../../services/portfolioService'
import Icon from '../../../components/ui/Icon'
import Reveal from '../../../components/ui/Reveal'

export default function ContactSection() {
  const channels = contactService.getChannels()
  const cv = useModal()
  const profile = portfolioService.getProfile()

  return (
    <section id="contact" className="section overflow-hidden">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(700px_400px_at_50%_100%,rgba(217,54,112,.08),transparent_70%)]" aria-hidden="true" />
      <div className="container-x">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="eyebrow mb-4">Contact</p>
          <h2 className="font-display text-[40px] leading-[1.05] font-medium sm:text-[64px]">
            Let's ship something <span className="text-rose">you can trust.</span>
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-[17px] text-muted">
            {profile.availability}
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a href={`mailto:${profile.email}`} className="btn-primary">
              <Icon name="mail" className="h-4 w-4" /> Email me
            </a>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="btn-ghost">
              <Icon name="linkedin" className="h-4 w-4" /> LinkedIn
            </a>
            <button type="button" onClick={cv.show} className="btn-ghost">
              <Icon name="file" className="h-4 w-4" /> Review my CV
            </button>
          </div>
        </Reveal>

        <div className="mx-auto mt-14 grid max-w-5xl gap-4 sm:grid-cols-2">
          {channels.map((c, i) => (
            <Reveal key={c.id} delay={i * 0.06} className="h-full">
              <ContactCard channel={c} />
            </Reveal>
          ))}
          <Reveal delay={channels.length * 0.06} className="h-full">
            <CvCard onReview={cv.show} />
          </Reveal>
        </div>
        <CvViewer open={cv.open} onClose={cv.hide} />
      </div>
    </section>
  )
}

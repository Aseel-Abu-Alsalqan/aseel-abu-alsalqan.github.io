import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useRef } from 'react'
import { portfolioService } from '../../services/portfolioService'
import Icon from '../ui/Icon'

interface CvViewerProps {
  open: boolean
  onClose: () => void
}

/** Full CV rendered as a readable document in a dialog, with a PDF download when hosted. */
export default function CvViewer({ open, onClose }: CvViewerProps) {
  const p = portfolioService.getProfile()
  const jobs = portfolioService.getExperience()
  const education = portfolioService.getEducation()
  const cert = portfolioService.getCertification()
  const languages = portfolioService.getLanguages()
  const groups = portfolioService.getSkillGroups()
  const cvUrl = portfolioService.getCvUrl()
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (open) closeRef.current?.focus()
  }, [open])

  return (
    <AnimatePresence>
      {open && (
        <motion.div className="fixed inset-0 z-[70] flex items-stretch justify-center p-0 sm:p-6" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <div className="absolute inset-0 bg-ink/40 backdrop-blur-sm" onClick={onClose} aria-hidden="true" />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="cv-title"
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 30, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 260, damping: 28 }}
            className="relative flex w-full max-w-[860px] flex-col overflow-hidden bg-blush sm:rounded-3xl sm:border sm:border-line"
          >
            {/* toolbar */}
            <div className="flex items-center justify-between gap-3 border-b border-line px-5 py-3 sm:px-7">
              <p className="font-semibold text-ink">Curriculum vitae</p>
              <div className="flex items-center gap-2">
                {cvUrl && (
                  <a href={cvUrl} {...portfolioService.getCvDownloadProps()} className="btn-primary !min-h-10 !px-4 !py-2 !text-[14px]">
                    <Icon name="download" className="h-4 w-4" /> Download PDF
                  </a>
                )}
                <button ref={closeRef} type="button" onClick={onClose} className="grid h-11 w-11 place-items-center rounded-full border border-line hover:border-pink" aria-label="Close CV">
                  <Icon name="close" />
                </button>
              </div>
            </div>

            {/* document */}
            <div className="overflow-y-auto px-5 py-8 sm:px-10">
              <article className="mx-auto max-w-[700px] rounded-2xl border border-line bg-white p-6 text-ink shadow-[0_20px_50px_-25px_rgba(18,16,20,.35)] sm:p-10">
                <header className="border-b border-ink/15 pb-5 text-center">
                  <h2 id="cv-title" className="font-display text-[30px] leading-tight sm:text-[36px]">{p.fullName}</h2>
                  <p className="mt-1 font-semibold">Software Engineer · Quality Engineer</p>
                  <p className="mt-2 text-[14px] text-ink [overflow-wrap:anywhere]">
                    {p.location} · {p.email} · {p.phone} · {p.linkedinLabel}
                  </p>
                </header>

                <CvBlock title="Professional summary">
                  <p>{p.summary}</p>
                </CvBlock>

                <CvBlock title="Professional experience">
                  <div className="space-y-5">
                    {jobs.map((j) => (
                      <div key={j.company + j.role}>
                        <p className="font-semibold">{j.role} · {j.company}</p>
                        <p className="text-[14px] text-ink">{j.location} · {j.start} – {j.end}</p>
                        <ul className="mt-2 list-disc space-y-1 pl-5 text-[15px]">
                          {j.points.map((pt) => <li key={pt}>{pt}</li>)}
                        </ul>
                      </div>
                    ))}
                  </div>
                </CvBlock>

                <CvBlock title="Education">
                  {education.map((e) => (
                    <p key={e.title} className="mb-2"><span className="font-semibold">{e.title}</span> · {e.place} · {e.where} · {e.year}</p>
                  ))}
                  <p className="text-[15px] text-ink">
                    Graduation project: a collaboration with Green Circle Company on the "Sinnara" phishing-awareness project (phishing detection tool, KPI indicator and learning management system).
                  </p>
                </CvBlock>

                <CvBlock title="Certifications">
                  <p className="font-semibold">{cert.title} · {cert.issuer} · {cert.year}</p>
                  <p className="text-[15px]">{cert.description}</p>
                </CvBlock>

                <CvBlock title="Languages">
                  <p>{languages.map((l) => `${l.name}: ${l.level}`).join(' · ')}</p>
                </CvBlock>

                <CvBlock title="Skills and technical proficiencies">
                  <ul className="space-y-1.5 text-[15px]">
                    {groups.map((g) => (
                      <li key={g.id}><span className="font-semibold">{g.name}:</span> {g.items.join(', ')}</li>
                    ))}
                  </ul>
                </CvBlock>
              </article>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

function CvBlock({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-6">
      <h3 className="mb-2 border-b border-ink/15 pb-1 text-[15px] font-bold text-pink-deep">{title}</h3>
      <div className="text-[15px] leading-relaxed">{children}</div>
    </section>
  )
}

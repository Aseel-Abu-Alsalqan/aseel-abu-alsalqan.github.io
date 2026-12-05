// Portfolio service: the single gateway to CV content.
// Components and hooks ask this service for data, so the source (static model today,
// a CMS or API tomorrow) can change without touching the UI.
import {
  certification,
  education,
  experience,
  heroContent,
  languages,
  profile,
  projects,
  skillGroups,
  strengths,
  testingTypes,
} from '../models/cvData'
import { cvDownloadName, cvPdfPath } from '../models/siteConfig'
import type { AboutFact, ExperienceItem } from '../models/types'
import { formatDuration } from '../utils/date'

export const portfolioService = {
  getProfile: () => profile,
  getEducation: () => education,
  getCertification: () => certification,
  getLanguages: () => languages,
  getHeroContent: () => heroContent,
  getSkillGroups: () => skillGroups,
  getTestingTypes: () => testingTypes,
  getProjects: () => projects,
  getStrengths: () => strengths,

  /** Experience with derived duration labels, newest first (as ordered in the CV). */
  getExperience(now: Date = new Date()): ExperienceItem[] {
    return experience.map((job) => ({ ...job, duration: formatDuration(job.start, job.end, now) }))
  },

  /** Tiles for the About section. Companies, degree and certification carry hover details. */
  getAboutFacts(): AboutFact[] {
    const jobs = experience
    const companies = jobs.filter((j) => j.role !== 'Intern').length
    const degree = education[0]
    return [
      { id: 'since', label: 'In quality engineering since', value: '2019', icon: 'clock' },
      {
        id: 'companies',
        label: 'Companies',
        value: `${companies} + internship`,
        icon: 'building',
        details: jobs.map((j) => ({ title: j.company, meta: `${j.start} – ${j.end}`, text: j.role })),
      },
      {
        id: 'degree',
        label: 'Degree',
        value: 'B.Sc. Software Engineering',
        icon: 'cap',
        details: [{ title: degree.place }],
      },
      {
        id: 'certification',
        label: 'Certification',
        value: certification.title,
        icon: 'award',
        details: [{ title: certification.title, meta: `${certification.issuer} · ${certification.year}`, text: certification.description }],
      },
      {
        id: 'languages',
        label: 'Languages',
        value: languages.map((l) => l.name).join(' & '),
        sub: languages.map((l) => `${l.name}: ${l.level.toLowerCase()}`).join(' · '),
        icon: 'globe',
      },
      { id: 'location', label: 'Based in', value: profile.location, icon: 'location' },
    ]
  },

  /** URL of the CV PDF, or null when the build hides it (VITE_HIDE_CV=1). */
  getCvUrl: (): string | null => (import.meta.env.VITE_HIDE_CV === '1' ? null : cvPdfPath),
  getCvDownloadName: () => cvDownloadName,
  /**
   * Link attributes for the CV download. Sandboxed previews block <a download>, so a build with
   * VITE_CV_OPEN_IN_TAB=1 opens the PDF in a new tab instead (the browser offers to save it there).
   */
  getCvDownloadProps: (): { download?: string; target?: string; rel?: string } =>
    import.meta.env.VITE_CV_OPEN_IN_TAB === '1' ? { target: '_blank', rel: 'noopener' } : { download: cvDownloadName },
}

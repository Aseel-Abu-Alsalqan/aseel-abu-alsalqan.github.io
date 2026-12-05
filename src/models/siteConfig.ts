import type { NavSection } from './types'

/** Sections shown in the navigation, in page order. Ids match section element ids. */
export const navSections: NavSection[] = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'strengths', label: 'What I bring' },
  { id: 'contact', label: 'Contact' },
]

/** CV PDF served from /public. */
export const cvPdfPath = './Aseel_Ibrahim_CV.pdf'
export const cvDownloadName = 'Aseel_Ibrahim_CV.pdf'

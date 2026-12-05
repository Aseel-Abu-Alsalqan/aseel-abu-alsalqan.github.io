// Domain models: the shapes of every piece of portfolio content.
// Keep this file free of data and logic so it can be shared by services, hooks and components.

export interface Profile {
  name: string
  fullName: string
  title: string
  subtitle: string
  location: string
  email: string
  phone: string
  phoneHref: string
  linkedin: string
  linkedinLabel: string
  intro: string
  /** Professional summary from the CV (shown in the CV viewer). */
  summary: string
  availability: string
}

/** One line inside a fact's hover card. */
export interface FactDetail {
  title: string
  meta?: string
  text?: string
}

export type FactIcon = 'clock' | 'building' | 'cap' | 'award' | 'globe' | 'location'

/** A tile in the About section; tiles with details reveal them on hover / tap. */
export interface AboutFact {
  id: string
  label: string
  value: string
  sub?: string
  icon: FactIcon
  details?: FactDetail[]
}

export interface Education {
  title: string
  place: string
  where: string
  year: string
}

export interface Certification {
  title: string
  issuer: string
  year: string
  description: string
}

export interface Language {
  name: string
  level: string
}

/** "Mon YYYY" (e.g. "Dec 2025") or "Present". */
export type MonthLabel = string

export interface Job {
  role: string
  company: string
  location: string
  start: MonthLabel
  end: MonthLabel
  current?: boolean
  summary: string
  points: string[]
  tools: string[]
}

/** A job enriched by the service layer with derived fields. */
export interface ExperienceItem extends Job {
  duration: string
}

export interface SkillGroup {
  id: string
  name: string
  blurb: string
  items: string[]
}

export interface Project {
  title: string
  context: string
  description: string
  highlights: string[]
  stack: string[]
}

export type StrengthIcon = 'strategy' | 'automation' | 'devices' | 'data' | 'people' | 'lead'

export interface Strength {
  title: string
  text: string
  evidence: string
  icon: StrengthIcon
}

export type ContactChannelId = 'email' | 'phone' | 'linkedin'

export interface ContactChannel {
  id: ContactChannelId
  label: string
  value: string
  href?: string
  external?: boolean
  copyable?: boolean
}

export interface NavSection {
  id: string
  label: string
}

/**
 * Character states in the interactive hero:
 * working = the intro (headphones on, then off), idle = following the pointer,
 * wave = saying hi, happy = waving at a hovered call-to-action.
 */
export type Mood = 'working' | 'idle' | 'wave' | 'happy'

export interface HeroContent {
  coreTools: string[]
}

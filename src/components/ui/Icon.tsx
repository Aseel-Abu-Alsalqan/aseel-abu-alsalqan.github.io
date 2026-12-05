import { iconPaths, type IconName } from '../../assets/icons/iconPaths'

interface IconProps {
  name: IconName
  className?: string
}

/** Decorative stroke icon; pair it with visible text or an aria-label on the parent. */
export default function Icon({ name, className = 'h-5 w-5' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d={iconPaths[name]} />
    </svg>
  )
}

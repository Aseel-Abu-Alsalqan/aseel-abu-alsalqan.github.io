import type { ReactNode } from 'react'

interface ChipProps {
  children: ReactNode
  as?: 'li' | 'span'
  className?: string
}

/** Small rounded tag for tools and technologies. */
export default function Chip({ children, as: Tag = 'li', className = '' }: ChipProps) {
  return <Tag className={`chip ${className}`}>{children}</Tag>
}

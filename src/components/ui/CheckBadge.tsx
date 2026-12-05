/** Mint "test passed" tick used across the site. */
export default function CheckBadge({ size = 'md' }: { size?: 'sm' | 'md' }) {
  const box = size === 'sm' ? 'h-4 w-4' : 'h-5 w-5'
  const tick = size === 'sm' ? 'h-3 w-3' : 'h-3.5 w-3.5'
  return (
    <span className={`grid ${box} shrink-0 place-items-center rounded-full bg-pink-soft text-pink-deep`} aria-hidden="true">
      <svg viewBox="0 0 24 24" className={tick} fill="none" stroke="currentColor" strokeWidth="3"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
    </span>
  )
}

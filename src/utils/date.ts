const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

/** "Dec 2025" -> absolute month index; "Present" -> current month. Returns NaN for bad input. */
export function toMonthIndex(label: string, now: Date = new Date()): number {
  if (label.trim().toLowerCase() === 'present') return now.getFullYear() * 12 + now.getMonth()
  const [m, y] = label.trim().split(/\s+/)
  const month = MONTHS.indexOf(m)
  const year = Number(y)
  if (month < 0 || !Number.isFinite(year)) return Number.NaN
  return year * 12 + month
}

/** Inclusive duration between two month labels, e.g. "3 yrs 2 mos". */
export function formatDuration(start: string, end: string, now: Date = new Date()): string {
  const months = toMonthIndex(end, now) - toMonthIndex(start, now) + 1
  if (!Number.isFinite(months) || months < 1) return ''
  const y = Math.floor(months / 12)
  const m = months % 12
  const yPart = y ? `${y} yr${y > 1 ? 's' : ''}` : ''
  const mPart = m ? `${m} mo${m > 1 ? 's' : ''}` : ''
  return [yPart, mPart].filter(Boolean).join(' ')
}

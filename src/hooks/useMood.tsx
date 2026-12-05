import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import type { Mood } from '../models/types'

export type { Mood }

interface MoodCtx {
  mood: Mood
  /** Set a mood; if `ms` is given it returns to `idle` afterwards. */
  react: (mood: Mood, ms?: number) => void
  /** Hovering a hero call-to-action makes her wave; leaving returns to idle. */
  setHover: (on: boolean) => void
}

/**
 * Mood timeline on load. The character runs its own intro (headphones on, looking around, then taking
 * them off once and waving); moods only tell it when the visitor interacts (wave / happy).
 */
const INTRO: { mood: Mood; at: number }[] = [
  { mood: 'working', at: 0 },
  { mood: 'idle', at: 2500 },
]

const Ctx = createContext<MoodCtx | null>(null)

export function MoodProvider({ children }: { children: ReactNode }) {
  const [mood, setMood] = useState<Mood>('working')
  const timers = useRef<number[]>([])

  const clear = () => {
    timers.current.forEach((t) => window.clearTimeout(t))
    timers.current = []
  }

  const react = useCallback((m: Mood, ms?: number) => {
    clear()
    setMood(m)
    if (ms) timers.current.push(window.setTimeout(() => setMood('idle'), ms))
  }, [])

  // play the intro once; any interaction cancels the rest of it
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) {
      setMood('idle')
      return
    }
    timers.current = INTRO.map(({ mood: m, at }) => window.setTimeout(() => setMood(m), at))
    return clear
  }, [])

  const setHover = useCallback((on: boolean) => react(on ? 'happy' : 'idle'), [react])

  const value = useMemo(() => ({ mood, react, setHover }), [mood, react, setHover])
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export function useMood() {
  const v = useContext(Ctx)
  if (!v) throw new Error('useMood must be used inside MoodProvider')
  return v
}

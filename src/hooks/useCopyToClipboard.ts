import { useCallback, useEffect, useRef, useState } from 'react'
import { contactService } from '../services/contactService'

export type CopyState = 'idle' | 'copied' | 'failed'

/** Copy with a short-lived status for UI feedback. */
export function useCopyToClipboard(resetMs = 1800) {
  const [state, setState] = useState<CopyState>('idle')
  const timer = useRef<number | undefined>(undefined)
  useEffect(() => () => window.clearTimeout(timer.current), [])

  const copy = useCallback(
    async (text: string) => {
      const ok = await contactService.copy(text)
      setState(ok ? 'copied' : 'failed')
      window.clearTimeout(timer.current)
      timer.current = window.setTimeout(() => setState('idle'), resetMs)
    },
    [resetMs],
  )
  return { state, copy }
}

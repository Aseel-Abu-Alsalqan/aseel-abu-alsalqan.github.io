import { useCallback, useState } from 'react'

/** A set of open/closed keys (e.g. expanded accordion items). */
export function useToggleSet<T>(initial: T[] = []) {
  const [set, setSet] = useState<Set<T>>(() => new Set(initial))
  const toggle = useCallback((key: T) => {
    setSet((prev) => {
      const next = new Set(prev)
      if (next.has(key)) next.delete(key)
      else next.add(key)
      return next
    })
  }, [])
  const has = useCallback((key: T) => set.has(key), [set])
  return { has, toggle }
}

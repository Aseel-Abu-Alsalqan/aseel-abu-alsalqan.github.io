import { useCallback, useEffect, useRef, useState, type PointerEvent } from 'react'

/**
 * Open on mouse hover or keyboard focus, toggle on tap/click, close on Escape or an outside tap.
 * Returns props for the trigger and a ref for the wrapper.
 */
export function useHoverReveal<T extends HTMLElement>() {
  const [open, setOpen] = useState(false)
  const ref = useRef<T>(null)

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    const onDown = (e: globalThis.PointerEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    window.addEventListener('pointerdown', onDown)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('pointerdown', onDown)
    }
  }, [open])

  const isMouse = (e: PointerEvent) => e.pointerType === 'mouse'
  const wrapperProps = {
    ref,
    onPointerEnter: useCallback((e: PointerEvent) => isMouse(e) && setOpen(true), []),
    onPointerLeave: useCallback((e: PointerEvent) => isMouse(e) && setOpen(false), []),
  }
  const triggerProps = {
    'aria-expanded': open,
    onClick: useCallback(() => setOpen((v) => !v), []),
    onFocus: useCallback(() => setOpen(true), []),
    onBlur: useCallback((e: React.FocusEvent) => {
      if (!ref.current?.contains(e.relatedTarget as Node)) setOpen(false)
    }, []),
  }
  return { open, wrapperProps, triggerProps }
}

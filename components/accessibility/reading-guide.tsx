'use client'

import { useEffect, useState } from 'react'

/**
 * Reading guide: dims the page above and below a clear band that follows the
 * pointer, or the focused element for keyboard users. Helps readers with
 * dyslexia, ADHD or visual stress keep their place. Click-through by design.
 */
export function ReadingGuide() {
  const [y, setY] = useState<number | null>(null)

  useEffect(() => {
    let frame = 0
    const move = (next: number) => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => setY(next))
    }
    const onPointer = (e: PointerEvent) => move(e.clientY)
    const onFocus = (e: FocusEvent) => {
      const el = e.target as HTMLElement | null
      if (!el?.getBoundingClientRect) return
      const r = el.getBoundingClientRect()
      move(r.top + r.height / 2)
    }
    window.addEventListener('pointermove', onPointer, { passive: true })
    document.addEventListener('focusin', onFocus)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('pointermove', onPointer)
      document.removeEventListener('focusin', onFocus)
    }
  }, [])

  if (y === null) return null

  // About three lines of body text at the current text size.
  const half = parseFloat(getComputedStyle(document.documentElement).fontSize) * 2.6

  return (
    <div aria-hidden>
      <div className="a11y-reading-mask" style={{ top: 0, height: Math.max(0, y - half) }} />
      <div className="a11y-reading-edge" style={{ top: Math.max(0, y - half) }} />
      <div className="a11y-reading-edge" style={{ top: y + half }} />
      <div className="a11y-reading-mask" style={{ top: y + half, bottom: 0 }} />
    </div>
  )
}

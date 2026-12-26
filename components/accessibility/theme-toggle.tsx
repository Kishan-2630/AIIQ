'use client'

import { useEffect, useState } from 'react'
import { Moon, Sun } from 'lucide-react'
import { useA11y, resolveDark } from '@/lib/a11y-store'
import { cn } from '@/lib/utils'

/** One-click light/dark switch for the top bar. "Match device" lives in the full settings. */
export function ThemeToggle({ className }: { className?: string }) {
  const theme = useA11y((s) => s.theme)
  const set = useA11y((s) => s.set)
  // Saved settings are only known in the browser, so the first render matches the server.
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])
  const dark = mounted && resolveDark(theme)

  return (
    <button
      type="button"
      role="switch"
      aria-checked={dark}
      aria-label="Dark theme"
      title={dark ? 'Switch to light theme' : 'Switch to dark theme'}
      onClick={() => set({ theme: dark ? 'light' : 'dark' })}
      className={cn(
        'theme-toggle inline-flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-xl border border-line-warm bg-white text-ink-secondary transition-colors hover:border-gold-300 hover:text-ink',
        className
      )}
    >
      {dark ? <Sun className="h-4 w-4" aria-hidden /> : <Moon className="h-4 w-4" aria-hidden />}
    </button>
  )
}

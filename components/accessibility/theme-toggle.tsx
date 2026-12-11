'use client'

import { Moon, Sun } from 'lucide-react'
import { useAccessibility } from '@/hooks/useAccessibility'
import { resolveDark } from '@/lib/accessibility'
import { cn } from '@/lib/utils'

/** One-click light/dark switch for the top bar. "Match device" lives in the full settings. */
export function ThemeToggle({ className }: { className?: string }) {
  const theme = useAccessibility((s) => s.theme)
  const hydrated = useAccessibility((s) => s.hydrated)
  const set = useAccessibility((s) => s.set)
  const dark = hydrated && resolveDark(theme)

  return (
    <button
      type="button"
      role="switch"
      aria-checked={dark}
      aria-label="Dark theme"
      title={dark ? 'Switch to light theme' : 'Switch to dark theme'}
      onClick={() => set({ theme: dark ? 'light' : 'dark' })}
      className={cn(
        'inline-flex h-9 w-9 items-center justify-center rounded-xl border border-line-warm bg-white text-ink-secondary transition-colors hover:border-gold-300 hover:text-ink',
        className
      )}
    >
      {dark ? <Sun className="h-4 w-4" aria-hidden /> : <Moon className="h-4 w-4" aria-hidden />}
    </button>
  )
}

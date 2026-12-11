'use client'

import { useEffect, useId, useRef, useState } from 'react'
import Link from 'next/link'
import { Accessibility, X, Volume2, Square, TextSelect, ArrowRight } from 'lucide-react'
import { AccessibilityControls } from './accessibility-controls'
import { useSpeech, speechSupported } from '@/hooks/useSpeech'
import { useAccessibility } from '@/hooks/useAccessibility'
import { changedCount } from '@/lib/accessibility'
import { cn } from '@/lib/utils'

const PAGE_ID = 'a11y-read-page'
const SELECTION_ID = 'a11y-read-selection'

function mainText() {
  const main = document.getElementById('main-content') ?? document.querySelector('main') ?? document.body
  const clone = main.cloneNode(true) as HTMLElement
  clone.querySelectorAll('[aria-hidden="true"], button, nav, svg, script, style').forEach((n) => n.remove())
  return clone.innerText || clone.textContent || ''
}

/**
 * Floating accessibility button on every page: one-tap profiles, quick
 * settings, and "read this page" / "read what I selected". Alt+A opens it
 * from anywhere.
 */
export function AccessibilityButton() {
  const [open, setOpen] = useState(false)
  const [supported, setSupported] = useState(false)
  const panelRef = useRef<HTMLDivElement>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)
  const panelId = useId()
  const titleId = useId()
  const speakingId = useSpeech((s) => s.speakingId)
  const { speak, stop } = useSpeech.getState()
  const a11y = useAccessibility()
  const changed = a11y.hydrated ? changedCount(a11y) : 0

  useEffect(() => { setSupported(speechSupported()) }, [])

  // Alt+A toggles the panel from anywhere (WCAG 2.1.1 Keyboard).
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.altKey && !e.ctrlKey && !e.metaKey && e.key.toLowerCase() === 'a') {
        e.preventDefault()
        setOpen((o) => !o)
      }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { setOpen(false); buttonRef.current?.focus() }
    }
    const onClick = (e: MouseEvent) => {
      const t = e.target as Node
      if (!panelRef.current?.contains(t) && !buttonRef.current?.contains(t)) setOpen(false)
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('mousedown', onClick)
    panelRef.current?.focus()
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('mousedown', onClick)
    }
  }, [open])

  const readingPage = speakingId === PAGE_ID
  const readingSelection = speakingId === SELECTION_ID
  const close = () => { setOpen(false); buttonRef.current?.focus() }

  return (
    <>
      {open && (
        <div
          ref={panelRef}
          id={panelId}
          role="dialog"
          aria-labelledby={titleId}
          tabIndex={-1}
          className="a11y-fab-panel fixed z-[90] left-4 bottom-[9.5rem] lg:bottom-20 flex w-[23rem] max-w-[calc(100vw-2rem)] max-h-[calc(100vh-11rem)] flex-col overflow-hidden rounded-3xl border border-line-card bg-white shadow-pop outline-none animate-slide-up"
        >
          {/* Header */}
          <div className="flex items-center gap-3 border-b border-line-soft bg-gold-50 px-5 py-4">
            <span aria-hidden className="inline-flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-2xl btn-grad shadow-neon-sm">
              <Accessibility className="h-5 w-5" />
            </span>
            <div className="min-w-0 flex-1">
              <h2 id={titleId} className="text-base font-black leading-tight text-ink">Accessibility</h2>
              <p className="text-xs text-ink-muted">Make AIIQ work the way you do</p>
            </div>
            <button
              type="button"
              onClick={close}
              aria-label="Close accessibility options"
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl text-ink-muted hover:bg-black/[0.05] hover:text-ink"
            >
              <X className="h-[1.125rem] w-[1.125rem]" />
            </button>
          </div>

          {/* Body */}
          <div className="flex-1 overflow-y-auto px-5 py-4">
            {supported && (
              <div className="mb-4 grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => (readingPage ? stop() : speak(PAGE_ID, mainText()))}
                  aria-pressed={readingPage}
                  className={cn(
                    'inline-flex items-center justify-center gap-2 rounded-xl px-3 py-2.5 text-xs font-bold transition-colors',
                    readingPage ? 'bg-ink-solid' : 'btn-grad'
                  )}
                >
                  {readingPage ? <Square className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
                  {readingPage ? 'Stop reading' : 'Read this page'}
                </button>
                <button
                  type="button"
                  onMouseDown={(e) => e.preventDefault() /* keep the text selection */}
                  onClick={() => {
                    if (readingSelection) return stop()
                    const sel = window.getSelection()?.toString().trim()
                    if (sel) speak(SELECTION_ID, sel)
                  }}
                  aria-pressed={readingSelection}
                  className={cn(
                    'inline-flex items-center justify-center gap-2 rounded-xl border-2 px-3 py-2.5 text-xs font-bold transition-colors',
                    readingSelection ? 'bg-ink-solid border-transparent' : 'border-line-warm bg-white text-ink hover:border-gold-300'
                  )}
                  title="Highlight some text on the page first"
                >
                  {readingSelection ? <Square className="h-4 w-4" /> : <TextSelect className="h-4 w-4" />}
                  {readingSelection ? 'Stop' : 'Read selection'}
                </button>
              </div>
            )}

            <AccessibilityControls compact />
          </div>

          {/* Footer */}
          <div className="flex items-center justify-between gap-3 border-t border-line-soft px-5 py-3">
            <span className="hidden text-[0.6875rem] text-ink-muted sm:inline">
              Shortcut <kbd className="rounded-md border border-line-warm bg-slate-50 px-1.5 py-0.5 font-sans font-bold text-ink-secondary">Alt</kbd>{' '}
              + <kbd className="rounded-md border border-line-warm bg-slate-50 px-1.5 py-0.5 font-sans font-bold text-ink-secondary">A</kbd>
            </span>
            <Link
              href="/settings?tab=accessibility"
              onClick={() => setOpen(false)}
              className="inline-flex items-center gap-1 text-xs font-bold text-gold-700 hover:underline"
            >
              All settings & explanations <ArrowRight className="h-3.5 w-3.5" aria-hidden />
            </Link>
          </div>
        </div>
      )}

      <button
        ref={buttonRef}
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls={open ? panelId : undefined}
        aria-label={changed ? `Accessibility options, ${changed} on` : 'Accessibility options'}
        aria-keyshortcuts="Alt+A"
        title="Accessibility options (Alt+A)"
        className={cn(
          'a11y-fab fixed z-[90] left-4 bottom-20 lg:bottom-5 inline-flex h-14 w-14 items-center justify-center rounded-full shadow-pop ring-4 ring-white/70 transition-transform hover:scale-105',
          open ? 'bg-ink-solid' : 'btn-grad'
        )}
      >
        {open ? <X className="h-6 w-6" aria-hidden /> : <Accessibility className="h-7 w-7" aria-hidden />}
        {changed > 0 && !open && (
          <span
            aria-hidden
            className="absolute -right-0.5 -top-0.5 inline-flex h-5 min-w-[1.25rem] items-center justify-center rounded-full border-2 border-white bg-ink-solid px-1 text-[0.625rem] font-black"
          >
            {changed}
          </span>
        )}
      </button>
    </>
  )
}

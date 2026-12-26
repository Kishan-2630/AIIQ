'use client'

import { Clock, Eye } from 'lucide-react'
import { useA11y, adjustTimeLimit, TIMER_LABEL, resolveDark } from '@/lib/a11y-store'
import { SpeakButton } from './speak-button'
import { Verdict } from './verdict'
import { cn } from '@/lib/utils'

const QUESTION = 'Which of these web addresses is the real PayPal login page?'
const BASE_SECONDS = 30

/**
 * A sample quiz question that reflects the current settings straight away,
 * so a student can see what a change does before leaving the page.
 */
export function AccessibilityPreview({ className }: { className?: string }) {
  const s = useA11y()
  const seconds = adjustTimeLimit(BASE_SECONDS, s.timerMode)

  const active = [
    s.textScale !== 100 && `${s.textScale}% text`,
    resolveDark(s.theme) && 'Dark theme',
    s.highContrast && 'High contrast',
    s.colourBlind && 'Colour-blind colours',
    s.dyslexia && 'Dyslexia font',
    s.readingGuide && 'Reading guide',
    s.reduceMotion && 'Reduced motion',
    s.deafblind && 'Deafblind support',
    s.textSpacing !== 'normal' && 'Wider text spacing',
    s.highlightLinks && 'Highlighted links',
    s.bigCursor && 'Big cursor',
    s.colourFilter !== 'none' && 'Softer colours',
    s.autoReadQuiz && 'Quiz read-aloud',
    s.speakSelection && 'Read selected text',
    s.timerMode !== 'standard' && TIMER_LABEL[s.timerMode],
  ].filter(Boolean) as string[]

  return (
    <div className={cn('surface-card overflow-hidden', className)}>
      <div className="flex items-center gap-2 border-b border-line-soft bg-slate-50 px-4 py-2.5">
        <Eye className="h-4 w-4 text-gold-700" aria-hidden />
        <p className="text-xs font-bold text-ink">Live preview</p>
        <span className="ml-auto text-[0.6875rem] text-ink-muted">Updates as you change settings</span>
      </div>

      <div className="space-y-3 p-4">
        <div className="flex items-center justify-between gap-2">
          <span className="label-eyebrow">Question 3 of 10</span>
          <span
            className={cn(
              'inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[0.6875rem] font-bold tabular-nums',
              seconds === null ? 'border-success/40 bg-success-tint text-success' : 'border-line-warm bg-white text-ink-secondary'
            )}
          >
            <Clock className="h-3 w-3" aria-hidden />
            {seconds === null ? 'No time limit' : `${seconds}s`}
          </span>
        </div>

        <div className="flex items-start justify-between gap-3">
          <p className="text-[0.9375rem] font-bold leading-snug text-ink">{QUESTION}</p>
          <SpeakButton text={QUESTION} showLabel={false} label="Read the sample question" />
        </div>

        <div className="space-y-2" role="list" aria-label="Sample answers">
          <div role="listitem" className="flex items-center justify-between gap-2 rounded-xl border-2 border-success bg-success-tint px-3 py-2.5">
            <span className="font-mono text-[0.8125rem] font-semibold text-ink break-all">paypal.com/signin</span>
            <Verdict correct size="xs" />
          </div>
          <div role="listitem" className="flex items-center justify-between gap-2 rounded-xl border-2 border-dashed border-danger bg-danger-tint px-3 py-2.5">
            <span className="font-mono text-[0.8125rem] font-semibold text-ink break-all">paypa1-secure.com/login</span>
            <Verdict correct={false} size="xs" />
          </div>
        </div>

        <p className="text-xs leading-relaxed text-ink-muted">
          Look closely: the second address swaps the letter &ldquo;l&rdquo; for the number &ldquo;1&rdquo;. Right and wrong always show an
          icon and a word, never colour alone.
        </p>
      </div>

      <div className="border-t border-line-soft px-4 py-3">
        <p className="mb-1.5 text-[0.6875rem] font-bold uppercase tracking-[0.14em] text-ink-muted">Turned on</p>
        {active.length ? (
          <ul className="flex flex-wrap gap-1.5">
            {active.map((a) => (
              <li key={a} className="rounded-full border border-gold-200 bg-gold-50 px-2 py-0.5 text-[0.6875rem] font-semibold text-gold-800">
                {a}
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-xs text-ink-muted">Nothing yet. Try a quick profile.</p>
        )}
      </div>
    </div>
  )
}

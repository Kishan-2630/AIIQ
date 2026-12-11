'use client'

import { useState } from 'react'
import { ShieldCheck, ShieldAlert, ArrowRight, RotateCcw, Check, X, CheckCircle2, XCircle } from 'lucide-react'
import type { SafeOrUnsafeItem } from '@/lib/cyber/types'
import { cn } from '@/lib/utils'
import { SpeakButton } from '@/components/accessibility/speak-button'

export function SafeOrUnsafe({
  items, onComplete,
}: {
  items: SafeOrUnsafeItem[]
  onComplete: (scorePercent: number) => void
}) {
  const [index, setIndex] = useState(0)
  const [choice, setChoice] = useState<boolean | null>(null)
  const [correct, setCorrect] = useState(0)
  const [finished, setFinished] = useState(false)

  const item = items[index]
  const answered = choice !== null
  const isRight = answered && choice === item.safe

  function choose(safe: boolean) {
    if (answered) return
    setChoice(safe)
    if (safe === item.safe) setCorrect((c) => c + 1)
  }

  function next() {
    if (index + 1 >= items.length) {
      setFinished(true)
      onComplete(Math.round((correct / items.length) * 100))
      return
    }
    setIndex((i) => i + 1)
    setChoice(null)
  }

  function restart() {
    setIndex(0); setChoice(null); setCorrect(0); setFinished(false)
  }

  if (finished) {
    const pct = Math.round((correct / items.length) * 100)
    return (
      <div className="surface-card p-8 text-center">
        <p className="label-eyebrow mb-2">Warm-up complete</p>
        <p className="text-4xl font-black text-ink mb-1">{correct}/{items.length}</p>
        <p className="text-sm text-ink-muted mb-5">
          {pct >= 80 ? 'Great instincts. You are ready for the quiz.' : 'Re-read the explanations above, then try again or move on to the quiz.'}
        </p>
        <button onClick={restart} className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold border border-line-warm hover:border-gold-300">
          <RotateCcw className="h-4 w-4" /> Play again
        </button>
      </div>
    )
  }

  return (
    <div className="max-w-xl mx-auto">
      <div className="flex items-center justify-between text-xs text-ink-muted mb-3">
        <span>Situation {index + 1} of {items.length}</span>
        <span>{correct} correct</span>
      </div>
      <div className="surface-card p-6 sm:p-7 mb-4">
        <div className="flex justify-end mb-2">
          <SpeakButton label="Read situation" text={item.situation} />
        </div>
        <p className="text-lg font-semibold text-ink leading-relaxed">{item.situation}</p>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {[true, false].map((safe) => {
          const Icon = safe ? ShieldCheck : ShieldAlert
          const picked = choice === safe
          const isAnswer = item.safe === safe
          return (
            <button
              key={String(safe)}
              onClick={() => choose(safe)}
              disabled={answered}
              className={cn(
                'flex flex-col items-center justify-center gap-1 py-4 rounded-xl text-sm font-bold border transition-colors',
                !answered && 'bg-white border-line-warm hover:border-gold-300',
                answered && isAnswer && 'bg-success-tint border-success text-success border-2',
                answered && picked && !isAnswer && 'bg-danger-tint border-danger text-danger border-2 border-dashed',
                answered && !picked && !isAnswer && 'bg-white border-line-warm opacity-50'
              )}
            >
              <span className="flex items-center gap-2"><Icon className="h-5 w-5" aria-hidden /> {safe ? 'Safe' : 'Unsafe'}</span>
              {/* Never colour alone: say which button was right and which was picked. */}
              {answered && isAnswer && (
                <span className="flex items-center gap-1 text-xs"><Check className="h-3.5 w-3.5" aria-hidden /> Correct answer</span>
              )}
              {answered && picked && !isAnswer && (
                <span className="flex items-center gap-1 text-xs"><X className="h-3.5 w-3.5" aria-hidden /> Your answer: wrong</span>
              )}
            </button>
          )
        })}
      </div>

      {answered && (
        <div
          role="status"
          className={cn('mt-4 rounded-xl border p-4', isRight ? 'border-success/30 bg-success-tint' : 'border-danger/30 bg-danger-tint')}
        >
          <div className="flex items-start justify-between gap-3 mb-1">
            <p className={cn('flex items-center gap-1.5 text-sm font-bold', isRight ? 'text-success' : 'text-danger')}>
              {isRight ? <CheckCircle2 className="h-4 w-4" aria-hidden /> : <XCircle className="h-4 w-4" aria-hidden />}
              {isRight ? 'Correct' : 'Wrong'}: this is {item.safe ? 'safe' : 'unsafe'}.
            </p>
            <SpeakButton showLabel={false} label="Read explanation" text={`${isRight ? 'Correct' : 'Wrong'}: this is ${item.safe ? 'safe' : 'unsafe'}. ${item.explanation}`} />
          </div>
          <p className="text-sm text-ink-secondary leading-relaxed">{item.explanation}</p>
          <div className="flex justify-end mt-3">
            <button onClick={next} className="btn-grad inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold">
              {index + 1 >= items.length ? 'See result' : 'Next'} <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

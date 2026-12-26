'use client'

import { useMemo, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Check, RotateCcw, Repeat, CheckCircle2 } from 'lucide-react'
import type { Flashcard } from '@/lib/cyber/course'
import { cn } from '@/lib/utils'
import { SpeakButton } from '@/components/accessibility/speak-button'

/**
 * Flip-card deck with "I know this" / "Review again".
 * Cards marked "review again" go to the back of the queue until every card is known.
 */
export function CyberFlashcards({
  cards, done, onComplete,
}: {
  cards: Flashcard[]
  done: boolean
  onComplete: () => void
}) {
  const initial = useMemo(() => cards.map((_, i) => i), [cards])
  const [queue, setQueue] = useState<number[]>(initial)
  const [flipped, setFlipped] = useState(false)
  const [known, setKnown] = useState(0)
  const [reviews, setReviews] = useState(0)
  const [reported, setReported] = useState(false)

  const finished = queue.length === 0
  const current = queue[0]

  function answer(knowIt: boolean) {
    setFlipped(false)
    const [head, ...rest] = queue
    const next = knowIt ? rest : [...rest, head]
    setQueue(next)
    if (next.length === 0 && !reported) {
      setReported(true)
      if (!done) onComplete()
    }
    if (knowIt) setKnown((k) => k + 1)
    else setReviews((r) => r + 1)
  }

  function restart() {
    setQueue(initial)
    setKnown(0)
    setReviews(0)
    setFlipped(false)
  }

  if (finished) {
    return (
      <div className="surface-card p-8 text-center">
        <CheckCircle2 className="h-10 w-10 text-success mx-auto mb-3" />
        <h3 className="font-bold text-ink text-lg mb-1">Deck complete</h3>
        <p className="text-sm text-ink-muted mb-5">
          You know all {cards.length} cards{reviews > 0 ? ` (${reviews} needed another look)` : ''}.
        </p>
        <button onClick={restart} className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold border border-line-warm hover:border-gold-300">
          <RotateCcw className="h-4 w-4" /> Go through again
        </button>
      </div>
    )
  }

  return (
    <div className="max-w-xl mx-auto">
      <div className="flex items-center justify-between text-xs text-ink-muted mb-3">
        <span>{known} of {cards.length} known</span>
        <span>{queue.length} left in deck</span>
      </div>
      <div className="h-1.5 rounded-full bg-black/[0.06] overflow-hidden mb-5">
        <div className="h-full bg-gold-deep transition-all" style={{ width: `${(known / cards.length) * 100}%` }} />
      </div>

      <button
        onClick={() => setFlipped((f) => !f)}
        className="w-full text-left"
        aria-live="polite"
        aria-label={flipped ? `Answer: ${cards[current].back}. Tap to see the question.` : `Question: ${cards[current].front}. Tap to see the answer.`}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={`${current}-${flipped}`}
            initial={{ rotateX: -80, opacity: 0 }}
            animate={{ rotateX: 0, opacity: 1 }}
            exit={{ rotateX: 80, opacity: 0 }}
            transition={{ duration: 0.18 }}
            className={cn(
              'min-h-[220px] rounded-[1.25rem] border p-7 flex flex-col justify-center shadow-sm',
              flipped ? 'bg-gold-50 border-gold-200' : 'bg-white border-line-warm'
            )}
          >
            <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.14em] text-ink-faint mb-3">
              {flipped ? 'Answer' : 'Question'}
            </p>
            <p className={cn('leading-relaxed', flipped ? 'text-base text-ink-secondary' : 'text-xl font-bold text-ink')}>
              {flipped ? cards[current].back : cards[current].front}
            </p>
            {!flipped && <p className="text-xs text-ink-faint mt-5">Tap the card to reveal the answer</p>}
          </motion.div>
        </AnimatePresence>
      </button>

      <div className="flex justify-center mt-3">
        <SpeakButton
          label={flipped ? 'Read answer' : 'Read question'}
          text={flipped ? cards[current].back : cards[current].front}
        />
      </div>

      <div className="grid grid-cols-2 gap-3 mt-3">
        <button
          onClick={() => answer(false)}
          disabled={!flipped}
          className="inline-flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-semibold border border-line-warm bg-white hover:border-gold-300 disabled:opacity-40"
        >
          <Repeat className="h-4 w-4" /> Review again
        </button>
        <button
          onClick={() => answer(true)}
          disabled={!flipped}
          className="btn-grad inline-flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-semibold disabled:opacity-40"
        >
          <Check className="h-4 w-4" /> I know this
        </button>
      </div>
    </div>
  )
}

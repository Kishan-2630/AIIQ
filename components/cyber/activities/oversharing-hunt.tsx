'use client'

import { useState } from 'react'
import { Flag, RotateCcw } from 'lucide-react'
import type { ProfilePost } from '@/lib/cyber/types'
import { cn } from '@/lib/utils'
import { Verdict } from '@/components/accessibility/verdict'

export function OversharingHunt({
  profileName, profileBio, posts, onComplete,
}: {
  profileName: string
  profileBio: string
  posts: ProfilePost[]
  onComplete: (scorePercent: number) => void
}) {
  const [flagged, setFlagged] = useState<Set<string>>(new Set())
  const [checked, setChecked] = useState(false)

  const riskyTotal = posts.filter((p) => p.risky).length
  const caught = posts.filter((p) => p.risky && flagged.has(p.id)).length
  const falseFlags = posts.filter((p) => !p.risky && flagged.has(p.id)).length
  const correctDecisions = posts.filter((p) => p.risky === flagged.has(p.id)).length
  const scorePct = Math.round((correctDecisions / posts.length) * 100)

  function toggle(id: string) {
    if (checked) return
    setFlagged((s) => {
      const n = new Set(s)
      if (n.has(id)) n.delete(id)
      else n.add(id)
      return n
    })
  }

  function check() {
    setChecked(true)
    onComplete(scorePct)
  }

  function restart() {
    setFlagged(new Set()); setChecked(false)
  }

  return (
    <div className="max-w-2xl mx-auto">
      {/* Fake profile header */}
      <div className="surface-card p-5 mb-4 flex items-center gap-4">
        <div className="h-14 w-14 rounded-full bg-gradient-to-br from-gold-light to-gold-deep flex items-center justify-center text-white text-xl font-black flex-shrink-0">
          {profileName[0]}
        </div>
        <div className="min-w-0">
          <p className="font-bold text-ink">{profileName}</p>
          <p className="text-sm text-ink-muted">{profileBio}</p>
          <p className="text-[0.6875rem] text-ink-faint mt-0.5">Fictional profile · for training only</p>
        </div>
      </div>

      {checked ? (
        <div className="surface-card p-5 mb-4">
          <p className="text-lg font-black text-ink">
            You caught {caught} of {riskyTotal} risky posts
            {falseFlags > 0 && <span className="text-ink-muted font-semibold"> · {falseFlags} harmless post{falseFlags > 1 ? 's' : ''} flagged</span>}
          </p>
          <p className="text-sm text-ink-muted mt-1">
            Score: {scorePct}%. Catching risks matters, but so does not treating everything as dangerous.
          </p>
          <button onClick={restart} className="mt-3 inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold border border-line-warm hover:border-gold-300">
            <RotateCcw className="h-4 w-4" /> Try again
          </button>
        </div>
      ) : (
        <p className="text-sm text-ink-muted mb-3 px-1">
          Flagged {flagged.size} post{flagged.size === 1 ? '' : 's'}. Tap a post to flag or unflag it.
        </p>
      )}

      <div className="space-y-2.5">
        {posts.map((p) => {
          const isFlagged = flagged.has(p.id)
          const right = p.risky === isFlagged
          return (
            <button
              key={p.id}
              onClick={() => toggle(p.id)}
              disabled={checked}
              aria-pressed={!checked ? isFlagged : undefined}
              className={cn(
                'w-full text-left rounded-xl border p-4 transition-colors',
                !checked && (isFlagged ? 'bg-danger-tint border-danger/40' : 'bg-white border-line-warm hover:border-gold-300'),
                checked && (right ? 'bg-success-tint/60 border-success/30' : 'bg-danger-tint border-danger/40')
              )}
            >
              <div className="flex items-start gap-3">
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-ink leading-relaxed">{p.text}</p>
                  {p.meta && <p className="text-[0.6875rem] text-ink-faint mt-1">{p.meta}</p>}
                </div>
                {!checked && isFlagged && (
                  <span className="flex items-center gap-1 text-xs font-bold text-danger flex-shrink-0">
                    <Flag className="h-4 w-4" aria-hidden /> Flagged
                  </span>
                )}
                {checked && <Verdict correct={right} />}
              </div>
              {checked && (
                <p className="text-xs text-ink-secondary mt-2 pt-2 border-t border-black/[0.06]">
                  <span className="font-bold">{p.risky ? 'Risky: ' : 'Harmless: '}</span>{p.why}
                </p>
              )}
            </button>
          )
        })}
      </div>

      {!checked && (
        <div className="flex justify-end mt-4">
          <button onClick={check} className="btn-grad inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold">
            Check my answers
          </button>
        </div>
      )}
    </div>
  )
}

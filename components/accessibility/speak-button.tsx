'use client'

import { useEffect, useId, useState } from 'react'
import { Volume2, Square } from 'lucide-react'
import { useSpeech, speechSupported } from '@/hooks/useSpeech'
import { cn } from '@/lib/utils'

/**
 * Reads text aloud. Renders nothing on browsers without speechSynthesis.
 * Pass `text`, or `getText` when the text is only known at click time.
 */
export function SpeakButton({
  text,
  getText,
  label = 'Read aloud',
  showLabel = true,
  className,
}: {
  text?: string
  getText?: () => string
  label?: string
  showLabel?: boolean
  className?: string
}) {
  const id = useId()
  const [supported, setSupported] = useState(false)
  const speaking = useSpeech((s) => s.speakingId === id)
  const { speak, stop } = useSpeech.getState()

  useEffect(() => { setSupported(speechSupported()) }, [])

  // Stop if this button disappears mid-sentence (e.g. moving to the next question).
  useEffect(() => () => {
    if (useSpeech.getState().speakingId === id) useSpeech.getState().stop()
  }, [id])

  if (!supported) return null

  const name = speaking ? 'Stop reading' : label

  return (
    <button
      type="button"
      onClick={(e) => {
        e.stopPropagation()
        if (speaking) stop()
        else speak(id, (getText ? getText() : text) ?? '')
      }}
      aria-label={showLabel ? undefined : name}
      aria-pressed={speaking}
      title={name}
      className={cn(
        'inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition-colors flex-shrink-0',
        speaking
          ? 'border-gold-deep bg-gold-deep text-white'
          : 'border-line-warm bg-white text-ink-secondary hover:border-gold-300 hover:text-ink',
        className
      )}
    >
      {speaking ? <Square className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5" />}
      {showLabel && <span>{name}</span>}
    </button>
  )
}

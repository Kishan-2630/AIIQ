'use client'

import { create } from 'zustand'
import { useAccessibility } from './useAccessibility'

/**
 * Read-aloud using the browser's built-in speechSynthesis — free, offline on
 * most devices, no API key. One thing speaks at a time across the whole app.
 */
interface SpeechStore {
  speakingId: string | null
  speak: (id: string, text: string) => void
  stop: () => void
}

export function speechSupported() {
  return typeof window !== 'undefined' && 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window
}

function pickVoice(): SpeechSynthesisVoice | undefined {
  const voices = window.speechSynthesis.getVoices()
  return (
    voices.find((v) => v.lang === 'en-GB' && /natural|neural|online/i.test(v.name)) ??
    voices.find((v) => v.lang === 'en-GB') ??
    voices.find((v) => v.lang.startsWith('en'))
  )
}

/** Chrome stops long utterances after ~15s, so speak sentence-sized chunks. */
function chunk(text: string): string[] {
  const clean = text.replace(/\s+/g, ' ').trim()
  if (!clean) return []
  const sentences = clean.match(/[^.!?]+[.!?]+["')\]]*|[^.!?]+$/g) ?? [clean]
  const out: string[] = []
  let buf = ''
  for (const s of sentences) {
    if ((buf + s).length > 220 && buf) { out.push(buf.trim()); buf = '' }
    buf += s
  }
  if (buf.trim()) out.push(buf.trim())
  return out
}

/** Bumped on every speak/stop so callbacks from a cancelled reading do nothing. */
let generation = 0

export const useSpeech = create<SpeechStore>((set, get) => ({
  speakingId: null,
  speak: (id, text) => {
    if (!speechSupported()) return
    const synth = window.speechSynthesis
    synth.cancel()
    const parts = chunk(text)
    if (!parts.length) return
    const voice = pickVoice()
    const run = ++generation
    set({ speakingId: id })

    // Chunks are queued one at a time and read the current volume and speed
    // when they start, so changing either while reading takes effect from the
    // next sentence.
    const sayPart = (i: number) => {
      if (run !== generation || get().speakingId !== id) return
      if (i >= parts.length) { set({ speakingId: null }); return }
      const { speechRate, speechVolume } = useAccessibility.getState()
      const u = new SpeechSynthesisUtterance(parts[i])
      u.lang = voice?.lang ?? 'en-GB'
      if (voice) u.voice = voice
      u.rate = speechRate
      u.volume = speechVolume
      u.onend = () => sayPart(i + 1)
      u.onerror = (e) => {
        // 'interrupted'/'canceled' come from stop() or a new speak() — not errors.
        if (e.error !== 'interrupted' && e.error !== 'canceled' && get().speakingId === id) set({ speakingId: null })
      }
      synth.speak(u)
    }
    sayPart(0)
  },
  stop: () => {
    generation++
    if (speechSupported()) window.speechSynthesis.cancel()
    set({ speakingId: null })
  },
}))

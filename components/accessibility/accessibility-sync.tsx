'use client'

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'
import { MotionConfig } from 'framer-motion'
import { useAccessibility } from '@/hooks/useAccessibility'
import { useSpeech } from '@/hooks/useSpeech'
import { applyA11yToDocument } from '@/lib/accessibility'
import { ReadingGuide } from './reading-guide'

/**
 * Loads saved accessibility settings, keeps <html> in step with them, and
 * switches Framer Motion off when reduced motion is on. With the setting off,
 * Framer still follows the device's own "reduce motion" preference.
 */
export function AccessibilitySync({ children }: { children: React.ReactNode }) {
  const s = useAccessibility()
  const pathname = usePathname()

  useEffect(() => {
    useAccessibility.persist.rehydrate()
  }, [])

  useEffect(() => {
    if (!s.hydrated) return
    applyA11yToDocument(s)
  }, [s])

  // "Match my device": follow the system theme live, e.g. when it switches at sunset.
  useEffect(() => {
    if (!s.hydrated || s.theme !== 'system') return
    const mq = window.matchMedia('(prefers-color-scheme: dark)')
    const onChange = () => applyA11yToDocument(useAccessibility.getState())
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [s.hydrated, s.theme])

  // Stop reading aloud when the student moves to another page.
  useEffect(() => {
    useSpeech.getState().stop()
  }, [pathname])

  return (
    <MotionConfig reducedMotion={s.reduceMotion ? 'always' : 'user'}>
      {children}
      {s.hydrated && s.readingGuide && <ReadingGuide />}
    </MotionConfig>
  )
}

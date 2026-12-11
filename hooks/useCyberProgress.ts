'use client'

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { MODULES } from '@/lib/cyber/course'
import type { ModuleProgressView } from '@/lib/cyber/types'

export interface CyberProgressData {
  modules: ModuleProgressView[]
  points: number
  badges: { slug: string; name: string; description: string; awardedAt: string }[]
  completedCount: number
  totalCount: number
}

/** Used until the server answers (or if it fails): module 1 open, the rest locked. */
function fallbackProgress(): CyberProgressData {
  return {
    modules: MODULES.map((m, i) => ({
      slug: m.slug,
      status: i === 0 ? 'available' : 'locked',
      lessonDone: false,
      flashcardsDone: false,
      activityDone: false,
      activityScore: null,
      bestQuizScore: null,
      quizAttempts: 0,
      passedAt: null,
    })),
    points: 0,
    badges: [],
    completedCount: 0,
    totalCount: MODULES.length,
  }
}

export const CYBER_PROGRESS_KEY = ['cyber', 'progress'] as const

export function useCyberProgress() {
  const query = useQuery({
    queryKey: CYBER_PROGRESS_KEY,
    queryFn: async (): Promise<CyberProgressData> => {
      const res = await fetch('/api/cyber/progress')
      if (!res.ok) throw new Error('Failed to load progress')
      return res.json().then((j) => j.data)
    },
    staleTime: 15_000,
  })

  const data = query.data ?? fallbackProgress()
  const bySlug = (slug: string) => data.modules.find((m) => m.slug === slug)

  return { ...query, data, bySlug, isFallback: !query.data }
}

export type ProgressStep = 'lesson' | 'flashcards' | 'activity'

/** Record that a learner finished a step of a module (lesson read, flashcards, activity). */
export function useCompleteStep(slug: string) {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: async (vars: { step: ProgressStep; score?: number }) => {
      const res = await fetch(`/api/cyber/modules/${slug}/progress`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(vars),
      })
      const json = await res.json().catch(() => ({}))
      if (!res.ok) throw new Error(json.error || 'Could not save progress')
      return json.data as { pointsAwarded: number }
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: CYBER_PROGRESS_KEY }),
  })
}

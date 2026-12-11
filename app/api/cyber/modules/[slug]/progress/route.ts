import { NextRequest } from 'next/server'
import { z } from 'zod'
import { prisma } from '@/lib/prisma'
import { getSessionFromRequest } from '@/lib/auth'
import { apiResponse, apiError } from '@/lib/utils'
import { getModule } from '@/lib/cyber/course'
import { isModuleUnlocked, awardPoints } from '@/lib/cyber/progress'
import { POINTS } from '@/lib/cyber/types'

const bodySchema = z.object({
  step: z.enum(['lesson', 'flashcards', 'activity']),
  score: z.number().int().min(0).max(100).optional(),
})

// POST /api/cyber/modules/:slug/progress — record that a step of the module is done
export async function POST(req: NextRequest, { params }: { params: Promise<{ slug: string }> }) {
  try {
    const { slug } = await params
    const payload = await getSessionFromRequest(req)
    if (!payload) return apiError('Unauthorized', 401)

    const mod = getModule(slug)
    if (!mod) return apiError('Module not found', 404)

    const parsed = bodySchema.safeParse(await req.json().catch(() => null))
    if (!parsed.success) return apiError('Invalid request: step must be lesson, flashcards or activity', 400)
    const { step, score } = parsed.data

    if (!(await isModuleUnlocked(payload.sub, slug))) {
      return apiError('This module is locked. Pass the previous module first.', 403)
    }

    const userId = payload.sub
    const now = new Date()
    const existing = await prisma.cyberModuleProgress.findUnique({
      where: { userId_moduleSlug: { userId, moduleSlug: slug } },
    })

    const data: Record<string, unknown> = {}
    if (step === 'lesson' && !existing?.lessonCompletedAt) data.lessonCompletedAt = now
    if (step === 'flashcards' && !existing?.flashcardsCompletedAt) data.flashcardsCompletedAt = now
    if (step === 'activity') {
      if (!existing?.activityCompletedAt) data.activityCompletedAt = now
      if (score !== undefined && score > (existing?.activityBestScore ?? -1)) data.activityBestScore = score
    }

    await prisma.cyberModuleProgress.upsert({
      where: { userId_moduleSlug: { userId, moduleSlug: slug } },
      create: { userId, moduleSlug: slug, ...data },
      update: data,
    })

    const pointsAwarded = await awardPoints(
      userId, step, slug, POINTS[step],
      `${step === 'lesson' ? 'Read lesson' : step === 'flashcards' ? 'Finished flashcards' : 'Completed activity'}: ${mod.title}`,
    )

    return apiResponse({ step, pointsAwarded })
  } catch (error) {
    console.error('[cyber/progress POST]', error)
    return apiError('Failed to save progress', 500)
  }
}

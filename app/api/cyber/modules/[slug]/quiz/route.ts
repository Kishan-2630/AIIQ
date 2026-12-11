import { NextRequest } from 'next/server'
import { z } from 'zod'
import { prisma } from '@/lib/prisma'
import { getSessionFromRequest } from '@/lib/auth'
import { apiResponse, apiError } from '@/lib/utils'
import { getModule, MODULES } from '@/lib/cyber/course'
import { QUIZZES } from '@/lib/cyber/quizzes'
import { isModuleUnlocked, awardPoints, awardBadge } from '@/lib/cyber/progress'
import { PASS_MARK, POINTS, type PublicQuizQuestion } from '@/lib/cyber/types'

// GET /api/cyber/modules/:slug/quiz — questions WITHOUT answers
export async function GET(req: NextRequest, { params }: { params: Promise<{ slug: string }> }) {
  try {
    const { slug } = await params
    const payload = await getSessionFromRequest(req)
    if (!payload) return apiError('Unauthorized', 401)

    const questions = QUIZZES[slug]
    if (!getModule(slug) || !questions) return apiError('Quiz not found', 404)
    if (!(await isModuleUnlocked(payload.sub, slug))) {
      return apiError('This module is locked. Pass the previous module first.', 403)
    }

    const publicQuestions: PublicQuizQuestion[] = questions.map(({ id, type, prompt, scenario, options }) => ({
      id, type, prompt, scenario, options,
    }))
    return apiResponse({ questions: publicQuestions, passMark: PASS_MARK })
  } catch (error) {
    console.error('[cyber/quiz GET]', error)
    return apiError('Failed to load quiz', 500)
  }
}

const submitSchema = z.object({
  answers: z.record(z.string(), z.number().int().min(0).max(10)),
})

// POST /api/cyber/modules/:slug/quiz — mark answers on the server, save the attempt
export async function POST(req: NextRequest, { params }: { params: Promise<{ slug: string }> }) {
  try {
    const { slug } = await params
    const payload = await getSessionFromRequest(req)
    if (!payload) return apiError('Unauthorized', 401)
    const userId = payload.sub

    const mod = getModule(slug)
    const questions = QUIZZES[slug]
    if (!mod || !questions) return apiError('Quiz not found', 404)
    if (!(await isModuleUnlocked(userId, slug))) {
      return apiError('This module is locked. Pass the previous module first.', 403)
    }

    const parsed = submitSchema.safeParse(await req.json().catch(() => null))
    if (!parsed.success) return apiError('Invalid answers', 400)
    const { answers } = parsed.data

    const missing = questions.filter((q) => answers[q.id] === undefined)
    if (missing.length > 0) return apiError(`Please answer all questions (${missing.length} unanswered)`, 400)

    const results = questions.map((q) => {
      const selectedIndex = answers[q.id] ?? null
      const correct = selectedIndex === q.correctIndex
      return { id: q.id, selectedIndex, correctIndex: q.correctIndex, correct, explanation: q.explanation }
    })
    const correctCount = results.filter((r) => r.correct).length
    const score = Math.round((correctCount / questions.length) * 100)
    const passed = score >= PASS_MARK

    const existing = await prisma.cyberModuleProgress.findUnique({
      where: { userId_moduleSlug: { userId, moduleSlug: slug } },
    })
    const now = new Date()

    await prisma.$transaction([
      prisma.cyberQuizAttempt.create({
        data: {
          userId, moduleSlug: slug, score, correctCount, totalQuestions: questions.length, passed,
          answers: results.map((r) => ({ questionId: r.id, selectedIndex: r.selectedIndex, correct: r.correct })),
        },
      }),
      prisma.cyberModuleProgress.upsert({
        where: { userId_moduleSlug: { userId, moduleSlug: slug } },
        create: { userId, moduleSlug: slug, quizAttempts: 1, bestQuizScore: score, passedAt: passed ? now : null },
        update: {
          quizAttempts: { increment: 1 },
          ...(score > (existing?.bestQuizScore ?? -1) ? { bestQuizScore: score } : {}),
          ...(passed && !existing?.passedAt ? { passedAt: now } : {}),
        },
      }),
    ])

    let pointsAwarded = 0
    let badge: { name: string; description: string } | null = null
    if (passed) {
      pointsAwarded = await awardPoints(userId, 'quiz_pass', slug, POINTS.quizPass, `Passed quiz: ${mod.title}`)
      if (await awardBadge(userId, slug)) badge = mod.badge
    }

    const idx = MODULES.findIndex((m) => m.slug === slug)
    const next = MODULES[idx + 1]

    return apiResponse({
      score, correct: correctCount, total: questions.length, passed, pointsAwarded, badge,
      nextModule: passed && next ? { slug: next.slug, title: next.title } : null,
      results,
    })
  } catch (error) {
    console.error('[cyber/quiz POST]', error)
    return apiError('Failed to submit quiz', 500)
  }
}

import { NextRequest } from 'next/server'
import { z } from 'zod'
import { prisma } from '@/lib/prisma'
import { getSessionFromRequest } from '@/lib/auth'
import { apiResponse, apiError } from '@/lib/utils'
import { MODULES, POINTS, QUIZ_PASS_MARK, getModule } from '@/lib/cyber/course'
import { QUIZZES } from '@/lib/cyber/quizzes'
import { awardBadge, awardPoints, checkModuleAccess } from '@/lib/cyber/progress'

type Params = { params: Promise<{ slug: string }> }

/** Questions without answers. */
export async function GET(req: NextRequest, { params }: Params) {
  const session = await getSessionFromRequest(req)
  if (!session) return apiError('Unauthorized', 401)
  const { slug } = await params

  const blocked = await checkModuleAccess(session.sub, slug)
  if (blocked) return apiError(blocked.error, blocked.status)

  const questions = (QUIZZES[slug] ?? []).map(({ correctIndex: _c, explanation: _e, ...q }) => q)
  return apiResponse({ questions, passMark: QUIZ_PASS_MARK })
}

const submitSchema = z.object({
  answers: z.record(z.string(), z.number().int().min(0).max(10)),
})

/** Mark a quiz attempt. Passing awards points and the module badge (first pass only). */
export async function POST(req: NextRequest, { params }: Params) {
  const session = await getSessionFromRequest(req)
  if (!session) return apiError('Unauthorized', 401)
  const { slug } = await params

  try {
    const blocked = await checkModuleAccess(session.sub, slug)
    if (blocked) return apiError(blocked.error, blocked.status)

    const parsed = submitSchema.safeParse(await req.json().catch(() => null))
    if (!parsed.success) return apiError('Invalid request: answers are required', 400)
    const { answers } = parsed.data

    const questions = QUIZZES[slug] ?? []
    if (questions.some((q) => answers[q.id] === undefined)) {
      return apiError('Please answer every question before submitting', 400)
    }

    const results = questions.map((q) => ({
      id: q.id,
      selectedIndex: answers[q.id],
      correctIndex: q.correctIndex,
      correct: answers[q.id] === q.correctIndex,
      explanation: q.explanation,
    }))
    const correct = results.filter((r) => r.correct).length
    const total = questions.length
    const score = Math.round((correct / total) * 100)
    const passed = score >= QUIZ_PASS_MARK

    const where = { userId_moduleSlug: { userId: session.sub, moduleSlug: slug } }
    const existing = await prisma.cyberModuleProgress.findUnique({ where })
    const now = new Date()

    await prisma.$transaction([
      prisma.cyberQuizAttempt.create({
        data: {
          userId: session.sub, moduleSlug: slug, score, correctCount: correct, totalQuestions: total, passed,
          answers: results.map((r) => ({ questionId: r.id, selectedIndex: r.selectedIndex, correct: r.correct })),
        },
      }),
      prisma.cyberModuleProgress.upsert({
        where,
        create: { userId: session.sub, moduleSlug: slug, quizAttempts: 1, bestQuizScore: score, passedAt: passed ? now : null },
        update: {
          quizAttempts: { increment: 1 },
          ...(score > (existing?.bestQuizScore ?? -1) ? { bestQuizScore: score } : {}),
          ...(passed && !existing?.passedAt ? { passedAt: now } : {}),
        },
      }),
    ])

    const mod = getModule(slug)!
    let pointsAwarded = 0
    let badge: { name: string; description: string } | null = null
    if (passed) {
      pointsAwarded = await awardPoints(session.sub, 'quiz_pass', slug, POINTS.quizPass, `Passed quiz: ${mod.title}`)
      if (await awardBadge(session.sub, slug)) badge = mod.badge
    }

    const idx = MODULES.findIndex((m) => m.slug === slug)
    const next = passed ? MODULES[idx + 1] : undefined

    return apiResponse({
      score,
      correct,
      total,
      passed,
      pointsAwarded,
      badge,
      nextModule: next ? { slug: next.slug, title: next.title } : null,
      results,
    })
  } catch (error) {
    console.error('[cyber/quiz POST]', error)
    return apiError('Could not submit the quiz', 500)
  }
}

// SERVER ONLY — progress, unlocking, points and badges for the Cyber Security course.

import { prisma } from '@/lib/prisma'
import { MODULES, getModule } from './course'
import type { ModuleProgressView, ModuleStatus } from './types'

type Row = Awaited<ReturnType<typeof prisma.cyberModuleProgress.findMany>>[number]

/** Status of every module, in course order. A module unlocks when the previous one is passed. */
export function computeStatuses(rows: Row[]): ModuleProgressView[] {
  const bySlug = new Map(rows.map((r) => [r.moduleSlug, r]))
  let previousPassed = true

  return MODULES.map((m) => {
    const r = bySlug.get(m.slug)
    let status: ModuleStatus
    if (r?.passedAt) status = 'passed'
    else if (!previousPassed) status = 'locked'
    else if (r && (r.lessonCompletedAt || r.flashcardsCompletedAt || r.activityCompletedAt || r.quizAttempts > 0)) status = 'in_progress'
    else status = 'available'

    // Passing is what unlocks the next module, so a passed module always counts.
    previousPassed = status === 'passed'

    return {
      slug: m.slug,
      status,
      lessonDone: !!r?.lessonCompletedAt,
      flashcardsDone: !!r?.flashcardsCompletedAt,
      activityDone: !!r?.activityCompletedAt,
      activityScore: r?.activityBestScore ?? null,
      bestQuizScore: r?.bestQuizScore ?? null,
      quizAttempts: r?.quizAttempts ?? 0,
      passedAt: r?.passedAt?.toISOString() ?? null,
    }
  })
}

export async function getProgress(userId: string) {
  const [rows, pointsAgg, badges] = await Promise.all([
    prisma.cyberModuleProgress.findMany({ where: { userId } }),
    prisma.cyberPointTransaction.aggregate({ where: { userId }, _sum: { amount: true } }),
    prisma.cyberUserBadge.findMany({ where: { userId }, orderBy: { awardedAt: 'asc' } }),
  ])

  const modules = computeStatuses(rows)
  return {
    modules,
    points: pointsAgg._sum.amount ?? 0,
    badges: badges.flatMap((b) => {
      const m = getModule(b.badgeSlug)
      return m ? [{ slug: m.slug, name: m.badge.name, description: m.badge.description, awardedAt: b.awardedAt.toISOString() }] : []
    }),
    completedCount: modules.filter((m) => m.status === 'passed').length,
    totalCount: MODULES.length,
  }
}

/** True when the learner may open this module (first module, or previous one passed). */
export async function isModuleUnlocked(userId: string, slug: string): Promise<boolean> {
  const rows = await prisma.cyberModuleProgress.findMany({ where: { userId } })
  const status = computeStatuses(rows).find((m) => m.slug === slug)?.status
  return !!status && status !== 'locked'
}

/** Award points once per (sourceType, module). Returns the points actually added. */
export async function awardPoints(userId: string, sourceType: string, slug: string, amount: number, reason: string) {
  const res = await prisma.cyberPointTransaction.createMany({
    data: [{ userId, sourceType, sourceId: slug, amount, reason }],
    skipDuplicates: true,
  })
  return res.count > 0 ? amount : 0
}

/** Award a module badge once. Returns true when it is newly earned. */
export async function awardBadge(userId: string, slug: string) {
  const res = await prisma.cyberUserBadge.createMany({
    data: [{ userId, badgeSlug: slug }],
    skipDuplicates: true,
  })
  return res.count > 0
}

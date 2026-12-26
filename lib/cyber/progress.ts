import { prisma } from '@/lib/prisma'
import { MODULES, getModule } from './course'

export type ModuleStatus = 'locked' | 'available' | 'passed'

export interface ModuleProgress {
  slug: string
  status: ModuleStatus
  lessonDone: boolean
  flashcardsDone: boolean
  activityDone: boolean
  activityScore: number | null
  bestQuizScore: number | null
  quizAttempts: number
  passedAt: string | null
}

/**
 * Full course progress for a user. The first module of each level is always
 * open; the others unlock when the previous module in that level is passed.
 */
export async function getCourseProgress(userId: string) {
  const [rows, points, badgeRows] = await Promise.all([
    prisma.cyberModuleProgress.findMany({ where: { userId } }),
    prisma.cyberPointTransaction.aggregate({ where: { userId }, _sum: { amount: true } }),
    prisma.cyberUserBadge.findMany({ where: { userId }, orderBy: { awardedAt: 'asc' } }),
  ])
  const bySlug = new Map(rows.map((r) => [r.moduleSlug, r]))

  let previousPassed = true
  let previousLevel = 0
  const modules: ModuleProgress[] = MODULES.map((m) => {
    const r = bySlug.get(m.slug)
    const passed = !!r?.passedAt
    const open = previousPassed || m.level !== previousLevel
    const status: ModuleStatus = passed ? 'passed' : open ? 'available' : 'locked'
    previousPassed = passed
    previousLevel = m.level
    return {
      slug: m.slug,
      status,
      lessonDone: !!r?.lessonCompletedAt,
      flashcardsDone: !!r?.flashcardsCompletedAt,
      activityDone: !!r?.activityCompletedAt,
      activityScore: r?.activityBestScore ?? null,
      bestQuizScore: r?.bestQuizScore ?? null,
      quizAttempts: r?.quizAttempts ?? 0,
      passedAt: r?.passedAt ? r.passedAt.toISOString() : null,
    }
  })

  const badges = badgeRows.flatMap((b) => {
    const m = getModule(b.badgeSlug)
    return m
      ? [{ slug: m.slug, name: m.badge.name, description: m.badge.description, awardedAt: b.awardedAt.toISOString() }]
      : []
  })

  return {
    modules,
    points: points._sum.amount ?? 0,
    badges,
    completedCount: modules.filter((m) => m.status === 'passed').length,
    totalCount: MODULES.length,
  }
}

/** Returns an error message if the module is unknown or still locked for this user. */
export async function checkModuleAccess(userId: string, slug: string): Promise<{ error: string; status: number } | null> {
  if (!getModule(slug)) return { error: 'Module not found', status: 404 }
  const progress = await getCourseProgress(userId)
  const m = progress.modules.find((x) => x.slug === slug)
  if (m?.status === 'locked') return { error: 'This module is locked. Pass the previous module first.', status: 403 }
  return null
}

/** Award points once per (step, module). Returns the points actually added. */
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

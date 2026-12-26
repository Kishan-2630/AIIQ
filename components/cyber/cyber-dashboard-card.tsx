'use client'

import Link from 'next/link'
import { ShieldCheck, ArrowRight, Award, Star, CheckCircle2 } from 'lucide-react'
import { MODULES, LEVELS } from '@/lib/cyber/course'
import { useCyberProgress } from './use-cyber'

/** "Study cyber security" card shown at the top of the dashboard. */
export function CyberDashboardCard() {
  const { data, bySlug } = useCyberProgress()
  const nextUp = MODULES.find((m) => bySlug(m.slug)?.status === 'available')
  const level = LEVELS.find((l) => l.number === nextUp?.level) ?? LEVELS[LEVELS.length - 1]
  const pct = Math.round((data.completedCount / data.totalCount) * 100)
  const started = data.completedCount > 0 || data.modules.some((m) => m.lessonDone)

  return (
    <div className="surface-card p-5 sm:p-6 mb-8 border-gold-200">
      <div className="flex flex-col sm:flex-row sm:items-center gap-5">
        <span className="h-14 w-14 rounded-2xl bg-gradient-to-br from-gold-light to-gold-deep flex items-center justify-center flex-shrink-0">
          <ShieldCheck className="h-7 w-7 text-white" />
        </span>

        <div className="flex-1 min-w-0">
          <p className="label-eyebrow mb-1">Study cyber security</p>
          <h2 className="text-lg font-black text-ink">Cyber Security course</h2>
          <p className="text-xs text-ink-muted mt-0.5">
            Level {level.number} · {level.title} · {data.completedCount} of {data.totalCount} modules passed
          </p>
          <div className="h-1.5 rounded-full bg-black/[0.06] overflow-hidden mt-3 max-w-md">
            <div className="h-full rounded-full bg-gold-deep transition-all" style={{ width: `${pct}%` }} />
          </div>
          <p className="flex items-center gap-4 mt-2.5 text-[0.6875rem] text-ink-faint">
            <span className="flex items-center gap-1"><Star className="h-3 w-3 text-gold-deep" /> {data.points} points</span>
            <span className="flex items-center gap-1"><Award className="h-3 w-3 text-gold-deep" /> {data.badges.length} badges</span>
          </p>
        </div>

        <div className="flex-shrink-0">
          {nextUp ? (
            <Link href={`/cyber/${nextUp.slug}`} className="btn-grad inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold">
              {started ? 'Continue' : 'Start learning'}: Module {nextUp.number}
              <ArrowRight className="h-4 w-4" />
            </Link>
          ) : (
            <Link href="/cyber" className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-success border border-success/30 bg-success-tint">
              <CheckCircle2 className="h-4 w-4" /> Course complete
            </Link>
          )}
          <Link href="/cyber" className="block text-center text-xs font-semibold text-gold-700 hover:underline mt-2">
            View all modules
          </Link>
        </div>
      </div>
    </div>
  )
}

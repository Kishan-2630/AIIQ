'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { ShieldCheck, Lock, Clock, ArrowRight, CheckCircle2, Award, Star, Layers } from 'lucide-react'
import { COURSE, LEVELS, MODULES } from '@/lib/cyber/course'
import { useCyberProgress } from '@/hooks/useCyberProgress'
import { StepDots } from '@/components/cyber/step-dots'
import { cn } from '@/lib/utils'

/** A row that is a link when unlocked and a plain block when locked. */
function RowLink({ href, className, children }: { href: string | null; className: string; children: React.ReactNode }) {
  if (!href) return <div className={className} aria-disabled="true">{children}</div>
  return <Link href={href} className={className}>{children}</Link>
}

export default function CyberCoursePage() {
  const { data, bySlug, isLoading } = useCyberProgress()

  const nextUp = MODULES.find((m) => {
    const s = bySlug(m.slug)?.status
    return s === 'available' || s === 'in_progress'
  })
  const pct = Math.round((data.completedCount / data.totalCount) * 100)

  return (
    <div className="app-canvas px-5 py-7 lg:px-9 lg:py-9">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} className="mb-7">
          <p className="label-eyebrow mb-2 flex items-center gap-1.5">
            <ShieldCheck className="h-3.5 w-3.5" /> Study cyber security
          </p>
          <h1 className="display text-3xl sm:text-4xl mb-2">{COURSE.title}</h1>
          <p className="text-sm text-ink-secondary max-w-2xl leading-relaxed">{COURSE.description}</p>
        </motion.div>

        {/* Progress strip */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
          <div className="surface-card p-5 col-span-2">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[0.6875rem] font-semibold tracking-[0.12em] uppercase text-ink-muted">Course progress</span>
              <span className="text-sm font-bold text-ink">{data.completedCount}/{data.totalCount} modules</span>
            </div>
            <div className="h-2 rounded-full bg-black/[0.06] overflow-hidden">
              <div className="h-full rounded-full bg-gold-deep transition-all" style={{ width: `${pct}%` }} />
            </div>
            {nextUp ? (
              <Link href={`/cyber/${nextUp.slug}`} className="mt-4 btn-grad inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold">
                {data.completedCount === 0 && !bySlug(nextUp.slug)?.lessonDone ? 'Start' : 'Continue'}: {nextUp.title}
                <ArrowRight className="h-4 w-4" />
              </Link>
            ) : (
              <p className="mt-4 text-sm font-semibold text-success flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4" /> Level 1 complete. More levels coming soon.
              </p>
            )}
          </div>
          <div className="surface-card p-5">
            <Star className="h-5 w-5 text-gold-deep mb-2" />
            <div className="text-2xl font-black text-ink">{data.points}</div>
            <div className="text-[0.6875rem] font-semibold tracking-[0.12em] uppercase text-ink-muted mt-1">Points</div>
          </div>
          <div className="surface-card p-5">
            <Award className="h-5 w-5 text-gold-deep mb-2" />
            <div className="text-2xl font-black text-ink">{data.badges.length}</div>
            <div className="text-[0.6875rem] font-semibold tracking-[0.12em] uppercase text-ink-muted mt-1">Badges</div>
          </div>
        </div>

        {/* Levels */}
        <div className="space-y-8">
          {LEVELS.map((level) => {
            const mods = MODULES.filter((m) => m.level === level.number)
            return (
              <section key={level.number}>
                <div className="flex items-baseline gap-3 mb-3">
                  <h2 className={cn('text-base font-bold', level.available ? 'text-ink' : 'text-ink-faint')}>
                    Level {level.number} · {level.title}
                  </h2>
                  <span className="text-xs text-ink-faint">&ldquo;{level.subtitle}&rdquo;</span>
                  {!level.available && (
                    <span className="ml-auto inline-flex items-center gap-1 text-[0.625rem] font-bold uppercase tracking-wider text-ink-faint">
                      <Lock className="h-3 w-3" /> Coming soon
                    </span>
                  )}
                </div>

                {mods.length === 0 ? (
                  <div className="surface-sunken p-5 text-sm text-ink-faint">
                    Unlocks after Level {level.number - 1}. Modules for this level are being written.
                  </div>
                ) : (
                  <div className="surface-card divide-y divide-line-soft overflow-hidden">
                    {mods.map((m) => {
                      const p = bySlug(m.slug)
                      const status = p?.status ?? 'locked'
                      const locked = status === 'locked'
                      return (
                        <RowLink
                          key={m.slug}
                          href={locked ? null : `/cyber/${m.slug}`}
                          className={cn(
                            'flex flex-col sm:flex-row sm:items-center gap-4 px-5 py-4 transition-colors',
                            locked ? 'opacity-60 cursor-not-allowed' : 'hover:bg-black/[0.02]'
                          )}
                        >
                          <span
                            className={cn(
                              'h-11 w-11 rounded-xl flex items-center justify-center text-sm font-black flex-shrink-0 border',
                              status === 'passed' ? 'bg-success-tint border-success/30 text-success'
                                : locked ? 'bg-black/[0.03] border-line-warm text-ink-faint'
                                : 'bg-gold-50 border-gold-200 text-gold-700'
                            )}
                          >
                            {status === 'passed' ? <CheckCircle2 className="h-5 w-5" /> : locked ? <Lock className="h-4 w-4" /> : m.number}
                          </span>
                          <span className="flex-1 min-w-0">
                            <span className="block text-sm font-bold text-ink">Module {m.number}: {m.title}</span>
                            <span className="block text-xs text-ink-muted mt-0.5 leading-relaxed">{m.summary}</span>
                            <span className="flex flex-wrap items-center gap-3 mt-2 text-[0.6875rem] text-ink-faint">
                              <span className="flex items-center gap-1"><Clock className="h-3 w-3" /> ~{m.minutes} min</span>
                              <span className="flex items-center gap-1"><Layers className="h-3 w-3" /> {m.flashcards.length} flashcards</span>
                              <span className="flex items-center gap-1"><Award className="h-3 w-3" /> {m.badge.name}</span>
                              {p?.bestQuizScore != null && <span>Best quiz score: <b className="text-ink-secondary">{p.bestQuizScore}%</b></span>}
                            </span>
                          </span>
                          <span className="flex items-center gap-4 sm:flex-shrink-0">
                            {!isLoading && <StepDots p={p} />}
                            <span className={cn(
                              'text-xs font-bold whitespace-nowrap',
                              status === 'passed' ? 'text-success' : locked ? 'text-ink-faint' : 'text-gold-700'
                            )}>
                              {status === 'passed' ? 'Passed' : locked ? 'Locked' : status === 'in_progress' ? 'Continue →' : 'Start →'}
                            </span>
                          </span>
                        </RowLink>
                      )
                    })}
                  </div>
                )}
              </section>
            )
          })}
        </div>

        {/* Badges */}
        <section className="mt-10">
          <h2 className="text-base font-bold text-ink mb-3">Badges</h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {MODULES.map((m) => {
              const earned = data.badges.find((b) => b.slug === m.slug)
              return (
                <div key={m.slug} className={cn('surface-card p-4 text-center', !earned && 'opacity-50')}>
                  <span className={cn(
                    'mx-auto h-12 w-12 rounded-full flex items-center justify-center mb-2',
                    earned ? 'bg-gradient-to-br from-gold-light to-gold-deep text-white' : 'bg-black/[0.05] text-ink-faint'
                  )}>
                    {earned ? <Award className="h-6 w-6" /> : <Lock className="h-5 w-5" />}
                  </span>
                  <p className="text-xs font-bold text-ink">{m.badge.name}</p>
                  <p className="text-[0.625rem] text-ink-faint mt-0.5">
                    {earned ? `Earned ${new Date(earned.awardedAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })}` : `Pass Module ${m.number}`}
                  </p>
                </div>
              )
            })}
          </div>
        </section>
      </div>
    </div>
  )
}

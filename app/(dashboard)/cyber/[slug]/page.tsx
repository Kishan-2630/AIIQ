'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { useParams } from 'next/navigation'
import { ArrowLeft, BookOpen, Layers, Gamepad2, ClipboardCheck, Lock, CheckCircle2, Clock } from 'lucide-react'
import { getModule, previousModule, LEVELS } from '@/lib/cyber/course'
import { useCyberProgress, useCompleteStep, type ProgressStep } from '@/hooks/useCyberProgress'
import { useToast } from '@/hooks/useToast'
import { LessonView } from '@/components/cyber/lesson-view'
import { CyberFlashcards } from '@/components/cyber/cyber-flashcards'
import { ModuleQuiz } from '@/components/cyber/module-quiz'
import { SafeOrUnsafe } from '@/components/cyber/activities/safe-or-unsafe'
import { PasswordLab } from '@/components/cyber/activities/password-lab'
import { UrlInspector } from '@/components/cyber/activities/url-inspector'
import { OversharingHunt } from '@/components/cyber/activities/oversharing-hunt'
import { cn } from '@/lib/utils'

type Tab = 'lesson' | 'flashcards' | 'activity' | 'quiz'

export default function CyberModulePage() {
  const params = useParams<{ slug: string }>()
  const slug = params?.slug ?? ''
  const mod = getModule(slug)
  const prev = previousModule(slug)
  const { bySlug, isLoading } = useCyberProgress()
  const complete = useCompleteStep(slug)
  const { toast } = useToast()
  const p = bySlug(slug)

  const [tab, setTab] = useState<Tab>('lesson')
  const [pickedInitialTab, setPickedInitialTab] = useState(false)

  // Open on the first unfinished step once progress has loaded
  useEffect(() => {
    if (pickedInitialTab || isLoading || !p) return
    setPickedInitialTab(true)
    if (!p.lessonDone) setTab('lesson')
    else if (!p.activityDone) setTab('activity')
    else setTab('quiz')
  }, [p, isLoading, pickedInitialTab])

  if (!mod) {
    return (
      <div className="app-canvas px-5 py-16 text-center">
        <h1 className="text-xl font-bold text-ink mb-2">Module not found</h1>
        <Link href="/cyber" className="text-sm font-semibold text-gold-700 hover:underline">Back to the course</Link>
      </div>
    )
  }

  const level = LEVELS.find((l) => l.number === mod.level)
  const locked = !isLoading && p?.status === 'locked'

  function save(step: ProgressStep, score?: number) {
    complete.mutate(
      { step, score },
      {
        onSuccess: (d) => {
          if (d.pointsAwarded > 0) toast.success(`+${d.pointsAwarded} points`, 'Progress saved.')
        },
        onError: (e) => toast.error('Could not save progress', (e as Error).message),
      }
    )
  }

  const tabs: { id: Tab; label: string; icon: React.ElementType; done: boolean }[] = [
    { id: 'lesson', label: 'Lesson', icon: BookOpen, done: !!p?.lessonDone },
    { id: 'flashcards', label: 'Flashcards', icon: Layers, done: !!p?.flashcardsDone },
    { id: 'activity', label: 'Activity', icon: Gamepad2, done: !!p?.activityDone },
    { id: 'quiz', label: 'Quiz', icon: ClipboardCheck, done: p?.status === 'passed' },
  ]

  const activity = mod.activity

  return (
    <div className="app-canvas px-5 py-7 lg:px-9 lg:py-9">
      <div className="max-w-4xl mx-auto">
        <Link href="/cyber" className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink-muted hover:text-ink mb-5">
          <ArrowLeft className="h-3.5 w-3.5" /> Cyber Security course
        </Link>

        {/* Header */}
        <div className="mb-6">
          <p className="label-eyebrow mb-2">
            Level {mod.level} · {level?.title} · Module {mod.number}
          </p>
          <h1 className="display text-3xl sm:text-4xl mb-2">{mod.title}</h1>
          <p className="text-sm text-ink-secondary max-w-2xl leading-relaxed">{mod.summary}</p>
          <p className="flex items-center gap-3 mt-3 text-xs text-ink-faint">
            <span className="flex items-center gap-1"><Clock className="h-3.5 w-3.5" /> ~{mod.minutes} min</span>
            {p?.status === 'passed' && (
              <span className="flex items-center gap-1 font-semibold text-success">
                <CheckCircle2 className="h-3.5 w-3.5" /> Passed · best {p.bestQuizScore}%
              </span>
            )}
          </p>
        </div>

        {locked ? (
          <div className="surface-card p-10 text-center">
            <span className="h-12 w-12 rounded-2xl bg-black/[0.04] flex items-center justify-center mx-auto mb-4">
              <Lock className="h-5 w-5 text-ink-faint" />
            </span>
            <h2 className="font-bold text-ink mb-1.5">This module is locked</h2>
            <p className="text-sm text-ink-muted mb-5 max-w-sm mx-auto">
              Pass the quiz in {prev ? `Module ${prev.number}: ${prev.title}` : 'the previous module'} (70% or more) to unlock it.
            </p>
            {prev && (
              <Link href={`/cyber/${prev.slug}`} className="btn-grad inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold">
                Go to Module {prev.number}
              </Link>
            )}
          </div>
        ) : (
          <>
            {/* Step tabs */}
            <div className="grid grid-cols-4 gap-1.5 p-1.5 rounded-2xl bg-white border border-line-warm mb-6">
              {tabs.map((t, i) => (
                <button
                  key={t.id}
                  onClick={() => setTab(t.id)}
                  className={cn(
                    'flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-2 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-colors',
                    tab === t.id ? 'bg-gold-50 text-gold-700 border border-gold-200' : 'text-ink-muted hover:text-ink border border-transparent'
                  )}
                >
                  {t.done ? <CheckCircle2 className="h-4 w-4 text-success" /> : <t.icon className="h-4 w-4" />}
                  <span><span className="hidden sm:inline">{i + 1}. </span>{t.label}</span>
                </button>
              ))}
            </div>

            {tab === 'lesson' && (
              <LessonView
                module={mod}
                done={!!p?.lessonDone}
                saving={complete.isPending}
                onComplete={() => { save('lesson'); setTab('flashcards'); window.scrollTo({ top: 0 }) }}
              />
            )}

            {tab === 'flashcards' && (
              <div>
                <p className="text-sm text-ink-muted mb-5">
                  Optional revision. Tap a card to flip it, then mark whether you knew it. Cards you need to review come back round.
                </p>
                <CyberFlashcards cards={mod.flashcards} done={!!p?.flashcardsDone} onComplete={() => save('flashcards')} />
              </div>
            )}

            {tab === 'activity' && (
              <div>
                <h2 className="text-lg font-bold text-ink mb-1">{activity.title}</h2>
                <p className="text-sm text-ink-muted mb-5 max-w-2xl">{activity.intro}</p>
                {activity.kind === 'safe-or-unsafe' && (
                  <SafeOrUnsafe items={activity.items} onComplete={(s) => save('activity', s)} />
                )}
                {activity.kind === 'password-lab' && (
                  <PasswordLab onComplete={(s) => save('activity', s)} />
                )}
                {activity.kind === 'url-inspector' && (
                  <UrlInspector rounds={activity.rounds} onComplete={(s) => save('activity', s)} />
                )}
                {activity.kind === 'oversharing-hunt' && (
                  <OversharingHunt
                    profileName={activity.profileName}
                    profileBio={activity.profileBio}
                    posts={activity.posts}
                    onComplete={(s) => save('activity', s)}
                  />
                )}
                {p?.activityDone && (
                  <div className="flex justify-end mt-6">
                    <button onClick={() => setTab('quiz')} className="btn-grad inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold">
                      Go to the quiz <ClipboardCheck className="h-4 w-4" />
                    </button>
                  </div>
                )}
              </div>
            )}

            {tab === 'quiz' && (
              <div>
                <p className="text-sm text-ink-muted mb-5">
                  10 questions. Score 70% or more to pass{mod.number < 4 ? ' and unlock the next module' : ''}. You can retake it as many times as you like.
                </p>
                <ModuleQuiz slug={mod.slug} />
              </div>
            )}
          </>
        )}
      </div>
    </div>
  )
}

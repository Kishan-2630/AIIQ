'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import { ArrowLeft, ArrowRight, CheckCircle2, RotateCcw, Award, Loader2 } from 'lucide-react'
import type { PublicQuizQuestion } from '@/lib/cyber/types'
import { PASS_MARK } from '@/lib/cyber/types'
import { CYBER_PROGRESS_KEY } from '@/hooks/useCyberProgress'
import { cn } from '@/lib/utils'
import { Verdict } from '@/components/accessibility/verdict'
import { SpeakButton } from '@/components/accessibility/speak-button'

interface QuizResult {
  score: number
  correct: number
  total: number
  passed: boolean
  pointsAwarded: number
  badge: { name: string; description: string } | null
  nextModule: { slug: string; title: string } | null
  results: { id: string; selectedIndex: number | null; correctIndex: number; correct: boolean; explanation: string }[]
}

export function ModuleQuiz({ slug }: { slug: string }) {
  const qc = useQueryClient()
  const [attemptKey, setAttemptKey] = useState(0)
  const [index, setIndex] = useState(0)
  const [answers, setAnswers] = useState<Record<string, number>>({})
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [result, setResult] = useState<QuizResult | null>(null)

  const { data, isLoading, error: loadError } = useQuery({
    queryKey: ['cyber', 'quiz', slug, attemptKey],
    queryFn: async () => {
      const res = await fetch(`/api/cyber/modules/${slug}/quiz`)
      const json = await res.json().catch(() => ({}))
      if (!res.ok) throw new Error(json.error || 'Could not load the quiz')
      return json.data as { questions: PublicQuizQuestion[]; passMark: number }
    },
    staleTime: Infinity,
  })

  if (isLoading) {
    return <div className="surface-card p-10 flex justify-center"><Loader2 className="h-6 w-6 animate-spin text-ink-faint" /></div>
  }
  if (loadError || !data) {
    return (
      <div className="surface-card p-8 text-center">
        <p className="text-sm text-danger font-semibold mb-1">The quiz is not available right now.</p>
        <p className="text-sm text-ink-muted">{(loadError as Error)?.message}</p>
      </div>
    )
  }

  const questions = data.questions
  const q = questions[index]
  const allAnswered = questions.every((qq) => answers[qq.id] !== undefined)

  async function submit() {
    setSubmitting(true)
    setError(null)
    try {
      const res = await fetch(`/api/cyber/modules/${slug}/quiz`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ answers }),
      })
      const json = await res.json().catch(() => ({}))
      if (!res.ok) throw new Error(json.error || 'Could not submit the quiz')
      setResult(json.data)
      qc.invalidateQueries({ queryKey: CYBER_PROGRESS_KEY })
      window.scrollTo({ top: 0, behavior: 'smooth' })
    } catch (e) {
      setError((e as Error).message)
    } finally {
      setSubmitting(false)
    }
  }

  function retry() {
    setAnswers({}); setIndex(0); setResult(null); setError(null)
    setAttemptKey((k) => k + 1)
  }

  // ── Results ────────────────────────────────────────────────────────────────
  if (result) {
    return (
      <div className="space-y-5">
        <div className={cn('rounded-[1.25rem] border p-6 sm:p-8 text-center', result.passed ? 'bg-success-tint border-success/30' : 'bg-warning-tint border-warning/30')}>
          <p className="label-eyebrow mb-2">{result.passed ? 'Module passed' : 'Not passed yet'}</p>
          <p className="text-5xl font-black text-ink mb-1">{result.score}%</p>
          <p className="text-sm text-ink-secondary">
            {result.correct} of {result.total} correct · pass mark {data.passMark}%
            {result.pointsAwarded > 0 && <> · <span className="font-bold text-gold-700">+{result.pointsAwarded} points</span></>}
          </p>
          {result.badge && (
            <div className="mt-5 inline-flex items-center gap-3 rounded-xl bg-white border border-gold-200 px-4 py-3">
              <Award className="h-6 w-6 text-gold-deep" />
              <div className="text-left">
                <p className="text-sm font-bold text-ink">Badge earned: {result.badge.name}</p>
                <p className="text-xs text-ink-muted">{result.badge.description}</p>
              </div>
            </div>
          )}
          <div className="flex flex-wrap justify-center gap-3 mt-6">
            <button onClick={retry} className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold border border-line-warm bg-white hover:border-gold-300">
              <RotateCcw className="h-4 w-4" /> {result.passed ? 'Retake quiz' : 'Try again'}
            </button>
            {result.passed && result.nextModule && (
              <Link href={`/cyber/${result.nextModule.slug}`} className="btn-grad inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold">
                Next: {result.nextModule.title} <ArrowRight className="h-4 w-4" />
              </Link>
            )}
            {result.passed && !result.nextModule && (
              <Link href="/cyber" className="btn-grad inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold">
                Back to course <ArrowRight className="h-4 w-4" />
              </Link>
            )}
          </div>
          {!result.passed && (
            <p className="text-xs text-ink-muted mt-4">Tip: revisit the lesson sections for the questions you missed below, then try again.</p>
          )}
        </div>

        <h3 className="text-sm font-bold text-ink px-1">Review your answers</h3>
        <div className="space-y-3">
          {questions.map((qq, i) => {
            const r = result.results.find((x) => x.id === qq.id)
            if (!r) return null
            return (
              <div key={qq.id} className="surface-card p-5">
                <div className="flex gap-3">
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-3 mb-2">
                      <p className="text-sm font-semibold text-ink">{i + 1}. {qq.prompt}</p>
                      <Verdict correct={r.correct} />
                    </div>
                    {!r.correct && r.selectedIndex !== null && (
                      <p className="text-xs text-danger mb-1">Your answer: {qq.options[r.selectedIndex]}</p>
                    )}
                    <p className="text-xs text-success font-semibold mb-2">Correct answer: {qq.options[r.correctIndex]}</p>
                    <div className="flex items-start gap-3">
                      <p className="text-sm text-ink-secondary leading-relaxed flex-1">{r.explanation}</p>
                      <SpeakButton showLabel={false} label="Read explanation" text={r.explanation} />
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    )
  }

  // ── Question view ──────────────────────────────────────────────────────────
  return (
    <div className="max-w-2xl mx-auto">
      <div className="flex items-center justify-between text-xs text-ink-muted mb-3">
        <span>Question {index + 1} of {questions.length}</span>
        <span>Pass mark {PASS_MARK}%</span>
      </div>
      <div className="flex gap-1 mb-5">
        {questions.map((qq, i) => (
          <button
            key={qq.id}
            onClick={() => setIndex(i)}
            aria-label={`Go to question ${i + 1}${answers[qq.id] !== undefined ? ' (answered)' : ''}`}
            aria-current={i === index ? 'step' : undefined}
            className={cn(
              'h-1.5 flex-1 rounded-full transition-colors',
              i === index ? 'bg-gold-deep' : answers[qq.id] !== undefined ? 'bg-gold-light' : 'bg-black/[0.08]'
            )}
          />
        ))}
      </div>

      <div className="surface-card p-5 sm:p-7">
        <div className="flex items-center justify-between gap-3 mb-2">
          <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.12em] text-ink-faint">
            {q.type === 'true_false' ? 'True or false' : q.type === 'scenario' ? 'Scenario' : 'Multiple choice'}
          </p>
          <SpeakButton
            label="Read question"
            text={[
              q.scenario ?? '',
              q.prompt,
              ...q.options.map((o, i) => `Option ${String.fromCharCode(65 + i)}: ${o}.`),
            ].join(' ')}
          />
        </div>
        {q.scenario && (
          <div className="rounded-xl border border-line-warm bg-slate-50 p-4 mb-4 text-sm text-ink-secondary leading-relaxed">
            {q.scenario}
          </div>
        )}
        <p className="text-lg font-bold text-ink mb-5 leading-snug">{q.prompt}</p>

        <div className="space-y-2.5">
          {q.options.map((opt, i) => {
            const picked = answers[q.id] === i
            return (
              <button
                key={i}
                onClick={() => setAnswers((a) => ({ ...a, [q.id]: i }))}
                aria-pressed={picked}
                className={cn(
                  'w-full flex items-center gap-3 text-left px-4 py-3 rounded-xl border text-sm transition-colors',
                  picked ? 'bg-gold-50 border-gold-300 text-ink font-semibold' : 'bg-white border-line-warm text-ink-secondary hover:border-gold-300'
                )}
              >
                <span className={cn(
                  'h-6 w-6 rounded-full border flex items-center justify-center text-[0.6875rem] font-bold flex-shrink-0',
                  picked ? 'border-gold-deep bg-gold-deep text-white' : 'border-line-warm text-ink-muted'
                )}>
                  {String.fromCharCode(65 + i)}
                </span>
                {opt}
              </button>
            )
          })}
        </div>
      </div>

      {error && <p className="text-sm text-danger mt-3">{error}</p>}

      <div className="flex items-center justify-between mt-4">
        <button
          onClick={() => setIndex((i) => Math.max(0, i - 1))}
          disabled={index === 0}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold border border-line-warm bg-white hover:border-gold-300 disabled:opacity-40"
        >
          <ArrowLeft className="h-4 w-4" /> Back
        </button>
        {index < questions.length - 1 ? (
          <button
            onClick={() => setIndex((i) => i + 1)}
            disabled={answers[q.id] === undefined}
            className="btn-grad inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold disabled:opacity-40"
          >
            Next <ArrowRight className="h-4 w-4" />
          </button>
        ) : (
          <button
            onClick={submit}
            disabled={!allAnswered || submitting}
            className="btn-grad inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold disabled:opacity-40"
          >
            {submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : <CheckCircle2 className="h-4 w-4" />}
            Submit quiz
          </button>
        )}
      </div>
      {index === questions.length - 1 && !allAnswered && (
        <p className="text-xs text-ink-faint text-right mt-2">Answer every question to submit.</p>
      )}
    </div>
  )
}

'use client'

import { CheckCircle2, Lightbulb, Target, UserRound, BookMarked } from 'lucide-react'
import type { CyberModule, LessonBlock } from '@/lib/cyber/types'
import { SpeakButton } from '@/components/accessibility/speak-button'

function blockText(b: LessonBlock): string {
  switch (b.type) {
    case 'p': return b.text
    case 'list': return b.items.join('. ')
    case 'example': return `Real-life example: ${b.title}. ${b.text}`
    case 'tip': return `Tip: ${b.text}`
  }
}

function sectionText(s: CyberModule['sections'][number], n: number) {
  return [`Section ${n}. ${s.heading}.`, ...s.blocks.map(blockText)].join(' ')
}

function Block({ block }: { block: LessonBlock }) {
  switch (block.type) {
    case 'p':
      return <p className="text-[0.9375rem] text-ink-secondary leading-relaxed">{block.text}</p>
    case 'list':
      return (
        <ul className="space-y-2">
          {block.items.map((item, i) => (
            <li key={i} className="flex gap-2.5 text-[0.9375rem] text-ink-secondary leading-relaxed">
              <span className="mt-2 h-1.5 w-1.5 rounded-full bg-gold-deep flex-shrink-0" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      )
    case 'example':
      return (
        <div className="rounded-xl border border-line-warm bg-slate-50 p-4">
          <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.12em] text-ink-muted mb-2">
            <UserRound className="h-3.5 w-3.5" /> Real-life example · {block.title}
          </p>
          <p className="text-sm text-ink-secondary leading-relaxed">{block.text}</p>
        </div>
      )
    case 'tip':
      return (
        <div className="flex gap-3 rounded-xl border border-gold-200 bg-gold-50 p-4">
          <Lightbulb className="h-4 w-4 text-gold-700 flex-shrink-0 mt-0.5" />
          <p className="text-sm text-ink-secondary leading-relaxed">{block.text}</p>
        </div>
      )
  }
}

export function LessonView({
  module, done, onComplete, saving,
}: {
  module: CyberModule
  done: boolean
  onComplete: () => void
  saving: boolean
}) {
  return (
    <div className="space-y-6">
      {/* Objectives */}
      <div className="surface-card p-5 sm:p-6">
        <div className="flex items-start justify-between gap-3 mb-3">
          <h3 className="flex items-center gap-2 text-sm font-bold text-ink">
            <Target className="h-4 w-4 text-gold-deep" /> By the end of this module you will be able to
          </h3>
          <SpeakButton
            label="Read whole lesson"
            getText={() => [
              `${module.title}. By the end of this module you will be able to: ${module.objectives.join('. ')}.`,
              ...module.sections.map((s, i) => sectionText(s, i + 1)),
              `Key takeaways: ${module.takeaways.join('. ')}.`,
            ].join(' ')}
          />
        </div>
        <ul className="space-y-2">
          {module.objectives.map((o, i) => (
            <li key={i} className="flex gap-2.5 text-sm text-ink-secondary">
              <CheckCircle2 className="h-4 w-4 text-gold-700 flex-shrink-0 mt-0.5" />
              {o}
            </li>
          ))}
        </ul>
      </div>

      {/* Sections */}
      <article className="surface-card p-5 sm:p-8 space-y-9">
        {module.sections.map((section, si) => (
          <section key={si} className="space-y-4">
            <div className="flex items-start justify-between gap-3">
              <h2 className="text-xl font-black text-ink tracking-tight">
                <span className="text-gold-deep mr-2">{si + 1}.</span>
                {section.heading}
              </h2>
              <SpeakButton showLabel={false} label={`Read section ${si + 1} aloud`} text={sectionText(section, si + 1)} />
            </div>
            {section.blocks.map((b, bi) => <Block key={bi} block={b} />)}
          </section>
        ))}
      </article>

      {/* Key takeaways */}
      <div className="rounded-[1.25rem] border border-gold-200 bg-gold-50 p-5 sm:p-6">
        <div className="flex items-start justify-between gap-3 mb-3">
          <h3 className="text-sm font-bold text-ink">Key takeaways</h3>
          <SpeakButton showLabel={false} label="Read key takeaways" text={`Key takeaways. ${module.takeaways.join('. ')}.`} />
        </div>
        <ul className="space-y-2">
          {module.takeaways.map((t, i) => (
            <li key={i} className="flex gap-2.5 text-sm text-ink-secondary leading-relaxed">
              <CheckCircle2 className="h-4 w-4 text-success flex-shrink-0 mt-0.5" />
              {t}
            </li>
          ))}
        </ul>
      </div>

      {/* Sources */}
      <div className="px-1">
        <p className="flex items-center gap-1.5 text-[0.6875rem] font-semibold uppercase tracking-[0.12em] text-ink-faint mb-1.5">
          <BookMarked className="h-3.5 w-3.5" /> Based on
        </p>
        <ul className="text-xs text-ink-muted space-y-0.5">
          {module.sources.map((s, i) => <li key={i}>{s}</li>)}
        </ul>
      </div>

      <div className="flex justify-end">
        {done ? (
          <span className="inline-flex items-center gap-2 text-sm font-semibold text-success">
            <CheckCircle2 className="h-4 w-4" /> Lesson complete
          </span>
        ) : (
          <button
            onClick={onComplete}
            disabled={saving}
            className="btn-grad inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold disabled:opacity-60"
          >
            <CheckCircle2 className="h-4 w-4" />
            {saving ? 'Saving…' : 'I have read this lesson'}
          </button>
        )}
      </div>
    </div>
  )
}

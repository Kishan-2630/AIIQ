import { BookOpen, Layers, Gamepad2, ClipboardCheck } from 'lucide-react'
import type { ModuleProgressView } from '@/lib/cyber/types'
import { cn } from '@/lib/utils'

/** Four small icons showing which steps of a module are done. */
export function StepDots({ p }: { p?: ModuleProgressView }) {
  const steps = [
    { icon: BookOpen, done: !!p?.lessonDone, label: 'Lesson' },
    { icon: Layers, done: !!p?.flashcardsDone, label: 'Flashcards' },
    { icon: Gamepad2, done: !!p?.activityDone, label: 'Activity' },
    { icon: ClipboardCheck, done: p?.status === 'passed', label: 'Quiz' },
  ]
  return (
    <div className="flex items-center gap-1.5">
      {steps.map((s) => (
        <span
          key={s.label}
          title={`${s.label}${s.done ? ' — done' : ''}`}
          className={cn(
            'h-6 w-6 rounded-md flex items-center justify-center border',
            s.done ? 'bg-success-tint border-success/30 text-success' : 'bg-white border-line-warm text-ink-faint'
          )}
        >
          <s.icon className="h-3.5 w-3.5" />
        </span>
      ))}
    </div>
  )
}

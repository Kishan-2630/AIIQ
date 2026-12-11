import { CheckCircle2, XCircle } from 'lucide-react'
import { cn } from '@/lib/utils'

/**
 * Right/wrong is never shown by colour alone (WCAG 1.4.1): every verdict
 * carries an icon and the word "Correct" or "Wrong".
 */
export function Verdict({
  correct,
  className,
  size = 'sm',
  correctLabel = 'Correct',
  wrongLabel = 'Wrong',
}: {
  correct: boolean
  className?: string
  size?: 'xs' | 'sm'
  correctLabel?: string
  wrongLabel?: string
}) {
  const Icon = correct ? CheckCircle2 : XCircle
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 rounded-full border font-bold flex-shrink-0',
        size === 'xs' ? 'px-1.5 py-0.5 text-[0.625rem]' : 'px-2 py-0.5 text-xs',
        correct ? 'border-success/40 bg-success-tint text-success' : 'border-danger/40 bg-danger-tint text-danger',
        className
      )}
    >
      <Icon className={size === 'xs' ? 'h-3 w-3' : 'h-3.5 w-3.5'} aria-hidden />
      {correct ? correctLabel : wrongLabel}
    </span>
  )
}

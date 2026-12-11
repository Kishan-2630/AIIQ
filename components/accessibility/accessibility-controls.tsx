'use client'

import { useId } from 'react'
import {
  Minus, Plus, RotateCcw, Check, Glasses, BookOpenText, Palette, Leaf,
  Eye, Type, Contrast, ScanLine, Volume1, Volume2, Gauge, Timer, Wind, Sun, Moon, Monitor,
  type LucideIcon,
} from 'lucide-react'
import { useAccessibility } from '@/hooks/useAccessibility'
import {
  TEXT_SCALES, TIMER_LABEL, SPEECH_RATES, SPEECH_VOLUMES, A11Y_PROFILES, profileActive, changedCount,
  type AccessibilitySettings, type TimerMode, type ThemeMode,
} from '@/lib/accessibility'
import { cn } from '@/lib/utils'

type ToggleKey = 'colourBlind' | 'highContrast' | 'dyslexia' | 'readingGuide' | 'reduceMotion'

const TOGGLE: Record<ToggleKey, { label: string; desc: string; icon: LucideIcon }> = {
  highContrast: { label: 'High contrast', desc: 'Darker text, stronger borders and a thicker focus outline.', icon: Contrast },
  colourBlind: { label: 'Colour-blind mode', desc: 'Swaps green and red for blue and orange, which colour-blind people can tell apart.', icon: Palette },
  dyslexia: { label: 'Dyslexia-friendly text', desc: 'A clearer font (Lexend) with wider letter, word and line spacing.', icon: Type },
  readingGuide: { label: 'Reading guide', desc: 'Dims the page except a band that follows your pointer or keyboard, so you keep your place.', icon: ScanLine },
  reduceMotion: { label: 'Reduce motion', desc: 'Turns off animations and slide effects. Your device setting is always respected too.', icon: Wind },
}

const PROFILE_ICON: Record<string, LucideIcon> = {
  'low-vision': Glasses,
  dyslexia: BookOpenText,
  'colour-blind': Palette,
  calm: Leaf,
}

const TIMER_DESC: Record<TimerMode, string> = {
  standard: 'The normal time per question.',
  extra: 'Half as much time again on every question.',
  double: 'Twice the time on every question.',
  off: 'No countdown. You are never moved on before you are ready.',
}

/* Mini previews use fixed colours: they show what each theme looks like,
   whatever theme is active now. */
const THEMES: { value: ThemeMode; label: string; icon: LucideIcon; bg: string; card: string; line: string; dot: string }[] = [
  { value: 'light', label: 'Light', icon: Sun, bg: '#e4e3e0', card: '#ffffff', line: '#111111', dot: '#966840' },
  { value: 'dark', label: 'Dark', icon: Moon, bg: '#141311', card: '#1f1d1b', line: '#f2efe9', dot: '#e4c49c' },
  { value: 'system', label: 'Match device', icon: Monitor, bg: 'linear-gradient(135deg,#e4e3e0 50%,#141311 50%)', card: 'transparent', line: '#966840', dot: '#966840' },
]

/* ─── Building blocks ─────────────────────────────────────────────────────── */

function Switch({ checked, labelledBy, describedBy, onChange }: {
  checked: boolean
  labelledBy: string
  describedBy?: string
  onChange: (v: boolean) => void
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-labelledby={labelledBy}
      aria-describedby={describedBy}
      onClick={() => onChange(!checked)}
      className={cn(
        'relative inline-flex h-7 w-12 flex-shrink-0 items-center rounded-full border-2 transition-colors',
        checked ? 'bg-gold-deep border-gold-deep' : 'bg-slate-200 border-slate-300'
      )}
    >
      <span
        aria-hidden
        className={cn(
          'inline-flex h-5 w-5 items-center justify-center rounded-full shadow transition-transform',
          checked ? 'translate-x-[1.375rem] bg-[#fff] text-[#85592f]' : 'translate-x-[0.125rem] bg-[#fff]'
        )}
      >
        {checked && <Check className="h-3 w-3" strokeWidth={3.5} />}
      </span>
    </button>
  )
}

function IconTile({ icon: Icon, active }: { icon: LucideIcon; active?: boolean }) {
  return (
    <span
      aria-hidden
      className={cn(
        'inline-flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-xl border transition-colors',
        active ? 'border-gold-200 bg-gold-50 text-gold-700' : 'border-line-soft bg-slate-50 text-ink-muted'
      )}
    >
      <Icon className="h-[1.125rem] w-[1.125rem]" />
    </span>
  )
}

function ToggleRow({ k, compact }: { k: ToggleKey; compact: boolean }) {
  const s = useAccessibility()
  const id = useId()
  const t = TOGGLE[k]
  return (
    /* The whole row is a <label>, so a click anywhere on it flips the switch. */
    <label className="flex cursor-pointer items-center gap-3 rounded-xl px-2 py-2.5 -mx-2 hover:bg-black/[0.03]">
      <IconTile icon={t.icon} active={s[k]} />
      <span className="min-w-0 flex-1">
        <span id={`${id}-l`} className="block text-sm font-semibold text-ink">{t.label}</span>
        {!compact && <span id={`${id}-d`} className="mt-0.5 block text-xs leading-relaxed text-ink-muted">{t.desc}</span>}
      </span>
      <Switch
        checked={s[k]}
        labelledBy={`${id}-l`}
        describedBy={compact ? undefined : `${id}-d`}
        onChange={(v) => s.set({ [k]: v } as Partial<AccessibilitySettings>)}
      />
    </label>
  )
}

function Choice<T extends string | number>({ name, value, current, onSelect, children, className, title }: {
  name: string
  value: T
  current: T
  onSelect: (v: T) => void
  children: React.ReactNode
  className?: string
  title?: string
}) {
  const on = value === current
  return (
    <label
      title={title}
      className={cn(
        'relative flex cursor-pointer items-center justify-center gap-1.5 rounded-xl border-2 px-2.5 py-2 text-xs font-semibold text-center transition-colors',
        'has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-[color:var(--focus-ring)]',
        on ? 'border-gold-deep bg-gold-50 text-gold-800' : 'border-line-warm bg-white text-ink-secondary hover:border-gold-300',
        className
      )}
    >
      <input type="radio" name={name} value={String(value)} checked={on} onChange={() => onSelect(value)} className="sr-only" />
      {on && <Check className="h-3.5 w-3.5 flex-shrink-0" strokeWidth={3} aria-hidden />}
      {children}
    </label>
  )
}

function Section({ icon: Icon, title, children }: { icon: LucideIcon; title: string; children: React.ReactNode }) {
  return (
    <section className="pt-4">
      <h3 className="mb-1.5 flex items-center gap-1.5 text-[0.6875rem] font-bold uppercase tracking-[0.14em] text-ink-muted">
        <Icon className="h-3.5 w-3.5" aria-hidden /> {title}
      </h3>
      {children}
    </section>
  )
}

/* ─── Panel ───────────────────────────────────────────────────────────────── */

export function AccessibilityControls({ compact = false }: { compact?: boolean }) {
  const s = useAccessibility()
  const uid = useId()
  const scaleIndex = TEXT_SCALES.findIndex((v) => v >= s.textScale)
  const atMin = s.textScale <= TEXT_SCALES[0]
  const atMax = s.textScale >= TEXT_SCALES[TEXT_SCALES.length - 1]
  const changed = changedCount(s)
  const volIndex = Math.max(0, SPEECH_VOLUMES.findIndex((v) => v >= s.speechVolume))

  return (
    <div className="divide-y divide-line-soft [&>section]:pb-4">
      {/* Quick profiles */}
      <section className="!pt-0">
        <h3 className="mb-2 text-[0.6875rem] font-bold uppercase tracking-[0.14em] text-ink-muted">Quick profiles</h3>
        <div className="grid grid-cols-2 gap-2">
          {A11Y_PROFILES.map((p) => {
            const on = profileActive(s, p)
            const Icon = PROFILE_ICON[p.id]
            return (
              <button
                key={p.id}
                type="button"
                aria-pressed={on}
                onClick={() => s.toggleProfile(p)}
                className={cn(
                  'group flex items-start gap-2.5 rounded-xl border-2 p-2.5 text-left transition-colors',
                  on ? 'border-gold-deep bg-gold-50' : 'border-line-warm bg-white hover:border-gold-300'
                )}
              >
                <span
                  aria-hidden
                  className={cn(
                    'mt-0.5 inline-flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-lg',
                    on ? 'bg-gold-deep text-white' : 'bg-gold-50 text-gold-700'
                  )}
                >
                  {on ? <Check className="h-4 w-4" strokeWidth={3} /> : <Icon className="h-4 w-4" />}
                </span>
                <span className="min-w-0">
                  <span className={cn('block text-[0.8125rem] font-bold leading-tight', on ? 'text-gold-800' : 'text-ink')}>{p.label}</span>
                  <span className="mt-0.5 block text-[0.6875rem] leading-snug text-ink-muted">{p.desc}</span>
                </span>
              </button>
            )
          })}
        </div>
        {!compact && (
          <p className="mt-2 text-xs text-ink-muted">A profile is a shortcut. You can still change each setting below.</p>
        )}
      </section>

      {/* Display */}
      <Section icon={Eye} title="Display">
        <div className="py-2">
          <div className="flex items-center justify-between gap-3">
            <p id={`${uid}-size`} className="text-sm font-semibold text-ink">Text size</p>
            <span className="text-xs font-bold tabular-nums text-gold-700" aria-hidden>{s.textScale}%</span>
          </div>
          {!compact && <p className="mt-0.5 text-xs text-ink-muted">Up to twice as big. The page reflows so nothing is cut off.</p>}
          <div className="mt-2.5 flex items-center gap-2.5" role="group" aria-labelledby={`${uid}-size`}>
            <button
              type="button"
              onClick={s.smallerText}
              disabled={atMin}
              aria-label="Make text smaller"
              className="inline-flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl border-2 border-line-warm bg-white text-ink hover:border-gold-300 disabled:opacity-40"
            >
              <span className="text-xs font-black">A</span><Minus className="h-3 w-3" aria-hidden />
            </button>
            {/* Level meter: one bar per step, filled up to the current size. */}
            <div className="flex flex-1 items-end gap-1" aria-hidden>
              {TEXT_SCALES.map((v, i) => (
                <span
                  key={v}
                  className={cn('flex-1 rounded-full transition-colors', i <= scaleIndex ? 'bg-gold-deep' : 'bg-slate-200')}
                  style={{ height: `${0.375 + i * 0.125}rem` }}
                />
              ))}
            </div>
            <output aria-live="polite" className="sr-only">Text size {s.textScale}%</output>
            <button
              type="button"
              onClick={s.biggerText}
              disabled={atMax}
              aria-label="Make text bigger"
              className="inline-flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl border-2 border-line-warm bg-white text-ink hover:border-gold-300 disabled:opacity-40"
            >
              <span className="text-base font-black">A</span><Plus className="h-3.5 w-3.5" aria-hidden />
            </button>
          </div>
        </div>

        <fieldset className="py-2">
          <legend className="text-sm font-semibold text-ink">Theme</legend>
          {!compact && <p className="mt-0.5 text-xs text-ink-muted">Dark reduces glare, which helps with light sensitivity, migraine and late-night study.</p>}
          <div className="mt-2.5 grid grid-cols-3 gap-2">
            {THEMES.map((t) => {
              const on = s.theme === t.value
              return (
                <label
                  key={t.value}
                  className={cn(
                    'cursor-pointer rounded-xl border-2 p-1.5 transition-colors',
                    'has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-[color:var(--focus-ring)]',
                    on ? 'border-gold-deep bg-gold-50' : 'border-line-warm bg-white hover:border-gold-300'
                  )}
                >
                  <input type="radio" name={`${uid}-theme`} value={t.value} checked={on} onChange={() => s.set({ theme: t.value })} className="sr-only" />
                  <span aria-hidden className="block h-10 rounded-lg p-1.5" style={{ background: t.bg }}>
                    {t.card !== 'transparent' && (
                      <span className="block h-full rounded-md p-1" style={{ background: t.card }}>
                        <span className="block h-1 w-3/4 rounded-full" style={{ background: t.line }} />
                        <span className="mt-1 block h-1 w-1/2 rounded-full opacity-50" style={{ background: t.line }} />
                        <span className="mt-1 block h-1.5 w-1.5 rounded-full" style={{ background: t.dot }} />
                      </span>
                    )}
                  </span>
                  <span className={cn('mt-1.5 flex items-center justify-center gap-1 text-[0.6875rem] font-bold', on ? 'text-gold-800' : 'text-ink-secondary')}>
                    {on ? <Check className="h-3 w-3" strokeWidth={3} aria-hidden /> : <t.icon className="h-3 w-3" aria-hidden />}
                    {t.label}
                  </span>
                </label>
              )
            })}
          </div>
        </fieldset>

        <ToggleRow k="highContrast" compact={compact} />
        <ToggleRow k="colourBlind" compact={compact} />
      </Section>

      {/* Reading */}
      <Section icon={BookOpenText} title="Reading">
        <ToggleRow k="dyslexia" compact={compact} />
        <ToggleRow k="readingGuide" compact={compact} />
        <div className="py-2">
          <div className="flex items-center justify-between gap-3">
            <p id={`${uid}-vol`} className="flex items-center gap-1.5 text-sm font-semibold text-ink">
              <Volume2 className="h-4 w-4 text-ink-muted" aria-hidden /> Read-aloud volume
            </p>
            <span className="text-xs font-bold tabular-nums text-gold-700" aria-hidden>{Math.round(s.speechVolume * 100)}%</span>
          </div>
          {!compact && (
            <p className="mt-0.5 text-xs text-ink-muted">
              Changes the reading voice only. If you change it while a page is being read, it applies from the next sentence.
            </p>
          )}
          <div className="mt-2.5 flex items-center gap-2.5" role="group" aria-labelledby={`${uid}-vol`}>
            <button
              type="button"
              onClick={() => s.set({ speechVolume: SPEECH_VOLUMES[Math.max(0, volIndex - 1)] })}
              disabled={volIndex <= 0}
              aria-label="Read-aloud volume down"
              className="inline-flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl border-2 border-line-warm bg-white text-ink hover:border-gold-300 disabled:opacity-40"
            >
              <Volume1 className="h-4 w-4" aria-hidden />
            </button>
            <div className="flex flex-1 items-end gap-1" aria-hidden>
              {SPEECH_VOLUMES.map((v, i) => (
                <span
                  key={v}
                  className={cn('flex-1 rounded-full transition-colors', i <= volIndex ? 'bg-gold-deep' : 'bg-slate-200')}
                  style={{ height: `${0.375 + i * 0.1875}rem` }}
                />
              ))}
            </div>
            <output aria-live="polite" className="sr-only">Volume {Math.round(s.speechVolume * 100)}%</output>
            <button
              type="button"
              onClick={() => s.set({ speechVolume: SPEECH_VOLUMES[Math.min(SPEECH_VOLUMES.length - 1, volIndex + 1)] })}
              disabled={volIndex >= SPEECH_VOLUMES.length - 1}
              aria-label="Read-aloud volume up"
              className="inline-flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl border-2 border-line-warm bg-white text-ink hover:border-gold-300 disabled:opacity-40"
            >
              <Volume2 className="h-4 w-4" aria-hidden />
            </button>
          </div>
        </div>
        <fieldset className="py-2">
          <legend className="flex items-center gap-1.5 text-sm font-semibold text-ink">
            <Gauge className="h-4 w-4 text-ink-muted" aria-hidden /> Read-aloud speed
          </legend>
          {!compact && (
            <p className="mt-0.5 text-xs text-ink-muted">
              Look for the speaker button on lessons, questions and flashcards. It uses your browser&apos;s own voice and needs no account.
            </p>
          )}
          <div className="mt-2.5 grid grid-cols-3 gap-2">
            {SPEECH_RATES.map((r) => (
              <Choice key={r.value} name={`${uid}-rate`} value={r.value} current={s.speechRate} onSelect={(v) => s.set({ speechRate: v })}>
                {r.label}
              </Choice>
            ))}
          </div>
        </fieldset>
      </Section>

      {/* Time & motion */}
      <Section icon={Timer} title="Time & motion">
        <fieldset className="py-2">
          <legend className="text-sm font-semibold text-ink">Quiz timer</legend>
          {!compact && (
            <p className="mt-0.5 text-xs text-ink-muted">
              For students who need longer to read, or are reading in a second language. Extra time never costs you points.
            </p>
          )}
          <div className={cn('mt-2.5 grid gap-2', compact ? 'grid-cols-2' : 'grid-cols-2 sm:grid-cols-4')}>
            {(Object.keys(TIMER_LABEL) as TimerMode[]).map((m) => (
              <Choice key={m} name={`${uid}-timer`} value={m} current={s.timerMode} onSelect={(v) => s.set({ timerMode: v })} title={TIMER_DESC[m]}>
                {TIMER_LABEL[m]}
              </Choice>
            ))}
          </div>
          {!compact && (
            <p className="mt-2 text-xs text-ink-muted">{TIMER_DESC[s.timerMode]} Live Compete battles keep the same timer for every player, to stay fair.</p>
          )}
        </fieldset>
        <ToggleRow k="reduceMotion" compact={compact} />
      </Section>

      {changed > 0 && (
        <section className="flex items-center justify-between gap-3 pt-3 !pb-0">
          <span className="text-xs text-ink-muted">
            {changed} {changed === 1 ? 'setting' : 'settings'} changed
          </span>
          <button
            type="button"
            onClick={s.reset}
            className="inline-flex items-center gap-1.5 rounded-lg px-2 py-1.5 text-xs font-semibold text-ink-secondary hover:bg-black/[0.04] hover:text-ink"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden /> Reset all
          </button>
        </section>
      )}
    </div>
  )
}

'use client'

import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'
import {
  A11Y_STORAGE_KEY, A11Y_KEYS, DEFAULT_A11Y, TEXT_SCALES, profileActive,
  type AccessibilitySettings, type A11yProfile,
} from '@/lib/accessibility'

interface AccessibilityStore extends AccessibilitySettings {
  /** False until settings have been read from localStorage on the client. */
  hydrated: boolean
  set: (patch: Partial<AccessibilitySettings>) => void
  biggerText: () => void
  smallerText: () => void
  reset: () => void
  /** Turn a profile on, or off again if it is already fully on. */
  toggleProfile: (p: A11yProfile) => void
}

function stepScale(current: number, dir: 1 | -1) {
  const i = TEXT_SCALES.findIndex((s) => s >= current)
  const idx = i === -1 ? TEXT_SCALES.length - 1 : i
  const next = Math.max(0, Math.min(TEXT_SCALES.length - 1, idx + dir))
  return TEXT_SCALES[next]
}

export const useAccessibility = create<AccessibilityStore>()(
  persist(
    (set, get) => ({
      ...DEFAULT_A11Y,
      hydrated: false,
      set: (patch) => set(patch),
      biggerText: () => set({ textScale: stepScale(get().textScale, 1) }),
      smallerText: () => set({ textScale: stepScale(get().textScale, -1) }),
      reset: () => set({ ...DEFAULT_A11Y }),
      toggleProfile: (p) => {
        if (profileActive(get(), p)) {
          const off = Object.fromEntries(
            Object.keys(p.settings).map((k) => [k, DEFAULT_A11Y[k as keyof AccessibilitySettings]])
          ) as Partial<AccessibilitySettings>
          set(off)
        } else {
          set(p.settings)
        }
      },
    }),
    {
      name: A11Y_STORAGE_KEY,
      storage: createJSONStorage(() => localStorage),
      // Rehydrated from AccessibilitySync after mount, so server and client
      // render the same defaults first and React does not report a mismatch.
      skipHydration: true,
      partialize: (s) =>
        Object.fromEntries(A11Y_KEYS.map((k) => [k, s[k]])) as unknown as AccessibilitySettings,
      // Settings saved before a new option existed pick up its default.
      merge: (persisted, current) => ({ ...current, ...DEFAULT_A11Y, ...(persisted as Partial<AccessibilitySettings>) }),
      onRehydrateStorage: () => () => {
        useAccessibility.setState({ hydrated: true })
      },
    }
  )
)

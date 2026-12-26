'use client'

import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { useState } from 'react'
import { MotionConfig } from 'framer-motion'
import { useA11y } from '@/lib/a11y-store'
import { Toaster } from '@/components/ui/toaster'
import { A11yEffects } from '@/components/a11y/a11y-effects'
import { A11yPanel } from '@/components/a11y/a11y-panel'

export function Providers({ children }: { children: React.ReactNode }) {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            staleTime: 60 * 1000,
            retry: 1,
          },
        },
      })
  )

  const reduceMotion = useA11y((s) => s.reduceMotion)

  return (
    <QueryClientProvider client={queryClient}>
      {/* Framer Motion follows the setting, or the device's own preference when it is off. */}
      <MotionConfig reducedMotion={reduceMotion ? 'always' : 'user'}>
        {children}
        <Toaster />
        <A11yEffects />
        <A11yPanel />
      </MotionConfig>
    </QueryClientProvider>
  )
}

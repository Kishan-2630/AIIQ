'use client'

import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { useState } from 'react'
import { Toaster } from '@/components/ui/toaster'
import { AccessibilitySync } from '@/components/accessibility/accessibility-sync'
import { AccessibilityButton } from '@/components/accessibility/accessibility-button'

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

  return (
    <QueryClientProvider client={queryClient}>
      <AccessibilitySync>
        {children}
        <AccessibilityButton />
        <Toaster />
      </AccessibilitySync>
    </QueryClientProvider>
  )
}

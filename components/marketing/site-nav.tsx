'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { ThemeToggle } from '@/components/accessibility/theme-toggle'

const links = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/pricing', label: 'Pricing' },
]

export function SiteNav() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)

  return (
    <nav className="relative px-7 sm:px-12 pt-8">
      <div className="flex items-center justify-between gap-3">
        <Link
          href="/"
          className="flex-shrink-0 whitespace-nowrap text-lg font-black tracking-[0.18em] hover:opacity-60 transition-opacity"
        >
          AIIQ
        </Link>

        {/* Desktop links */}
        <div className="site-desktop-links hidden md:flex items-center gap-10">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={pathname === link.href ? 'page' : undefined}
              className={cn(
                'label-eyebrow transition-opacity',
                pathname === link.href
                  ? 'text-gold-700 underline decoration-2 underline-offset-8'
                  : 'text-ink hover:opacity-60'
              )}
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-2 sm:gap-5">
          <ThemeToggle />
          <Link
            href="/login"
            className="site-bar-login hidden sm:inline label-eyebrow text-ink hover:opacity-50 transition-opacity"
          >
            Log in
          </Link>
          <Link href="/signup" className="site-bar-cta btn-pill whitespace-nowrap px-4 sm:px-6 py-2.5">
            Get started
          </Link>

          {/* Mobile toggle */}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            className="site-menu-toggle md:hidden h-9 w-9 -mr-1 flex flex-shrink-0 items-center justify-center rounded-full hover:bg-black/[0.04] transition-colors"
          >
            {open ? <X className="h-4.5 w-4.5" /> : <Menu className="h-4.5 w-4.5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="site-mobile-menu md:hidden mt-5 pb-1 flex flex-col gap-1 border-t border-line-soft pt-4 animate-slide-down">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              aria-current={pathname === link.href ? 'page' : undefined}
              className={cn(
                'label-eyebrow py-2.5 transition-opacity',
                pathname === link.href ? 'text-gold-700' : 'text-ink hover:opacity-60'
              )}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/login"
            onClick={() => setOpen(false)}
            className="site-menu-login label-eyebrow py-2.5 text-ink hover:opacity-50 transition-opacity sm:hidden"
          >
            Log in
          </Link>
          <Link
            href="/signup"
            onClick={() => setOpen(false)}
            className="site-menu-cta hidden label-eyebrow py-2.5 text-ink hover:opacity-50 transition-opacity"
          >
            Get started
          </Link>
        </div>
      )}
    </nav>
  )
}

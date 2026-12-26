'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, X } from 'lucide-react'
import LogoMark from '@/components/LogoMark'
import { cn } from '@/lib/utils'

const links = [
  { name: 'Get care', href: '/get-care' },
  { name: 'About', href: '/about' },
  { name: 'Volunteer', href: '/volunteer' },
  { name: 'Partner', href: '/partner' },
  { name: 'Donate', href: '/donate' },
]

function Brand({ onClick }: { onClick?: () => void }) {
  return (
    <Link href="/" onClick={onClick} className="flex min-h-[44px] items-center gap-2.5 text-base font-semibold sm:text-lg">
      <LogoMark className="h-8 w-9 flex-shrink-0" />
      Restoring Hope Clinic
    </Link>
  )
}

export default function Header() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const menuButton = useRef<HTMLButtonElement>(null)
  const closeButton = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => setOpen(false), [pathname])

  useEffect(() => {
    if (!open) return
    const opener = menuButton.current
    document.body.style.overflow = 'hidden'
    closeButton.current?.focus()
    const wide = window.matchMedia('(min-width: 1024px)')
    const onWide = () => wide.matches && setOpen(false)
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    wide.addEventListener('change', onWide)
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      wide.removeEventListener('change', onWide)
      window.removeEventListener('keydown', onKey)
      opener?.focus({ preventScroll: true })
    }
  }, [open])

  return (
    <>
      <header
        className={cn(
          'sticky top-0 z-40 h-16 transition-colors duration-300',
          scrolled ? 'bg-paper text-night shadow-[0_1px_0_rgba(22,35,58,.1)]' : 'text-cream'
        )}
      >
        <nav className="container-padding mx-auto flex h-full max-w-7xl items-center justify-between gap-6" aria-label="Main">
          <Brand />
          <button
            ref={menuButton}
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            aria-expanded={open}
            className="-mr-2.5 flex h-11 w-11 touch-manipulation items-center justify-center rounded-full lg:hidden"
          >
            <Menu className="h-6 w-6" aria-hidden="true" />
          </button>
          <div className="hidden items-center gap-8 lg:flex">
            {links.map((link) =>
              link.href === '/donate' ? (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    'rounded-full px-5 py-2.5 text-sm font-semibold transition-colors',
                    scrolled ? 'bg-night text-cream hover:bg-blue-700' : 'bg-cream text-night hover:bg-lantern-light'
                  )}
                >
                  {link.name}
                </Link>
              ) : (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={pathname === link.href ? 'page' : undefined}
                  className="border-b-2 border-transparent py-1 text-sm font-semibold transition-colors hover:border-current aria-[current=page]:border-orange-400"
                >
                  {link.name}
                </Link>
              )
            )}
          </div>
        </nav>
      </header>

      {/* Outside <header>, so the header can never clip it */}
      {open && (
        <div role="dialog" aria-modal="true" aria-label="Menu" className="fixed inset-0 z-50 overflow-y-auto overscroll-contain bg-night text-cream lg:hidden">
          <div className="container-padding flex min-h-full flex-col pb-[max(2rem,env(safe-area-inset-bottom))]">
            <div className="flex h-16 flex-shrink-0 items-center justify-between">
              <Brand onClick={() => setOpen(false)} />
              <button
                ref={closeButton}
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close menu"
                className="-mr-2.5 flex h-11 w-11 touch-manipulation items-center justify-center rounded-full"
              >
                <X className="h-6 w-6" aria-hidden="true" />
              </button>
            </div>
            <nav className="my-auto flex flex-col py-6" aria-label="Mobile">
              {[{ name: 'Home', href: '/' }, ...links].map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  aria-current={pathname === link.href ? 'page' : undefined}
                  className="py-2 font-display text-[clamp(2rem,10vw,2.75rem)] italic leading-tight aria-[current=page]:text-lantern"
                >
                  {link.name}
                </Link>
              ))}
            </nav>
          </div>
        </div>
      )}
    </>
  )
}

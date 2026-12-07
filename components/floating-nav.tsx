'use client'

import { useEffect, useRef, useState } from 'react'
import { LazyMotion, domAnimation, m, AnimatePresence } from 'motion/react'
import { useSafeReducedMotion } from '@/lib/use-safe-reduced-motion'
import { ArrowUpRightIcon, MenuIcon, XIcon } from 'lucide-react'

const NAV_ITEMS = [
  { id: 'experience', label: 'Experience', href: '#experience' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'awards', label: 'Awards', href: '#awards' },
  { id: 'contact', label: 'Contact', href: '#contact' }
] as const

const OBSERVED_IDS = ['top', 'experience', 'projects', 'skills', 'awards', 'contact']

export function FloatingNav() {
  const reduceMotion = useSafeReducedMotion()
  const [scrolled, setScrolled] = useState(false)
  const [activeId, setActiveId] = useState<string>('top')
  const [menuOpen, setMenuOpen] = useState(false)
  const toggleRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const elements = OBSERVED_IDS.map(id => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null
    )
    if (elements.length === 0) return

    const ratios = new Map<string, number>()
    const observer = new IntersectionObserver(
      entries => {
        for (const entry of entries) {
          ratios.set(entry.target.id, entry.isIntersecting ? entry.intersectionRatio : 0)
        }
        let bestId = ''
        let bestScore = 0
        for (const id of OBSERVED_IDS) {
          const score = ratios.get(id) ?? 0
          if (score > bestScore) {
            bestScore = score
            bestId = id
          }
        }
        if (bestId) setActiveId(bestId)
      },
      {
        rootMargin: '-22% 0px -48% 0px',
        threshold: [0, 0.15, 0.35, 0.6, 0.9]
      }
    )

    elements.forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!menuOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false)
        toggleRef.current?.focus()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [menuOpen])

  return (
    <LazyMotion features={domAnimation}>
      <header className='pointer-events-none fixed inset-x-0 top-3 z-50 flex justify-center px-3 sm:top-4 sm:px-6'>
        <div className='pointer-events-auto w-full max-w-[1160px]'>
          <nav
            aria-label='Primary'
            className={`lk-nav-pill flex items-center justify-between gap-3 px-4 py-2 sm:px-6 ${
              scrolled || menuOpen ? 'is-scrolled' : ''
            }`}
          >
            <a
              href='#top'
              aria-current={activeId === 'top' ? 'page' : undefined}
              onClick={() => setMenuOpen(false)}
              className='inline-flex min-h-[44px] items-center gap-2 rounded-full px-2 font-heading text-lg font-black tracking-[-0.04em] text-[#55E6FF] uppercase transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#55E6FF] sm:text-xl'
            >
              <span>Lohith</span>
              <span className='hidden text-[10px] font-semibold tracking-[0.18em] text-[#AAB6D9] lg:inline'>
                · Hardware R&amp;D
              </span>
            </a>

            {/* Desktop links */}
            <ul className='hidden items-center gap-1 md:flex'>
              {NAV_ITEMS.map(item => {
                const isActive = activeId === item.id
                return (
                  <li key={item.id}>
                    <a
                      href={item.href}
                      aria-current={isActive ? 'location' : undefined}
                      className={`relative inline-flex min-h-[44px] items-center rounded-full px-3.5 text-xs font-semibold tracking-[0.08em] uppercase transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#55E6FF] ${
                        isActive ? 'text-[#55E6FF]' : 'text-[#F4F7FF]/85 hover:text-[#F4F7FF]'
                      }`}
                    >
                      {isActive && (
                        <m.span
                          layoutId='lk-nav-active'
                          aria-hidden
                          transition={reduceMotion ? { duration: 0 } : { type: 'spring', stiffness: 360, damping: 32 }}
                          className='absolute inset-0 -z-10 rounded-full border border-[#55E6FF]/35 bg-[#356CFF]/20'
                        />
                      )}
                      {item.label}
                    </a>
                  </li>
                )
              })}
            </ul>

            {/* Desktop CTA + Mobile menu toggle */}
            <div className='flex items-center gap-2'>
              <a
                href='mailto:lohithkumar2107@gmail.com'
                className='hidden min-h-[44px] items-center gap-2 rounded-full border border-[#F4F7FF]/25 bg-[#14254A]/70 pr-1.5 pl-4 text-xs font-semibold tracking-[0.08em] text-[#F4F7FF] uppercase transition-colors hover:border-[#55E6FF]/70 hover:text-[#55E6FF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#55E6FF] sm:inline-flex'
              >
                <span>Email</span>
                <span
                  aria-hidden
                  className='grid h-8 w-8 place-items-center rounded-full bg-[#55E6FF] text-[#080B18]'
                >
                  <ArrowUpRightIcon className='h-4 w-4' />
                </span>
              </a>

              <button
                ref={toggleRef}
                type='button'
                aria-expanded={menuOpen}
                aria-controls='lk-mobile-menu'
                aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                onClick={() => setMenuOpen(open => !open)}
                className='grid min-h-[44px] min-w-[44px] place-items-center rounded-full border border-[#F4F7FF]/22 bg-[#14254A]/75 text-[#F4F7FF] transition-colors hover:border-[#55E6FF]/65 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#55E6FF] md:hidden'
              >
                {menuOpen ? <XIcon className='h-5 w-5' aria-hidden /> : <MenuIcon className='h-5 w-5' aria-hidden />}
              </button>
            </div>
          </nav>

          {/* Mobile drawer */}
          <AnimatePresence>
            {menuOpen && (
              <m.div
                id='lk-mobile-menu'
                initial={reduceMotion ? false : { opacity: 0, y: -10, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={reduceMotion ? undefined : { opacity: 0, y: -8, scale: 0.98 }}
                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                className='mt-2 rounded-3xl border border-[#F4F7FF]/20 bg-[#0D1630]/95 p-3 shadow-2xl md:hidden'
              >
                <ul className='flex flex-col gap-1'>
                  {NAV_ITEMS.map(item => {
                    const isActive = activeId === item.id
                    return (
                      <li key={item.id}>
                        <a
                          href={item.href}
                          aria-current={isActive ? 'location' : undefined}
                          onClick={() => setMenuOpen(false)}
                          className={`flex min-h-[44px] items-center justify-between rounded-2xl px-4 text-sm font-semibold tracking-[0.06em] uppercase transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#55E6FF] ${
                            isActive
                              ? 'bg-[#356CFF]/25 text-[#55E6FF]'
                              : 'text-[#F4F7FF] hover:bg-[#14254A]/75'
                          }`}
                        >
                          <span>{item.label}</span>
                          {isActive && <span className='h-2 w-2 rounded-full bg-[#55E6FF]' aria-hidden />}
                        </a>
                      </li>
                    )
                  })}
                  <li className='mt-1 border-t border-[#F4F7FF]/12 pt-2'>
                    <a
                      href='mailto:lohithkumar2107@gmail.com'
                      onClick={() => setMenuOpen(false)}
                      className='flex min-h-[44px] items-center justify-between rounded-2xl bg-gradient-to-r from-[#55E6FF] to-[#356CFF] px-4 text-sm font-bold tracking-[0.06em] text-[#080B18] uppercase focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#55E6FF]'
                    >
                      <span>Contact Me</span>
                      <ArrowUpRightIcon className='h-4 w-4' aria-hidden />
                    </a>
                  </li>
                </ul>
              </m.div>
            )}
          </AnimatePresence>
        </div>
      </header>
    </LazyMotion>
  )
}

'use client'

import { useEffect, useRef, useState } from 'react'
import dynamic from 'next/dynamic'
import { PORTFOLIO_PROJECTS } from '@/lib/projects-data'

function ProjectsStackedView() {
  return (
    <section id='projects' className='border-t border-[#F4F7FF]/15 pt-16'>
      <div className='grid gap-10 lg:grid-cols-12'>
        <div className='lg:col-span-4'>
          <p className='text-[11px] font-semibold tracking-[0.2em] text-[#55E6FF] uppercase'>
            Technical Projects &amp; Milestones
          </p>
          <h2 className='mt-2 text-3xl font-bold tracking-tight text-[#F4F7FF] sm:text-4xl'>
            Selected Hardware &amp; R&amp;D
          </h2>
          <div aria-hidden className='mt-4 h-[2px] w-12 bg-gradient-to-r from-[#55E6FF] to-[#356CFF]' />
        </div>
        <div className='grid gap-6 sm:grid-cols-2 lg:col-span-8'>
          {PORTFOLIO_PROJECTS.map(project => (
            <article key={project.id} className='rounded-3xl border border-[#F4F7FF]/15 glass p-6'>
              <div className='flex items-center justify-between gap-2'>
                <p className='text-xs font-semibold tracking-[0.15em] text-[#55E6FF] uppercase'>{project.period}</p>
                <span className='font-mono text-xs text-[#AAB6D9]'>{project.indexLabel}</span>
              </div>
              <h3 className='mt-2 text-xl font-semibold text-[#F4F7FF]'>{project.title}</h3>
              <p className='mt-1 text-xs font-medium text-[#AAB6D9]'>{project.subtitle}</p>
              <ul className='mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-[#AAB6D9]'>
                {project.bullets.map(bullet => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
              <div className='mt-4 flex flex-wrap gap-2'>
                {project.specs.map(spec => (
                  <span
                    key={spec}
                    className='rounded-full border border-[#F4F7FF]/16 bg-[#080B18]/65 px-3 py-1 text-xs font-medium text-[#55E6FF]'
                  >
                    {spec}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

const ProjectsShowcase = dynamic(() => import('./projects-showcase'), {
  ssr: false,
  loading: () => <ProjectsStackedView />
})

export function ProjectsSection() {
  const sentinelRef = useRef<HTMLDivElement>(null)
  const [loadDesktopShowcase, setLoadDesktopShowcase] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px) and (prefers-reduced-motion: no-preference)')
    if (!mq.matches) return

    let cancelled = false
    const activate = () => {
      if (!cancelled) setLoadDesktopShowcase(true)
    }

    const el = sentinelRef.current
    const observer =
      el && 'IntersectionObserver' in window
        ? new IntersectionObserver(
            entries => {
              if (entries[0]?.isIntersecting) {
                observer?.disconnect()
                activate()
              }
            },
            { rootMargin: '700px 0px' }
          )
        : null

    if (el && observer) observer.observe(el)

    // Pre-warm on first user scroll/wheel/touchmove on desktop so pinning is ready immediately
    const onInteract = () => activate()
    window.addEventListener('scroll', onInteract, { once: true, passive: true })
    window.addEventListener('wheel', onInteract, { once: true, passive: true })

    return () => {
      cancelled = true
      observer?.disconnect()
      window.removeEventListener('scroll', onInteract)
      window.removeEventListener('wheel', onInteract)
    }
  }, [])

  return (
    <div ref={sentinelRef}>
      {loadDesktopShowcase ? <ProjectsShowcase /> : <ProjectsStackedView />}
    </div>
  )
}

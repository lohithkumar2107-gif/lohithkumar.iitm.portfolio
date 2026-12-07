'use client'

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from 'react'
import type { PointerEvent as ReactPointerEvent } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { LazyMotion, domAnimation, m } from 'motion/react'
import { useSafeReducedMotion } from '@/lib/use-safe-reduced-motion'
import { PORTFOLIO_PROJECTS, type ProjectItem } from '@/lib/projects-data'

gsap.registerPlugin(ScrollTrigger, useGSAP)

const EASE = [0.16, 1, 0.3, 1] as const
const VIEWPORT = { once: true, amount: 0.16 } as const

function useMediaMatch(query: string) {
  const subscribe = useCallback(
    (onChange: () => void) => {
      const mql = window.matchMedia(query)
      mql.addEventListener('change', onChange)
      return () => mql.removeEventListener('change', onChange)
    },
    [query]
  )
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
    () => false
  )
}

function ProjectVisual({ project }: { project: ProjectItem }) {
  const { diagram, accent, secondaryAccent } = project
  return (
    <div className='relative flex h-full w-full items-center justify-center overflow-hidden rounded-2xl border border-[#F4F7FF]/12 bg-[#091024] p-6'>
      <div
        aria-hidden
        className='pointer-events-none absolute inset-0 opacity-65'
        style={{
          background: `radial-gradient(circle at 28% 24%, ${accent}26, transparent 58%), radial-gradient(circle at 76% 78%, ${secondaryAccent}22, transparent 58%)`
        }}
      />

      {diagram === 'rocket' && (
        <svg viewBox='0 0 360 240' className='relative z-10 h-full max-h-[230px] w-full' aria-hidden>
          <defs>
            <linearGradient id='lk-proj-r1' x1='0' y1='0' x2='1' y2='1'>
              <stop offset='0' stopColor='#55E6FF' />
              <stop offset='1' stopColor='#356CFF' />
            </linearGradient>
          </defs>
          <rect x='16' y='18' width='328' height='204' rx='16' fill='rgba(20,37,74,0.45)' stroke='rgba(85,230,255,0.28)' />
          <path d='M42 186 Q 115 170, 175 114 T 312 46' fill='none' stroke='url(#lk-proj-r1)' strokeWidth='2.5' strokeDasharray='6 5' />
          <circle cx='175' cy='114' r='6' fill='#55E6FF' />
          <circle cx='175' cy='114' r='14' fill='none' stroke='#55E6FF' strokeOpacity='0.35' />
          <circle cx='312' cy='46' r='5' fill='#A66BFF' />
          <rect x='36' y='34' width='120' height='54' rx='10' fill='rgba(8,11,24,0.75)' stroke='rgba(244,247,255,0.16)' />
          <text x='48' y='55' fill='#55E6FF' fontSize='10' fontWeight='700' letterSpacing='1.4'>AVIONICS BUS</text>
          <text x='48' y='74' fill='#F4F7FF' fontSize='12' fontWeight='600'>ESP32 + Nano</text>
          <rect x='206' y='152' width='120' height='50' rx='10' fill='rgba(8,11,24,0.75)' stroke='rgba(244,247,255,0.16)' />
          <text x='218' y='172' fill='#AAB6D9' fontSize='9.5' fontWeight='600' letterSpacing='1.2'>STAGE TELEMETRY</text>
          <text x='218' y='190' fill='#55E6FF' fontSize='12' fontWeight='600'>CAM + EJECTION</text>
        </svg>
      )}

      {diagram === 'stem' && (
        <svg viewBox='0 0 360 240' className='relative z-10 h-full max-h-[230px] w-full' aria-hidden>
          <rect x='16' y='18' width='328' height='204' rx='16' fill='rgba(20,37,74,0.45)' stroke='rgba(53,108,255,0.34)' />
          <circle cx='112' cy='120' r='58' fill='rgba(53,108,255,0.14)' stroke='#356CFF' strokeOpacity='0.5' />
          <circle cx='112' cy='120' r='34' fill='rgba(85,230,255,0.16)' stroke='#55E6FF' strokeOpacity='0.65' />
          <circle cx='112' cy='120' r='10' fill='#55E6FF' />
          <rect x='192' y='44' width='132' height='44' rx='10' fill='rgba(8,11,24,0.78)' stroke='rgba(85,230,255,0.28)' />
          <text x='206' y='63' fill='#55E6FF' fontSize='10' fontWeight='700'>OUTREACH</text>
          <text x='206' y='79' fill='#F4F7FF' fontSize='13' fontWeight='700'>1,300+ Students</text>
          <rect x='192' y='98' width='132' height='44' rx='10' fill='rgba(8,11,24,0.78)' stroke='rgba(166,107,255,0.28)' />
          <text x='206' y='117' fill='#A66BFF' fontSize='10' fontWeight='700'>SCHOOLS</text>
          <text x='206' y='133' fill='#F4F7FF' fontSize='13' fontWeight='700'>100+ Institutions</text>
          <rect x='192' y='152' width='132' height='44' rx='10' fill='rgba(8,11,24,0.78)' stroke='rgba(244,247,255,0.18)' />
          <text x='206' y='171' fill='#AAB6D9' fontSize='10' fontWeight='700'>INCUBATOR</text>
          <text x='206' y='187' fill='#F4F7FF' fontSize='12' fontWeight='600'>IITM Pravartak</text>
        </svg>
      )}

      {diagram === 'shaastra' && (
        <svg viewBox='0 0 360 240' className='relative z-10 h-full max-h-[230px] w-full' aria-hidden>
          <rect x='16' y='18' width='328' height='204' rx='16' fill='rgba(20,37,74,0.45)' stroke='rgba(166,107,255,0.34)' />
          <circle cx='180' cy='102' r='46' fill='rgba(166,107,255,0.18)' stroke='#A66BFF' strokeWidth='2' />
          <circle cx='180' cy='102' r='30' fill='rgba(255,116,200,0.18)' stroke='#FF74C8' strokeWidth='1.5' />
          <text x='180' y='99' textAnchor='middle' fill='#F4F7FF' fontSize='18' fontWeight='800'>1ST</text>
          <text x='180' y='116' textAnchor='middle' fill='#FF74C8' fontSize='9.5' fontWeight='700' letterSpacing='1.6'>PLACE</text>
          <rect x='54' y='162' width='252' height='40' rx='10' fill='rgba(8,11,24,0.78)' stroke='rgba(244,247,255,0.18)' />
          <text x='180' y='181' textAnchor='middle' fill='#55E6FF' fontSize='10' fontWeight='700' letterSpacing='1.2'>
            IIT MADRAS SHAASTRA 2026
          </text>
          <text x='180' y='194' textAnchor='middle' fill='#AAB6D9' fontSize='10'>
            Institute Open House · Best Performance
          </text>
        </svg>
      )}

      {diagram === 'fabrication' && (
        <svg viewBox='0 0 360 240' className='relative z-10 h-full max-h-[230px] w-full' aria-hidden>
          <rect x='16' y='18' width='328' height='204' rx='16' fill='rgba(20,37,74,0.45)' stroke='rgba(255,116,200,0.3)' />
          <g stroke='rgba(244,247,255,0.12)' strokeWidth='1'>
            <line x1='40' y1='60' x2='320' y2='60' />
            <line x1='40' y1='100' x2='320' y2='100' />
            <line x1='40' y1='140' x2='320' y2='140' />
            <line x1='40' y1='180' x2='320' y2='180' />
            <line x1='90' y1='34' x2='90' y2='206' />
            <line x1='180' y1='34' x2='180' y2='206' />
            <line x1='270' y1='34' x2='270' y2='206' />
          </g>
          <polygon points='180,48 250,88 250,152 180,192 110,152 110,88' fill='rgba(53,108,255,0.2)' stroke='#55E6FF' strokeWidth='2' />
          <polygon points='180,76 224,102 224,140 180,166 136,140 136,102' fill='rgba(255,116,200,0.14)' stroke='#FF74C8' strokeWidth='1.5' />
          <rect x='228' y='34' width='100' height='36' rx='8' fill='rgba(8,11,24,0.82)' stroke='rgba(244,247,255,0.18)' />
          <text x='278' y='50' textAnchor='middle' fill='#FF74C8' fontSize='9' fontWeight='700'>SOLIDWORKS</text>
          <text x='278' y='63' textAnchor='middle' fill='#F4F7FF' fontSize='10.5' fontWeight='600'>CNC · 3D · Laser</text>
        </svg>
      )}
    </div>
  )
}

function TiltCard({
  children,
  enabled,
  className = ''
}: {
  children: React.ReactNode
  enabled: boolean
  className?: string
}) {
  const cardRef = useRef<HTMLDivElement>(null)
  const rafRef = useRef(0)

  const handleMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!enabled || e.pointerType !== 'mouse') return
    const el = cardRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const rx = ((e.clientY - rect.top) / rect.height - 0.5) * -6
    const ry = ((e.clientX - rect.left) / rect.width - 0.5) * 6
    if (rafRef.current) cancelAnimationFrame(rafRef.current)
    rafRef.current = requestAnimationFrame(() => {
      el.style.transform = `perspective(950px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`
    })
  }

  const handleLeave = () => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current)
    if (cardRef.current) {
      cardRef.current.style.transform = 'perspective(950px) rotateX(0deg) rotateY(0deg)'
    }
  }

  useEffect(() => {
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
    }
  }, [])

  return (
    <div
      ref={cardRef}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      style={{ transition: 'transform 0.32s cubic-bezier(0.16, 1, 0.3, 1)', willChange: enabled ? 'transform' : undefined }}
      className={className}
    >
      {children}
    </div>
  )
}

function SectionTitle({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div>
      <p className='text-[11px] font-semibold tracking-[0.2em] text-[#55E6FF] uppercase'>{eyebrow}</p>
      <h2 className='mt-2 text-3xl font-bold tracking-tight text-[#F4F7FF] sm:text-4xl'>{title}</h2>
      <div aria-hidden className='mt-4 h-[2px] w-12 bg-gradient-to-r from-[#55E6FF] to-[#356CFF]' />
    </div>
  )
}

export default function ProjectsShowcase() {
  const reduceMotion = useSafeReducedMotion()
  const isDesktop = useMediaMatch('(min-width: 1024px)')
  const finePointer = useMediaMatch('(hover: hover) and (pointer: fine)')
  const usePinned = isDesktop && !reduceMotion
  const tiltEnabled = finePointer && !reduceMotion

  const pinWrapRef = useRef<HTMLDivElement>(null)
  const progressBarRef = useRef<HTMLDivElement>(null)
  const stRef = useRef<ScrollTrigger | null>(null)
  const [activeIdx, setActiveIdx] = useState(0)

  useGSAP(
    () => {
      if (!usePinned || !pinWrapRef.current) return

      const mm = gsap.matchMedia()
      mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
        const container = pinWrapRef.current!
        const slides = gsap.utils.toArray<HTMLElement>('.lk-proj-slide', container)
        const visuals = gsap.utils.toArray<HTMLElement>('.lk-proj-visual', container)
        const count = slides.length
        if (count < 2) return

        slides.forEach((slide, i) => {
          gsap.set(slide, {
            opacity: i === 0 ? 1 : 0,
            y: i === 0 ? 0 : 32,
            pointerEvents: i === 0 ? 'auto' : 'none'
          })
        })
        visuals.forEach((vis, i) => {
          gsap.set(vis, {
            scale: i === 0 ? 1 : 0.9,
            opacity: i === 0 ? 1 : 0
          })
        })

        const tl = gsap.timeline({
          defaults: { ease: 'power2.inOut', duration: 1 }
        })

        for (let i = 0; i < count - 1; i++) {
          const stepPos = i * 1.15
          tl.to(slides[i], { opacity: 0, y: -28, pointerEvents: 'none' }, stepPos)
          tl.to(visuals[i], { opacity: 0, scale: 0.92 }, stepPos)
          tl.fromTo(
            slides[i + 1],
            { opacity: 0, y: 32, pointerEvents: 'none' },
            { opacity: 1, y: 0, pointerEvents: 'auto' },
            stepPos + 0.12
          )
          tl.fromTo(
            visuals[i + 1],
            { opacity: 0, scale: 0.9 },
            { opacity: 1, scale: 1 },
            stepPos + 0.12
          )
        }

        stRef.current = ScrollTrigger.create({
          trigger: container,
          start: 'top top+=76',
          end: () => `+=${(count - 1) * Math.max(520, window.innerHeight * 0.72)}`,
          pin: true,
          scrub: 0.6,
          anticipatePin: 1,
          animation: tl,
          onUpdate: self => {
            if (progressBarRef.current) {
              progressBarRef.current.style.transform = `scaleX(${self.progress.toFixed(4)})`
            }
            const nextIdx = Math.min(count - 1, Math.max(0, Math.round(self.progress * (count - 1))))
            setActiveIdx(prev => (prev === nextIdx ? prev : nextIdx))
          }
        })
      })

      return () => {
        stRef.current = null
        mm.revert()
      }
    },
    { scope: pinWrapRef, dependencies: [usePinned] }
  )

  const jumpTo = (idx: number) => {
    const st = stRef.current
    if (!st) return
    const target = st.start + (st.end - st.start) * (idx / (PORTFOLIO_PROJECTS.length - 1))
    window.scrollTo({ top: target, behavior: 'smooth' })
  }

  return (
    <LazyMotion features={domAnimation}>
      <section id='projects' className='border-t border-[#F4F7FF]/15 pt-16'>
        {usePinned ? (
          <div ref={pinWrapRef} className='pb-10'>
            <div className='flex flex-wrap items-end justify-between gap-6'>
              <SectionTitle eyebrow='Technical Projects & Milestones' title='Selected Hardware & R&D' />
              <div className='flex items-center gap-3'>
                <span className='font-mono text-xs tracking-[0.2em] text-[#55E6FF]'>
                  0{activeIdx + 1} / 0{PORTFOLIO_PROJECTS.length}
                </span>
                <div className='flex items-center gap-1.5' role='tablist' aria-label='Project milestones'>
                  {PORTFOLIO_PROJECTS.map((proj, idx) => (
                    <button
                      key={proj.id}
                      type='button'
                      role='tab'
                      aria-selected={activeIdx === idx}
                      aria-label={`Jump to ${proj.title}`}
                      onClick={() => jumpTo(idx)}
                      className={`min-h-[44px] rounded-full px-3 text-xs font-semibold tracking-wide transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#55E6FF] ${
                        activeIdx === idx
                          ? 'border border-[#55E6FF]/60 bg-[#356CFF]/30 text-[#F4F7FF]'
                          : 'border border-[#F4F7FF]/15 bg-[#14254A]/45 text-[#AAB6D9] hover:text-[#F4F7FF]'
                      }`}
                    >
                      {proj.indexLabel}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Pinned progress bar */}
            <div aria-hidden className='mt-5 h-[2px] w-full overflow-hidden rounded-full bg-[#F4F7FF]/12'>
              <div
                ref={progressBarRef}
                className='h-full origin-left bg-gradient-to-r from-[#356CFF] via-[#55E6FF] to-[#FF74C8]'
                style={{ transform: 'scaleX(0)', willChange: 'transform' }}
              />
            </div>

            <div className='relative mt-8 grid min-h-[470px] grid-cols-12 items-center gap-8'>
              {/* Left: progressive description */}
              <div className='relative col-span-5 h-[460px] overflow-hidden'>
                {PORTFOLIO_PROJECTS.map(project => (
                  <article
                    key={project.id}
                    className='lk-proj-slide absolute inset-0 flex flex-col justify-center rounded-3xl border border-[#F4F7FF]/14 glass p-8'
                  >
                    <div className='flex items-center justify-between gap-2'>
                      <span className='text-[11px] font-semibold tracking-[0.2em] text-[#55E6FF] uppercase'>
                        {project.tag} · {project.period}
                      </span>
                      <span className='font-mono text-xs text-[#AAB6D9]'>{project.indexLabel}</span>
                    </div>
                    <h3 className='mt-3 text-2xl font-bold tracking-tight text-[#F4F7FF]'>{project.title}</h3>
                    <p className='mt-1 text-sm font-medium text-[#AAB6D9]'>{project.subtitle}</p>
                    <ul className='mt-5 list-disc space-y-2.5 pl-5 text-sm leading-relaxed text-[#F4F7FF]/85'>
                      {project.bullets.map(bullet => (
                        <li key={bullet}>{bullet}</li>
                      ))}
                    </ul>
                    <div className='mt-6 flex flex-wrap gap-2'>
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

              {/* Right: scroll-expand visual */}
              <div className='relative col-span-7 h-[460px] overflow-hidden'>
                {PORTFOLIO_PROJECTS.map(project => (
                  <div key={project.id} className='lk-proj-visual absolute inset-0'>
                    <TiltCard enabled={tiltEnabled} className='h-full w-full'>
                      <div className='h-full w-full rounded-3xl border border-[#F4F7FF]/15 glass p-5'>
                        <div className='flex h-full flex-col justify-between gap-4'>
                          <div className='flex items-center justify-between text-xs tracking-[0.16em] text-[#AAB6D9] uppercase'>
                            <span>{project.book.chapter}</span>
                            <span style={{ color: project.accent }}>{project.book.chapterTitle}</span>
                          </div>
                          <div className='min-h-0 flex-1'>
                            <ProjectVisual project={project} />
                          </div>
                          <p className='text-sm leading-relaxed text-[#AAB6D9]'>{project.summary}</p>
                        </div>
                      </div>
                    </TiltCard>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : (
          /* Mobile / Tablet (<1024px) & Reduced Motion: stacked cards, no pinning */
          <div className='grid gap-10 lg:grid-cols-12'>
            <div className='lg:col-span-4'>
              <SectionTitle eyebrow='Technical Projects & Milestones' title='Selected Hardware & R&D' />
            </div>
            <div className='grid gap-6 sm:grid-cols-2 lg:col-span-8'>
              {PORTFOLIO_PROJECTS.map((project, index) => (
                <m.article
                  key={project.id}
                  initial={reduceMotion ? false : { opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={VIEWPORT}
                  transition={{ delay: index * 0.08, duration: 0.7, ease: EASE }}
                  className='rounded-3xl border border-[#F4F7FF]/15 glass p-6'
                >
                  <div className='flex items-center justify-between gap-2'>
                    <p className='text-xs font-semibold tracking-[0.15em] text-[#55E6FF] uppercase'>
                      {project.period}
                    </p>
                    <span className='font-mono text-xs text-[#AAB6D9]'>{project.indexLabel}</span>
                  </div>
                  <h3 className='mt-2 text-xl font-semibold text-[#F4F7FF]'>{project.title}</h3>
                  <p className='mt-1 text-xs font-medium text-[#AAB6D9]'>{project.subtitle}</p>
                  <div className='mt-4 h-44'>
                    <ProjectVisual project={project} />
                  </div>
                  <ul className='mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-[#AAB6D9]'>
                    {project.bullets.map(bullet => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                </m.article>
              ))}
            </div>
          </div>
        )}
      </section>
    </LazyMotion>
  )
}

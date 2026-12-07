'use client'

/**
 * Multilingual "hello" welcome intro (original artwork, no Apple assets).
 * - Page renders underneath from the first paint; the intro is only an overlay.
 * - Plays once per browser session; skip / Esc / Enter always available; total <= ~4.9s.
 * - Pure CSS + SVG stroke animation (transform/opacity only). Fonts load lazily (preload: false).
 * - The <head> script in layout.tsx sets data-intro="skip" for repeat visits / reduced motion (no flash).
 */

import { useCallback, useEffect, useRef, useState } from 'react'
import { Caveat } from 'next/font/google'

const latin = Caveat({ subsets: ['latin'], display: 'swap', preload: false })

const GREETINGS = [
  {
    text: 'வணக்கம்',
    lang: 'ta',
    font: '',
    fontFamily: "'Nirmala UI', 'Tamil Sangam MN', 'Noto Sans Tamil', sans-serif",
    size: 118
  },
  { text: 'Hello', lang: 'en', font: latin.className, fontFamily: undefined, size: 190 },
  { text: 'Bonjour', lang: 'fr', font: latin.className, fontFamily: undefined, size: 180 },
  { text: 'Hola', lang: 'es', font: latin.className, fontFamily: undefined, size: 190 },
  {
    text: 'नमस्ते',
    lang: 'hi',
    font: '',
    fontFamily: "'Nirmala UI', 'Kohinoor Devanagari', 'Noto Sans Devanagari', sans-serif",
    size: 130
  },
  {
    text: 'こんにちは',
    lang: 'ja',
    font: '',
    fontFamily: "'Hiragino Sans', 'Yu Gothic UI', 'Meiryo', sans-serif",
    size: 108
  },
  { text: 'Ciao', lang: 'it', font: latin.className, fontFamily: undefined, size: 190 },
  { text: 'Olá', lang: 'pt', font: latin.className, fontFamily: undefined, size: 190 },
  {
    text: '안녕하세요',
    lang: 'ko',
    font: '',
    fontFamily: "'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif",
    size: 108
  },
  {
    text: 'مرحبا',
    lang: 'ar',
    font: '',
    fontFamily: "'Geeza Pro', 'Tahoma', 'Noto Naskh Arabic', sans-serif",
    size: 150
  }
]

const BOOT_MS = 380
const STEP_MS = 210
const OVERLAP_MS = 120
const WELCOME_AUTO_MS = 1150
const EXIT_MS = 550
const SAFETY_MS = 7000
const SEEN_KEY = 'lk-intro'

type Phase = 'boot' | 'greet' | 'welcome' | 'exit' | 'done'

export function WelcomeIntro() {
  const [phase, setPhase] = useState<Phase>('boot')
  const [idx, setIdx] = useState(0)
  const [prevIdx, setPrevIdx] = useState<number | null>(null)
  const timers = useRef<number[]>([])
  const skipRef = useRef<HTMLButtonElement>(null)

  const clear = useCallback(() => {
    timers.current.forEach(window.clearTimeout)
    timers.current = []
  }, [])

  const later = useCallback((fn: () => void, ms: number) => {
    timers.current.push(window.setTimeout(fn, ms))
  }, [])

  const finish = useCallback(() => {
    clear()
    try {
      sessionStorage.setItem(SEEN_KEY, '1')
    } catch {}
    setPhase(p => {
      if (p === 'exit' || p === 'done') return p
      later(() => {
        setPhase('done')
      }, EXIT_MS)
      return 'exit'
    })
  }, [clear, later])

  const schedule = useCallback(() => {
    clear()
    later(() => setPhase('greet'), BOOT_MS)
    GREETINGS.forEach((_, i) => {
      later(() => {
        setPrevIdx(i > 0 ? i - 1 : null)
        setIdx(i)
      }, BOOT_MS + i * STEP_MS)
    })
    const welcomeAt = BOOT_MS + GREETINGS.length * STEP_MS
    later(() => {
      setPrevIdx(null)
      setPhase('welcome')
    }, welcomeAt)
    later(finish, welcomeAt + WELCOME_AUTO_MS)
    later(finish, SAFETY_MS)
  }, [clear, later, finish])

  const start = useCallback(() => {
    setPrevIdx(null)
    setIdx(0)
    setPhase('boot')
    schedule()
  }, [schedule])

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced || document.documentElement.getAttribute('data-intro') === 'skip') {
      document.documentElement.setAttribute('data-intro', 'skip')
      later(() => setPhase('done'), 0)
    } else {
      schedule()
    }
    const replay = () => {
      document.documentElement.removeAttribute('data-intro')
      start()
    }
    window.addEventListener('lk-replay-intro', replay)
    return () => {
      window.removeEventListener('lk-replay-intro', replay)
      clear()
    }
  }, [schedule, start, clear, later])

  useEffect(() => {
    if (phase === 'done' || phase === 'exit') return
    skipRef.current?.focus({ preventScroll: true })
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === 'Enter') finish()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [phase, finish])

  if (phase === 'done') {
    return (
      <button
        type='button'
        className='lk-replay'
        onClick={() => window.dispatchEvent(new Event('lk-replay-intro'))}
        aria-label='Replay welcome intro'
      >
        ↻ Replay intro
      </button>
    )
  }

  const showGreeting = phase === 'greet'
  const showWelcome = phase === 'welcome' || phase === 'exit'
  const renderIndices = prevIdx !== null && prevIdx !== idx ? [prevIdx, idx] : [idx]

  return (
    <div
      className={`lk-intro ${phase === 'exit' ? 'is-exit' : ''}`}
      role='dialog'
      aria-modal='true'
      aria-label='Welcome to Lohith Kumar R’s portfolio'
      onClick={() => phase === 'welcome' && finish()}
    >
      <div className='lk-aurora' aria-hidden>
        <i className='b1' />
        <i className='b2' />
      </div>
      <div className='lk-vignette' aria-hidden />

      <button
        ref={skipRef}
        type='button'
        className='lk-skip'
        onClick={e => {
          e.stopPropagation()
          finish()
        }}
      >
        Skip intro
      </button>

      <div className='lk-stage'>
        {phase === 'boot' && (
          <div className='lk-boot' aria-hidden>
            <svg viewBox='0 0 140 140' className='lk-ring'>
              <circle cx='70' cy='70' r='62' />
            </svg>
            <svg viewBox='0 0 140 100' className='lk-mono'>
              <path d='M42 22 V78 H68' />
              <path d='M84 22 V78 M110 22 L86 52 M96 46 L112 78' />
            </svg>
          </div>
        )}

        {showGreeting && (
          <div className='lk-greet-stack' aria-hidden>
            {renderIndices.map(i => {
              const g = GREETINGS[i]
              const gradId = `lk-g-${i}`
              const clipId = `lk-clip-${i}`
              return (
                <svg
                  key={i}
                  viewBox='0 0 900 260'
                  className='lk-greet'
                  style={{ animationDuration: `${STEP_MS + OVERLAP_MS}ms` }}
                  lang={g.lang}
                >
                  <defs>
                    <linearGradient id={gradId} x1='0' y1='0' x2='0' y2='1'>
                      <stop offset='0' stopColor='#F4F7FF' />
                      <stop offset='1' stopColor='#55E6FF' />
                    </linearGradient>
                    <clipPath id={clipId}>
                      <rect
                        className='lk-sweep'
                        x='0'
                        y='0'
                        width='900'
                        height='260'
                        style={{ animationDuration: `${STEP_MS}ms` }}
                      />
                    </clipPath>
                  </defs>
                  <g clipPath={`url(#${clipId})`}>
                    <text
                      className={`lk-ink ${g.font}`}
                      x='450'
                      y='170'
                      textAnchor='middle'
                      fontSize={g.size}
                      style={{
                        animationDuration: `${STEP_MS}ms`,
                        stroke: `url(#${gradId})`,
                        fontFamily: g.fontFamily
                      }}
                    >
                      {g.text}
                    </text>
                  </g>
                </svg>
              )
            })}
          </div>
        )}

        {showWelcome && (
          <div className='lk-welcome'>
            <h1>Welcome to my world.</h1>
            <p>
              Lohith Kumar R <span aria-hidden>|</span> Embedded Systems &amp; Hardware R&amp;D
            </p>
            <button
              type='button'
              className='lk-continue'
              onClick={e => {
                e.stopPropagation()
                finish()
              }}
            >
              Continue <span aria-hidden>→</span>
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

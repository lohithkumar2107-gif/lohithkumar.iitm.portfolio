'use client'

/**
 * Multilingual "hello" welcome intro (original artwork, no Apple assets).
 * - Page renders underneath from the first paint; the intro is only an overlay.
 * - Plays once per browser session; skip / Esc / Enter always available; hard 9s safety timeout.
 * - Pure CSS + SVG stroke animation (transform/opacity only). Fonts load lazily (preload: false).
 * - The <head> script in layout.tsx sets data-intro="skip" for repeat visits / reduced motion (no flash).
 */

import { useCallback, useEffect, useRef, useState } from 'react'
import { Caveat, Noto_Naskh_Arabic, Noto_Sans_Devanagari, Noto_Sans_JP, Noto_Sans_KR, Noto_Sans_Tamil } from 'next/font/google'

const latin = Caveat({ subsets: ['latin'], display: 'swap', preload: false })
const tamil = Noto_Sans_Tamil({ subsets: ['tamil'], display: 'swap', preload: false })
const deva = Noto_Sans_Devanagari({ subsets: ['devanagari'], display: 'swap', preload: false })
const jp = Noto_Sans_JP({ subsets: ['latin'], display: 'swap', preload: false })
const kr = Noto_Sans_KR({ subsets: ['latin'], display: 'swap', preload: false })
const arabic = Noto_Naskh_Arabic({ subsets: ['arabic'], display: 'swap', preload: false })

const GREETINGS = [
  { text: 'வணக்கம்', lang: 'ta', font: tamil.className, size: 120 },
  { text: 'Hello', lang: 'en', font: latin.className, size: 190 },
  { text: 'Bonjour', lang: 'fr', font: latin.className, size: 180 },
  { text: 'Hola', lang: 'es', font: latin.className, size: 190 },
  { text: 'नमस्ते', lang: 'hi', font: deva.className, size: 130 },
  { text: 'こんにちは', lang: 'ja', font: jp.className, size: 110 },
  { text: 'Ciao', lang: 'it', font: latin.className, size: 190 },
  { text: 'Olá', lang: 'pt', font: latin.className, size: 190 },
  { text: '안녕하세요', lang: 'ko', font: kr.className, size: 110 },
  { text: 'مرحبا', lang: 'ar', font: arabic.className, size: 150 }
]

const BOOT_MS = 700
const STEP_MS = 290
const WELCOME_AUTO_MS = 1800
const EXIT_MS = 800
const SAFETY_MS = 9000
const SEEN_KEY = 'lk-intro'

type Phase = 'boot' | 'greet' | 'welcome' | 'exit' | 'done'

export function WelcomeIntro() {
  const [phase, setPhase] = useState<Phase>('boot')
  const [idx, setIdx] = useState(0)
  const timers = useRef<number[]>([])
  const skipRef = useRef<HTMLButtonElement>(null)

  const clear = () => {
    timers.current.forEach(window.clearTimeout)
    timers.current = []
  }
  const later = (fn: () => void, ms: number) => {
    timers.current.push(window.setTimeout(fn, ms))
  }

  const finish = useCallback(() => {
    clear()
    try {
      sessionStorage.setItem(SEEN_KEY, '1')
    } catch {}
    setPhase(p => {
      if (p === 'exit' || p === 'done') return p
      later(() => {
        document.documentElement.classList.remove('lk-intro-active')
        setPhase('done')
      }, EXIT_MS)
      return 'exit'
    })
  }, [])

  const schedule = useCallback(() => {
    clear()
    document.documentElement.classList.add('lk-intro-active')
    later(() => setPhase('greet'), BOOT_MS)
    GREETINGS.forEach((_, i) => later(() => setIdx(i), BOOT_MS + i * STEP_MS))
    const welcomeAt = BOOT_MS + GREETINGS.length * STEP_MS
    later(() => setPhase('welcome'), welcomeAt)
    later(finish, welcomeAt + WELCOME_AUTO_MS)
    later(finish, SAFETY_MS)
  }, [finish])

  const start = useCallback(() => {
    setIdx(0)
    setPhase('boot')
    schedule()
  }, [schedule])

  useEffect(() => {
    if (document.documentElement.getAttribute('data-intro') === 'skip') {
      later(() => setPhase('done'), 0)
    } else {
      schedule() // initial state is already 'boot' / 0, so no setState needed here
    }
    const replay = () => {
      document.documentElement.removeAttribute('data-intro')
      start()
    }
    window.addEventListener('lk-replay-intro', replay)
    return () => {
      window.removeEventListener('lk-replay-intro', replay)
      clear()
      document.documentElement.classList.remove('lk-intro-active')
    }
  }, [schedule, start])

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

  const g = GREETINGS[idx]
  const showGreeting = phase === 'greet'
  const showWelcome = phase === 'welcome' || phase === 'exit'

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
        <i className='b3' />
        <i className='b4' />
        <i className='b5' />
      </div>
      <div className='lk-vignette' aria-hidden />

      <button ref={skipRef} type='button' className='lk-skip' onClick={e => { e.stopPropagation(); finish() }}>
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
          <svg
            key={idx}
            viewBox='0 0 900 260'
            className='lk-greet'
            style={{ animationDuration: `${STEP_MS + 120}ms` }}
            aria-hidden
            lang={g.lang}
          >
            <defs>
              <linearGradient id='lk-g' x1='0' y1='0' x2='0' y2='1'>
                <stop offset='0' stopColor='#F4F7FF' />
                <stop offset='1' stopColor='#b9b4e8' />
              </linearGradient>
              <clipPath id='lk-clip'>
                <rect className='lk-sweep' x='0' y='0' width='900' height='260' style={{ animationDuration: `${STEP_MS}ms` }} />
              </clipPath>
            </defs>
            <g clipPath='url(#lk-clip)'>
              <text
                className={`lk-ink ${g.font}`}
                x='450'
                y='170'
                textAnchor='middle'
                fontSize={g.size}
                style={{ animationDuration: `${STEP_MS}ms` }}
              >
                {g.text}
              </text>
            </g>
          </svg>
        )}

        {showWelcome && (
          <div className='lk-welcome'>
            <h1>Welcome to my world.</h1>
            <p>Lohith Kumar R <span aria-hidden>|</span> Embedded Systems &amp; Hardware R&amp;D</p>
            <button type='button' className='lk-continue' onClick={e => { e.stopPropagation(); finish() }}>
              Continue <span aria-hidden>→</span>
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

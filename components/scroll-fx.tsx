'use client'

/**
 * Scroll progress bar + section-based aurora colour mixing (blue/cyan -> violet/pink) + static sparkle layers.
 * Uses a single passive scroll listener with rAF throttling and ref mutations (zero React re-renders).
 */

import { useEffect, useRef } from 'react'

const clamp01 = (v: number) => Math.min(1, Math.max(0, v))

export function ScrollFX() {
  const bar = useRef<HTMLDivElement>(null)
  const wash = useRef<HTMLDivElement>(null)
  const coolRef = useRef<HTMLDivElement>(null)
  const warmRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let raf = 0

    const update = () => {
      raf = 0
      const max = document.documentElement.scrollHeight - window.innerHeight
      const p = max > 0 ? clamp01(window.scrollY / max) : 0

      if (bar.current) bar.current.style.transform = `scaleX(${p})`
      if (reduced) return

      if (wash.current) {
        wash.current.style.transform = `translate3d(0, ${(-p * 22).toFixed(2)}vh, 0)`
      }
      if (coolRef.current) coolRef.current.style.opacity = (0.95 - p * 0.55).toFixed(3)
      if (warmRef.current) warmRef.current.style.opacity = (0.2 + p * 0.78).toFixed(3)
    }

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <>
      <div className='lk-progress' aria-hidden>
        <div ref={bar} className='lk-progress-bar' />
      </div>
      <div className='lk-ambient' aria-hidden>
        <div ref={wash} className='lk-wash'>
          <div ref={coolRef} className='lk-wash-band lk-wash-blue' />
          <div ref={warmRef} className='lk-wash-band lk-wash-violet' />
        </div>
        <div className='lk-sparkle s1' />
        <div className='lk-sparkle s2' />
      </div>
    </>
  )
}

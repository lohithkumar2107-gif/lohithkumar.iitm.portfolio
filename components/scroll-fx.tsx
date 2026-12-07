'use client'

/** Scroll progress bar + slow aurora drift + sparkles. One passive scroll listener, rAF-throttled, no React re-renders. */

import { useEffect, useRef } from 'react'

export function ScrollFX() {
  const bar = useRef<HTMLDivElement>(null)
  const wash = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let raf = 0
    const update = () => {
      raf = 0
      const max = document.documentElement.scrollHeight - window.innerHeight
      const p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0
      if (bar.current) bar.current.style.transform = `scaleX(${p})`
      if (wash.current) wash.current.style.transform = `translate3d(0, ${(-p * 28).toFixed(2)}vh, 0)`
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    update()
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
        <div ref={wash} className='lk-wash' />
        <div className='lk-sparkle s1' />
        <div className='lk-sparkle s2' />
      </div>
    </>
  )
}

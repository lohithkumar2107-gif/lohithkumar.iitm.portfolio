'use client'

/**
 * React Bits-style 2D radial-gradient cursor glow (desktop fine pointer only, no WebGL).
 * Moves a single fixed element via transform: translate3d inside rAF only while the pointer moves.
 */

import { useEffect, useRef } from 'react'

export function CursorGlow() {
  const glowRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)')
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (!fine.matches || reduced.matches) return

    let raf = 0
    let targetX = -999
    let targetY = -999
    let visible = false

    const render = () => {
      raf = 0
      const el = glowRef.current
      if (!el) return
      el.style.transform = `translate3d(${targetX}px, ${targetY}px, 0)`
      el.style.opacity = visible ? '1' : '0'
    }

    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(render)
    }

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' && e.pointerType !== 'pen') return
      targetX = e.clientX
      targetY = e.clientY
      visible = true
      schedule()
    }

    const onLeave = () => {
      visible = false
      schedule()
    }

    const onMediaChange = () => {
      if (!fine.matches || reduced.matches) {
        visible = false
        schedule()
      }
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    document.addEventListener('mouseleave', onLeave)
    fine.addEventListener('change', onMediaChange)
    reduced.addEventListener('change', onMediaChange)

    return () => {
      window.removeEventListener('pointermove', onMove)
      document.removeEventListener('mouseleave', onLeave)
      fine.removeEventListener('change', onMediaChange)
      reduced.removeEventListener('change', onMediaChange)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [])

  return <div ref={glowRef} className='lk-cursor-glow' aria-hidden />
}

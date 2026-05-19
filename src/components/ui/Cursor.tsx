'use client'
import { useEffect, useRef } from 'react'

export default function Cursor() {
  const cursorRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let mx = 0, my = 0, rx = 0, ry = 0
    const move = (e: MouseEvent) => { mx = e.clientX; my = e.clientY }
    document.addEventListener('mousemove', move)

    let id: number
    const animate = () => {
      if (cursorRef.current) { cursorRef.current.style.left = mx + 'px'; cursorRef.current.style.top = my + 'px' }
      rx += (mx - rx) * 0.12; ry += (my - ry) * 0.12
      if (ringRef.current) { ringRef.current.style.left = rx + 'px'; ringRef.current.style.top = ry + 'px' }
      id = requestAnimationFrame(animate)
    }
    animate()

    const els = document.querySelectorAll('a, button, .paper-card, [data-hover]')
    const enter = () => { cursorRef.current?.classList.add('scale-[2]', 'bg-accent-light'); ringRef.current?.classList.add('scale-150', '!border-accent') }
    const leave = () => { cursorRef.current?.classList.remove('scale-[2]', 'bg-accent-light'); ringRef.current?.classList.remove('scale-150', '!border-accent') }
    els.forEach(el => { el.addEventListener('mouseenter', enter); el.addEventListener('mouseleave', leave) })

    return () => { document.removeEventListener('mousemove', move); cancelAnimationFrame(id) }
  }, [])

  return (
    <>
      <div ref={cursorRef} className="fixed w-2.5 h-2.5 bg-accent rounded-full pointer-events-none z-[9999] -translate-x-1/2 -translate-y-1/2 transition-transform duration-100" style={{ top: 0, left: 0 }} />
      <div ref={ringRef} className="fixed w-9 h-9 border border-accent/50 rounded-full pointer-events-none z-[9998] -translate-x-1/2 -translate-y-1/2 transition-all duration-[400ms]" style={{ top: 0, left: 0 }} />
    </>
  )
}

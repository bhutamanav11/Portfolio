'use client'
import { useEffect, useRef } from 'react'
import { stats } from '@/lib/data'

export default function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')!
    let W = canvas.width = canvas.offsetWidth
    let H = canvas.height = canvas.offsetHeight
    let hx = W / 2, hy = H / 2
    let animId: number

    const nodes = Array.from({ length: 28 }, () => ({
      x: Math.random() * W, y: Math.random() * H,
      vx: (Math.random() - 0.5) * 0.35, vy: (Math.random() - 0.5) * 0.35,
      r: Math.random() * 3 + 1.5,
      pulse: Math.random() * Math.PI * 2,
    }))

    canvas.addEventListener('mousemove', e => {
      const rect = canvas.getBoundingClientRect()
      hx = e.clientX - rect.left; hy = e.clientY - rect.top
    })

    const draw = () => {
      ctx.clearRect(0, 0, W, H)
      nodes.forEach(n => {
        n.x += n.vx; n.y += n.vy; n.pulse += 0.02
        if (n.x < 0 || n.x > W) n.vx *= -1
        if (n.y < 0 || n.y > H) n.vy *= -1
        const dx = hx - n.x, dy = hy - n.y
        const d = Math.sqrt(dx * dx + dy * dy)
        if (d < 120) { n.x -= dx * 0.003; n.y -= dy * 0.003 }
      })
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[j].x - nodes[i].x, dy = nodes[j].y - nodes[i].y
          const d = Math.sqrt(dx * dx + dy * dy)
          if (d < 130) {
            const a = (1 - d / 130) * 0.4
            ctx.beginPath()
            ctx.moveTo(nodes[i].x, nodes[i].y)
            ctx.lineTo(nodes[j].x, nodes[j].y)
            ctx.strokeStyle = `rgba(224,92,42,${a * 0.5})`
            ctx.lineWidth = a * 1.2
            ctx.stroke()
          }
        }
      }
      nodes.forEach(n => {
        const p = (Math.sin(n.pulse) + 1) / 2
        const g = ctx.createRadialGradient(n.x, n.y, 0, n.x, n.y, n.r * 4)
        g.addColorStop(0, `rgba(224,92,42,${0.4 + p * 0.4})`)
        g.addColorStop(1, 'rgba(224,92,42,0)')
        ctx.beginPath(); ctx.arc(n.x, n.y, n.r * 4, 0, Math.PI * 2)
        ctx.fillStyle = g; ctx.fill()
        ctx.beginPath(); ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(255,115,64,${0.6 + p * 0.4})`; ctx.fill()
      })
      animId = requestAnimationFrame(draw)
    }
    draw()

    const resize = () => {
      W = canvas.width = canvas.offsetWidth
      H = canvas.height = canvas.offsetHeight
    }
    window.addEventListener('resize', resize)
    return () => { cancelAnimationFrame(animId); window.removeEventListener('resize', resize) }
  }, [])

  return (
    <section id="hero" className="min-h-screen flex flex-col justify-center px-12 overflow-hidden">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center max-w-6xl mx-auto w-full pt-20">
        <div>
          <div className="flex items-center gap-3 mb-6 fade-up">
            <span className="block w-8 h-px bg-accent" />
            <span className="font-mono text-[0.72rem] text-accent tracking-widest uppercase">ML Engineer & AI Researcher</span>
          </div>
          <h1 className="font-display font-black leading-[0.95] tracking-[-0.04em] mb-2 fade-up" style={{ fontSize: 'clamp(3rem, 6vw, 5rem)' }}>
            Manav<br /><span className="text-accent">Bhuta</span>
          </h1>
          <p className="font-display text-text-secondary mb-8 fade-up" style={{ fontSize: 'clamp(1rem, 2vw, 1.3rem)' }}>
            Building intelligent systems that matter.
          </p>
          <p className="text-text-secondary leading-[1.8] max-w-lg mb-8 fade-up">
            Computer Engineering student at NMIMS, Mumbai — with <strong className="text-text-primary font-medium">3 published ML/AI papers</strong> across IEEE WCSC, DACS, and OTCON. I research LLM evaluation, reinforcement learning, and predictive modeling.
          </p>
          <div className="flex gap-8 mb-8 fade-up">
            {stats.map(s => (
              <div key={s.label} className="flex flex-col">
                <span className="font-display font-black text-[1.8rem] leading-none text-text-primary">{s.num}</span>
                <span className="font-mono text-[0.68rem] text-text-tertiary uppercase tracking-widest mt-1">{s.label}</span>
              </div>
            ))}
          </div>
          <div className="flex gap-4 fade-up">
            <a href="#research" className="btn-primary">
              View Research
            </a>
            <a href="#projects" className="btn-ghost">
              See Projects
            </a>
            <a
              href="/resume.pdf"
              download
              className="btn-ghost"
            >
              Download Resume
            </a>
          </div>
        </div>
        <div className="relative h-[420px] md:h-[480px]">
          <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
        </div>
      </div>
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40">
        <span className="font-mono text-[0.62rem] text-text-tertiary uppercase tracking-widest"></span>
        <div className="w-px h-10 bg-gradient-to-b from-text-tertiary to-transparent animate-pulse-slow" />
      </div>
    </section>
  )
}

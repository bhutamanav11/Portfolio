'use client'
import { useState } from 'react'
import { personalInfo } from '@/lib/data'

const contactLinks = [
  { icon: '✉', label: personalInfo.email, href: `mailto:${personalInfo.email}` },
  { icon: 'in', label: 'linkedin.com/in/manav-bhuta', href: personalInfo.linkedin },
  { icon: 'gh', label: 'github.com/bhutamanav11', href: personalInfo.github },
  { icon: '☎', label: personalInfo.phone, href: `tel:${personalInfo.phone}` },
]

export default function Contact() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [msg, setMsg] = useState('')

  const send = () => {
    if (!name || !email || !msg) return
    window.location.href = `mailto:${personalInfo.email}?subject=Portfolio Inquiry from ${name}&body=${encodeURIComponent(msg)}%0A%0AFrom: ${name} (${email})`
  }

  return (
    <section id="contact" className="py-32">
      <div className="max-w-6xl mx-auto px-12">
        <div className="mb-12">
          <div className="section-tag">05 — Contact</div>
        </div>
        <div className="grid md:grid-cols-2 gap-24 items-start">
          <div className="fade-up">
            <h2 className="font-display font-black tracking-[-0.04em] leading-[1.0] mb-6" style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)' }}>
              Let's build something<br /><span className="text-accent">important</span> together.
            </h2>
            <p className="text-text-secondary leading-[1.8] mb-8">
              Actively looking for ML/AI internship opportunities. If you're working on something interesting in AI research, intelligent systems, or applied ML — I'd love to talk.
            </p>
            <div className="flex flex-col">
              {contactLinks.map(l => (
                <a key={l.href} href={l.href} target="_blank" rel="noreferrer"
                  className="flex items-center gap-4 text-text-secondary text-sm border-b border-white/[0.06] py-4 transition-colors hover:text-text-primary group">
                  <div className="w-9 h-9 border border-white/10 rounded flex items-center justify-center transition-colors group-hover:border-accent/40 group-hover:text-accent text-sm flex-shrink-0">
                    {l.icon}
                  </div>
                  {l.label}
                </a>
              ))}
            </div>
          </div>
          <div className="fade-up flex flex-col gap-4">
            <input value={name} onChange={e => setName(e.target.value)} placeholder="Your name"
              className="w-full bg-bg-2 border border-white/[0.06] rounded px-4 py-3 text-text-primary text-sm outline-none focus:border-accent/50 placeholder:text-text-tertiary transition-colors" />
            <input value={email} onChange={e => setEmail(e.target.value)} placeholder="Your email" type="email"
              className="w-full bg-bg-2 border border-white/[0.06] rounded px-4 py-3 text-text-primary text-sm outline-none focus:border-accent/50 placeholder:text-text-tertiary transition-colors" />
            <textarea value={msg} onChange={e => setMsg(e.target.value)} placeholder="Your message..." rows={5}
              className="w-full bg-bg-2 border border-white/[0.06] rounded px-4 py-3 text-text-primary text-sm outline-none focus:border-accent/50 placeholder:text-text-tertiary transition-colors resize-none" />
            <button onClick={send} className="btn-primary text-center w-full">Send Message →</button>
          </div>
        </div>
      </div>
    </section>
  )
}

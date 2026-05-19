'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'

const links = [
  { href: '#about', label: 'About' },
  { href: '#research', label: 'Research' },
  { href: '#projects', label: 'Projects' },
  { href: '#experience', label: 'Experience' },
  { href: '#contact', label: 'Contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handler)
    return () => window.removeEventListener('scroll', handler)
  }, [])

  return (
    <nav className={`fixed top-0 left-0 right-0 z-[1000] px-12 h-16 flex items-center justify-between border-b transition-all duration-300 ${
      scrolled ? 'bg-bg/90 backdrop-blur-xl border-white/[0.06]' : 'border-transparent'
    }`}>
      <a href="#hero" className="font-display font-black text-lg tracking-tight text-text-primary">
        MB<span className="text-accent">.</span>
      </a>
      <ul className="hidden md:flex gap-10 list-none items-center">
        {links.map(l => (
          <li key={l.href}>
            <a href={l.href} className="font-mono text-[0.72rem] text-text-secondary hover:text-text-primary tracking-widest uppercase transition-colors duration-200 relative group">
              {l.label}
              <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-accent transition-all duration-300 group-hover:w-full" />
            </a>
          </li>
        ))}
      </ul>
      <a href="mailto:bhutamanav@gmail.com" className="font-mono text-[0.72rem] text-accent border border-accent/40 px-4 py-2 rounded-sm tracking-wider transition-all duration-200 hover:bg-accent/10 hover:border-accent">
        Get In Touch →
      </a>
    </nav>
  )
}

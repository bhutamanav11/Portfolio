'use client'
import { useState, useRef } from 'react'

const COMMANDS: Record<string, string> = {
  whoami: 'Manav Bhuta — ML Engineer & AI Researcher\nNMIMS Mumbai · CGPA 3.68/4.0',
  skills: 'Python · C++ · SQL\nScikit-learn · TensorFlow · LangChain · Transformers\nPandas · NumPy · Streamlit · Hugging Face',
  papers: 'IEEE WCSC 2026: LLM Evaluation in RAG Systems\nDACS 2025: Box Office Revenue Prediction (R²=0.77)\nOTCON 5.0: Eco-Scheduler (RL-based cloud workloads)',
  contact: 'Email: bhutamanav@gmail.com\nLinkedIn: linkedin.com/in/manav-bhuta\nGitHub: github.com/bhutamanav11',
  help: 'Commands: whoami · skills · papers · contact · clear · exit',
  exit: '__EXIT__',
  clear: '__CLEAR__',
}

type Line = { type: 'cmd' | 'out'; text: string }

export default function Terminal() {
  const [open, setOpen] = useState(false)
  const [input, setInput] = useState('')
  const [lines, setLines] = useState<Line[]>([
    { type: 'out', text: 'Manav Bhuta — ML Engineer & AI Researcher' },
    { type: 'out', text: '→ IEEE WCSC 2026 · DACS 2025 · OTCON 5.0' },
    { type: 'out', text: 'Type "help" for commands.' },
  ])
  const bodyRef = useRef<HTMLDivElement>(null)

  const run = (e: React.KeyboardEvent) => {
    if (e.key !== 'Enter') return
    const cmd = input.trim().toLowerCase()
    setInput('')
    if (!cmd) return
    if (COMMANDS[cmd] === '__EXIT__') { setOpen(false); return }
    if (COMMANDS[cmd] === '__CLEAR__') { setLines([]); return }
    const out = COMMANDS[cmd] || `Command not found: ${cmd}. Try "help".`
    setLines(prev => [...prev, { type: 'cmd', text: cmd }, ...out.split('\n').map(t => ({ type: 'out' as const, text: t }))])
    setTimeout(() => { if (bodyRef.current) bodyRef.current.scrollTop = bodyRef.current.scrollHeight }, 50)
  }

  if (!open) return (
    <button onClick={() => setOpen(true)}
      className="fixed bottom-8 right-8 font-mono text-[0.68rem] text-text-tertiary bg-bg-2 border border-white/[0.06] px-4 py-2 rounded cursor-none hover:text-accent hover:border-accent/30 transition-colors z-50">
      $ _
    </button>
  )

  return (
    <div className="fixed inset-0 bg-black/85 backdrop-blur-xl z-[5000] flex items-center justify-center" onClick={() => setOpen(false)}>
      <div className="w-[640px] max-w-[90vw] bg-bg border border-white/10 rounded-lg overflow-hidden" onClick={e => e.stopPropagation()}>
        <div className="px-4 py-3 bg-bg-2 border-b border-white/[0.06] flex items-center gap-2">
          <button onClick={() => setOpen(false)} className="w-3 h-3 rounded-full bg-[#ff5f57]" />
          <div className="w-3 h-3 rounded-full bg-[#febc2e]" />
          <div className="w-3 h-3 rounded-full bg-[#28c840]" />
          <span className="font-mono text-[0.68rem] text-text-tertiary mx-auto">manav@nmims ~ portfolio</span>
        </div>
        <div ref={bodyRef} className="p-6 font-mono text-[0.8rem] leading-[1.8] text-text-secondary h-[300px] overflow-y-auto">
          {lines.map((l, i) => (
            <div key={i}>
              {l.type === 'cmd'
                ? <><span className="text-accent">manav@portfolio:~$</span> <span className="text-text-primary">{l.text}</span></>
                : <span style={{ color: l.text.startsWith('OPEN') ? '#28c840' : undefined }}>{l.text}</span>}
            </div>
          ))}
        </div>
        <div className="px-6 pb-4 border-t border-white/[0.06] pt-3">
          <div className="flex gap-2 items-center">
            <span className="font-mono text-[0.8rem] text-accent">manav@portfolio:~$</span>
            <input value={input} onChange={e => setInput(e.target.value)} onKeyDown={run}
              autoFocus placeholder="type a command..."
              className="flex-1 bg-transparent border-none outline-none font-mono text-[0.8rem] text-text-primary placeholder:text-text-tertiary cursor-text" />
          </div>
        </div>
      </div>
    </div>
  )
}

import { skills } from '@/lib/data'

export default function About() {
  return (
    <section id="about" className="py-32">
      <div className="max-w-6xl mx-auto px-12">
        <div className="mb-16">
          <div className="section-tag">01 — About</div>
          <h2 className="font-display font-black tracking-[-0.03em] leading-[1.05]" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}>
            The Story So Far
          </h2>
        </div>
        <div className="grid md:grid-cols-2 gap-24 items-start">
          <div className="fade-up space-y-5">
            <p className="text-base leading-[1.9]">
              I'm a <strong className="text-text-primary font-medium">3rd-year Computer Engineering student</strong> at NMIMS, Mumbai, working at the intersection of machine learning research and engineering. I don't just study AI — I publish about it.
            </p>
            <p className="text-text-secondary leading-[1.9]">
              My research spans <strong className="text-text-primary font-medium">LLM evaluation in RAG systems</strong>, <strong className="text-text-primary font-medium">carbon-aware reinforcement learning</strong>, and <strong className="text-text-primary font-medium">predictive ML pipelines</strong>. I've had work accepted at IEEE WCSC 2026, DACS 2025, and OTCON 5.0.
            </p>
            <p className="text-text-secondary leading-[1.9]">
              Outside research, I've led ML events as Sub-Head at DataMavericks, mentored peers, and competed as a <strong className="text-text-primary font-medium">Datathon finalist</strong> at Analytika NMIMS.
            </p>
            <p className="text-text-secondary leading-[1.9]">
              I'm actively seeking <strong className="text-text-primary font-medium">ML/AI internships</strong> where I can deploy intelligent systems at scale — not just build them in notebooks.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4 fade-up">
            {skills.map(s => (
              <div key={s.title} className="bg-bg-2 border border-white/[0.06] rounded-lg p-5 transition-all duration-300 hover:border-accent/25 hover:-translate-y-0.5">
                <div className="font-mono text-[0.65rem] text-accent uppercase tracking-widest mb-3">{s.title}</div>
                <div className="flex flex-wrap gap-1.5">
                  {s.items.map(item => (
                    <span key={item} className="font-mono text-[0.62rem] text-text-secondary bg-bg-3 border border-white/[0.06] px-2 py-0.5 rounded-sm">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

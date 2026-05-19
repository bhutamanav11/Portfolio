import { projects } from '@/lib/data'

export default function Projects() {
  return (
    <section id="projects" className="py-32">
      <div className="max-w-6xl mx-auto px-12">
        <div className="mb-16">
          <div className="section-tag">03 — Projects</div>
          <h2 className="font-display font-black tracking-[-0.03em] leading-[1.05]" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}>
            Built, Shipped, Learned
          </h2>
        </div>
        <div className="grid md:grid-cols-2 gap-6">
          {projects.map(p => (
            <div key={p.id} className={`fade-up bg-bg-2 border border-white/[0.06] rounded-lg overflow-hidden transition-all duration-300 hover:border-accent/25 hover:-translate-y-1 ${p.featured ? 'md:col-span-2' : ''}`}>
              <div className="px-8 pt-6 flex justify-between items-start">
                <span className="font-mono text-[0.65rem] text-text-tertiary tracking-wider">{p.num}</span>
                {p.githubUrl && (
                  <a href={p.githubUrl} target="_blank" rel="noreferrer" className="font-mono text-[0.65rem] text-text-tertiary hover:text-accent transition-colors">
                    ↗ GitHub
                  </a>
                )}
              </div>
              <div className={`p-8 pt-4 ${p.featured ? 'md:grid md:grid-cols-2 md:gap-12 items-start' : ''}`}>
                <div>
                  <h3 className="font-display font-bold text-lg tracking-[-0.02em] leading-tight mb-3">{p.title}</h3>
                  <p className="text-sm text-text-secondary leading-[1.75] mb-4">{p.description}</p>
                  {p.metric && (
                    <div className="inline-flex items-center gap-2 font-mono text-[0.68rem] text-accent bg-accent/10 border border-accent/15 px-3 py-1 rounded-sm mb-4">
                      📊 {p.metric}
                    </div>
                  )}
                </div>
                <div>
                  {p.featured && p.detailDesc && (
                    <p className="text-sm text-text-secondary leading-[1.75] mb-4">{p.detailDesc}</p>
                  )}
                  <div className="flex flex-wrap gap-1.5">
                    {p.techStack.map(t => (
                      <span key={t} className="font-mono text-[0.6rem] text-text-tertiary bg-bg-3 border border-white/[0.06] px-2 py-0.5 rounded-sm">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

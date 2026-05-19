import { papers } from '@/lib/data'

export default function Research() {
  return (
    <section id="research" className="py-32 bg-bg-2">
      <div className="max-w-6xl mx-auto px-12">
        <div className="mb-16">
          <div className="section-tag">02 — Research</div>
          <h2 className="font-display font-black tracking-[-0.03em] leading-[1.05]" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}>
            Published Work
          </h2>
        </div>
        <div className="flex flex-col gap-6">
          {papers.map((p, i) => (
            <div key={p.id} className="fade-up bg-bg border border-white/[0.06] rounded-lg p-8 relative overflow-hidden
              transition-all duration-300 hover:border-accent/20 hover:translate-x-1 group">
              <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-accent scale-y-0 origin-bottom transition-transform duration-500 group-hover:scale-y-100" />
              <div className="flex justify-between items-start gap-8 mb-4">
                <span className="font-mono text-[0.68rem] text-accent tracking-widest uppercase bg-accent/10 border border-accent/20 px-3 py-1 rounded-sm whitespace-nowrap">
                  {p.venue}
                </span>
                <span className="font-mono text-[0.65rem] text-text-tertiary whitespace-nowrap">{p.status}</span>
              </div>
              <h3 className="font-display font-bold text-lg tracking-[-0.02em] leading-tight mb-3">{p.title}</h3>
              <p className="text-sm text-text-secondary leading-[1.8] mb-5">{p.abstract}</p>
              <div className="flex flex-wrap gap-2">
                {p.tags.map(tag => (
                  <span key={tag} className="font-mono text-[0.62rem] text-text-tertiary bg-bg-3 border border-white/[0.06] px-2 py-0.5 rounded-sm">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

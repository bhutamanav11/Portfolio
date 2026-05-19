import { experience, achievements } from '@/lib/data'

export default function Experience() {
  return (
    <section id="experience" className="py-32 bg-bg-2">
      <div className="max-w-6xl mx-auto px-12">
        <div className="mb-16">
          <div className="section-tag">04 — Experience</div>
          <h2 className="font-display font-black tracking-[-0.03em] leading-[1.05]" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}>
            Roles & Achievements
          </h2>
        </div>
        <div className="grid md:grid-cols-2 gap-20 items-start">
          {/* Timeline */}
          <div className="fade-up relative border-l border-white/[0.06] pl-8">
            {experience.map((e, i) => (
              <div key={i} className="relative mb-10 last:mb-0">
                <div className="absolute -left-[2.3rem] top-1.5 w-2 h-2 rounded-full bg-accent shadow-[0_0_12px_rgba(224,92,42,0.5)]" />
                <div className="font-mono text-[0.65rem] text-text-tertiary uppercase tracking-widest mb-1">{e.date}</div>
                <div className="font-display font-bold text-[1rem] tracking-tight mb-0.5">{e.title}</div>
                <div className="text-sm text-accent mb-2">{e.org}</div>
                <div className="text-sm text-text-secondary leading-[1.7]">{e.desc}</div>
              </div>
            ))}
          </div>
          {/* Achievements */}
          <div className="fade-up flex flex-col gap-3">
            {achievements.map((a, i) => (
              <div key={i} className="bg-bg border border-white/[0.06] rounded-lg px-5 py-4 flex items-start gap-4 transition-colors hover:border-accent/25">
                <div className="w-9 h-9 bg-accent/10 border border-accent/20 rounded flex items-center justify-center text-base flex-shrink-0">
                  {a.icon}
                </div>
                <div>
                  <div className="font-display font-semibold text-sm mb-0.5">{a.title}</div>
                  <div className="text-xs text-text-secondary">{a.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

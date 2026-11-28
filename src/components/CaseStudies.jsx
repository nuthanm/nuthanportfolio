import { FiCheckCircle, FiCompass, FiTarget } from 'react-icons/fi'
import { caseStudies } from '../data'
import { Reveal, SectionHeader } from './ui'

const steps = [
  { key: 'problem', label: 'Problem', icon: FiTarget },
  { key: 'approach', label: 'Approach', icon: FiCompass },
  { key: 'outcome', label: 'Outcome', icon: FiCheckCircle },
]

function CaseStudy({ study, index }) {
  const number = String(index + 1).padStart(2, '0')
  return (
    <Reveal delay={Math.min(index * 0.06, 0.2)}>
      <article className="card spotlight grid lg:grid-cols-12 gap-6 lg:gap-10 p-6 md:p-8">
        <header className="lg:col-span-4 flex flex-col">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-fg-3">
            <span className="text-accent">{number}</span>
            <span className="mx-2 text-line">/</span>
            {study.client} · {study.period}
          </p>
          <h3 className="mt-3 text-xl md:text-2xl font-semibold text-fg leading-snug">{study.title}</h3>
          <div className="mt-5 lg:mt-auto lg:pt-6 flex flex-wrap gap-1.5">
            {study.tags.map((tag) => (
              <span key={tag} className="chip">{tag}</span>
            ))}
          </div>
        </header>

        <ol className="lg:col-span-8 grid md:grid-cols-3 gap-px rounded-xl overflow-hidden border border-line bg-line">
          {steps.map(({ key, label, icon: Icon }) => (
            <li
              key={key}
              className="p-5 bg-card"
              style={key === 'outcome' ? { backgroundImage: 'linear-gradient(rgb(var(--accent) / 0.07), rgb(var(--accent) / 0.07))' } : undefined}
            >
              <p
                className={`flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] ${
                  key === 'outcome' ? 'text-accent' : 'text-fg-3'
                }`}
              >
                <Icon size={13} aria-hidden="true" /> {label}
              </p>
              <p className="mt-3 text-sm text-fg-2 leading-relaxed">{study[key]}</p>
            </li>
          ))}
        </ol>
      </article>
    </Reveal>
  )
}

export default function CaseStudies() {
  if (!caseStudies?.length) return null

  return (
    <section id="case-studies" className="section-padding border-t border-line scroll-mt-20">
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          index="03"
          eyebrow="Case studies"
          title="Architecture in practice."
          description="Selected client and internal engagements: the problem, how I approached it and what changed."
        />

        <div className="flex flex-col gap-4">
          {caseStudies.map((study, i) => (
            <CaseStudy key={study.id} study={study} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}

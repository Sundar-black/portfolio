import { PORTFOLIO } from '../data/portfolio';

export function Fallback2D() {
  return (
    <div className="min-h-screen bg-[#05060b] text-slate-100 px-6 py-12">
      <div className="max-w-4xl mx-auto space-y-16">
        <header className="text-center space-y-6">
          <img
            src="/me.png"
            alt={PORTFOLIO.name}
            className="mx-auto w-56 h-auto rounded-2xl border border-[#54C5F8]/40 shadow-[0_0_40px_rgba(84,197,248,0.2)]"
          />
          <div>
            <h1 className="font-display text-4xl sm:text-6xl font-extrabold tracking-tight text-white">
              {PORTFOLIO.name}
            </h1>
            <p className="mt-2 font-mono text-sm sm:text-base text-[#54C5F8]">
              {PORTFOLIO.subtitle}
            </p>
          </div>
          <p className="text-xs font-mono text-slate-400">
            WebGL is unavailable in this browser — showing accessible 2D view.
          </p>
        </header>

        <section className="glass-panel rounded-2xl p-6 sm:p-8 space-y-3">
          <h2 className="font-display text-2xl font-bold text-[#54C5F8]">About</h2>
          <p className="text-slate-200 leading-relaxed">{PORTFOLIO.about}</p>
        </section>

        <section className="glass-panel rounded-2xl p-6 sm:p-8 space-y-5">
          <div>
            <h2 className="font-display text-2xl font-bold text-[#54C5F8]">Experience</h2>
            <p className="mt-1 text-lg font-semibold text-white">
              {PORTFOLIO.experience.role} · {PORTFOLIO.experience.company} ({PORTFOLIO.experience.duration})
            </p>
          </div>
          <div className="grid grid-cols-3 gap-4">
            {PORTFOLIO.experience.counters.map((c) => (
              <div key={c.label} className="rounded-xl bg-white/5 p-4 text-center border border-white/10">
                <div className="font-display text-2xl font-extrabold text-[#54C5F8]">{c.value}</div>
                <div className="text-xs text-slate-400 mt-1">{c.label}</div>
              </div>
            ))}
          </div>
          <ul className="grid sm:grid-cols-2 gap-2 text-sm text-slate-300 list-disc list-inside">
            {PORTFOLIO.experience.points.map((pt) => (
              <li key={pt}>{pt}</li>
            ))}
          </ul>
        </section>

        <section className="glass-panel rounded-2xl p-6 sm:p-8 space-y-4">
          <h2 className="font-display text-2xl font-bold text-[#54C5F8]">Skills</h2>
          <div className="flex flex-wrap gap-2">
            {PORTFOLIO.skills.map((skill) => (
              <span
                key={skill}
                className="glass-pill rounded-full px-3.5 py-1.5 text-xs font-mono text-slate-200"
              >
                {skill}
              </span>
            ))}
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="font-display text-2xl font-bold text-[#54C5F8]">Projects</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {PORTFOLIO.projects.map((p) => (
              <div key={p.id} className="glass-panel rounded-2xl p-6 space-y-2">
                <h3 className="font-display text-xl font-bold text-white">{p.name}</h3>
                <p className="text-xs font-mono text-[#54C5F8]">{p.tagline}</p>
                <p className="text-sm text-slate-300">{p.description}</p>
                <div className="flex flex-wrap gap-1.5 pt-2">
                  {p.stack.map((tech) => (
                    <span key={tech} className="rounded-md bg-white/5 px-2 py-0.5 text-[11px] font-mono text-slate-300">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="glass-panel rounded-2xl p-6 sm:p-8 space-y-2">
          <h2 className="font-display text-2xl font-bold text-[#54C5F8]">Education</h2>
          <p className="text-lg font-semibold text-white">{PORTFOLIO.education.degree}</p>
          <p className="text-slate-300">
            {PORTFOLIO.education.institution} · Graduated in {PORTFOLIO.education.graduated}
          </p>
        </section>

        <footer className="glass-panel rounded-2xl p-6 sm:p-8 space-y-3">
          <h2 className="font-display text-2xl font-bold text-[#54C5F8]">Contact</h2>
          <div className="grid sm:grid-cols-2 gap-3 text-sm">
            <a className="text-slate-200 hover:text-[#54C5F8]" href={`mailto:${PORTFOLIO.contact.email}`}>
              {PORTFOLIO.contact.email}
            </a>
            <span className="text-slate-300">{PORTFOLIO.contact.location}</span>
            <a className="text-slate-200 hover:text-[#54C5F8]" href={PORTFOLIO.contact.linkedin} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
            <a className="text-slate-200 hover:text-[#54C5F8]" href={PORTFOLIO.contact.github} target="_blank" rel="noreferrer">
              GitHub
            </a>
          </div>
        </footer>
      </div>
    </div>
  );
}

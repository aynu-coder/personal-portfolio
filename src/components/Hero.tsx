import { ArrowDown, Sparkles } from 'lucide-react';

export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-cream-50 pt-32 pb-20 lg:pt-40 lg:pb-28"
    >
      <div className="absolute right-0 top-0 -z-10 h-[500px] w-[500px] rounded-full bg-teal-500/15 blur-3xl" />
      <div className="absolute -left-20 bottom-0 -z-10 h-[400px] w-[400px] rounded-full bg-amber-400/10 blur-3xl" />

      <div className="mx-auto max-w-content px-6">
        <div className="flex items-center gap-2 animate-fade-in-up">
          <span className="tag bg-teal-500/10 text-amber-400 border border-teal-500/30">
            <Sparkles className="h-3 w-3" />
            Available for opportunities
          </span>
        </div>

        <h1 className="section-heading mt-6 max-w-4xl text-4xl text-ink-50 sm:text-5xl lg:text-6xl xl:text-7xl animate-fade-in-up">
          Software engineer
          <br />
          <span className="text-teal-400">designing</span> and{' '}
          <span className="text-amber-400">creating</span>
          <br />
          across disciplines.
        </h1>

        <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-300 animate-fade-in-up-delay-1">
          I'm Aynalem Eshetu — a final-year Software Engineering student at
          Bahir Dar University who builds web applications and designs visual
          identities. I work at the intersection of code and craft.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-4 animate-fade-in-up-delay-2">
          <a
            href="#work"
            className="group inline-flex items-center gap-2 rounded-xl bg-teal-500 px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-teal-400 focus-ring"
          >
            View my work
            <ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
          </a>
          <a
            href="#creative"
            className="inline-flex items-center gap-2 rounded-xl border border-cream-400 px-6 py-3 text-sm font-semibold text-ink-100 transition-all hover:border-amber-400 hover:text-amber-400 focus-ring"
          >
            Creative portfolio
          </a>
        </div>

        <div className="mt-16 grid grid-cols-2 gap-6 sm:grid-cols-4 animate-fade-in-up-delay-3">
          {[
            { label: 'Years coding', value: '4+' },
            { label: 'GitHub projects', value: '12+' },
            { label: 'Disciplines', value: '2' },
            { label: 'Currently', value: 'Student' },
          ].map((stat) => (
            <div key={stat.label} className="border-l-2 border-cream-400 pl-4">
              <p className="font-display text-3xl font-bold text-ink-50 lg:text-4xl">
                {stat.value}
              </p>
              <p className="mt-1 text-xs font-medium uppercase tracking-wider text-ink-400">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

import { skills } from '@/data/portfolio';

const categories: { label: string; key: keyof typeof skills }[] = [
  { label: 'Languages', key: 'languages' },
  { label: 'Frontend', key: 'frontend' },
  { label: 'Backend & Data', key: 'backend' },
  { label: 'Tools & Workflow', key: 'tools' },
  { label: 'Design', key: 'design' },
];

export function Skills() {
  return (
    <section id="skills" className="bg-cream-50 py-20 lg:py-28">
      <div className="mx-auto max-w-content px-6">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wider text-amber-400">
            Technical Skills
          </p>
          <h2 className="section-heading mt-3 text-3xl text-ink-50 sm:text-4xl lg:text-5xl">
            Tools of the trade
          </h2>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-ink-300">
            Languages, frameworks, and tools I've used across my software
            projects and design work.
          </p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((cat) => (
            <div key={cat.key} className="card p-6 hover:border-teal-400 hover:shadow-md hover:shadow-teal-500/5">
              <p className="text-xs font-semibold uppercase tracking-wider text-ink-400">
                {cat.label}
              </p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {skills[cat.key].map((skill) => (
                  <li
                    key={skill}
                    className="rounded-lg bg-cream-400/40 border border-cream-400 px-3 py-1.5 text-sm font-medium text-ink-200"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

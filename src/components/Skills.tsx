import { useRef } from 'react';
import { projects, skills } from '@/data/portfolio';
import { useSectionMotion } from '@/hooks/useSectionMotion';

const categories: { label: string; key: keyof typeof skills }[] = [
  { label: 'Languages', key: 'languages' },
  { label: 'Frontend', key: 'frontend' },
  { label: 'Backend & Data', key: 'backend' },
  { label: 'Tools & Workflow', key: 'tools' },
  { label: 'Design', key: 'design' },
];

export function Skills() {
  const sectionRef = useRef<HTMLElement | null>(null);
  useSectionMotion(sectionRef);

  return (
    <section ref={sectionRef} id="skills" className="bg-cream-50 py-20 lg:py-28">
      <div className="mx-auto max-w-content px-6">
        <div>
          <p data-reveal className="text-sm font-semibold uppercase tracking-wider text-amber-400">
            Technical Skills
          </p>
          <h2 data-reveal className="section-heading mt-3 text-3xl text-ink-50 sm:text-4xl lg:text-5xl">
            Tools of the trade
          </h2>
          <p data-reveal className="mt-4 max-w-xl text-base leading-relaxed text-ink-300">
            Languages, frameworks, and tools I've used across my software
            projects and design work.
          </p>
        </div>

        <div className="mt-12 grid items-start gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="grid gap-5 sm:grid-cols-2">
            {categories.map((cat) => (
              <div data-reveal key={cat.key} className="card p-6 hover:border-teal-400 hover:shadow-md hover:shadow-teal-500/5">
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
          <figure data-reveal className="card overflow-hidden">
            <div data-reveal-image className="overflow-hidden bg-cream-300">
              <img
                src={projects[0].images[0]}
                alt="Hospitality Management System project screenshot"
                className="aspect-[4/3] w-full object-cover object-top"
                loading="lazy"
                decoding="async"
              />
            </div>
            <figcaption className="p-4 text-sm font-medium text-ink-300">
              A look at the software work behind these skills
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}

import { useState } from 'react';
import { ExternalLink, Github, ChevronDown, Check } from 'lucide-react';
import { projects, type Project } from '@/data/portfolio';

export function Projects() {
  const [expanded, setExpanded] = useState<string | null>(null);

  return (
    <section id="work" className="bg-cream-50 py-20 lg:py-28">
      <div className="mx-auto max-w-content px-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-amber-400">
              Software Projects
            </p>
            <h2 className="section-heading mt-3 text-3xl text-ink-50 sm:text-4xl lg:text-5xl">
              Selected engineering work
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-ink-400">
            Projects from my GitHub, built across internships, coursework, and
            self-directed learning. Every link points to the actual repository.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {projects.map((project) => (
            <ProjectCard
              key={project.title}
              project={project}
              isExpanded={expanded === project.title}
              onToggle={() =>
                setExpanded((cur) => (cur === project.title ? null : project.title))
              }
            />
          ))}
        </div>

        <div className="mt-10 flex items-center justify-center">
          <a
            href="https://github.com/aynu-coder?tab=repositories"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border border-cream-400 px-6 py-3 text-sm font-semibold text-ink-100 transition-all hover:border-amber-400 hover:text-amber-400 focus-ring"
          >
            <Github className="h-4 w-4" />
            See all repositories on GitHub
          </a>
        </div>
      </div>
    </section>
  );
}

function ProjectCard({
  project,
  isExpanded,
  onToggle,
}: {
  project: Project;
  isExpanded: boolean;
  onToggle: () => void;
}) {
  return (
    <article className="card group flex flex-col overflow-hidden hover:border-teal-400 hover:shadow-lg hover:shadow-teal-500/5">
      {/* Screenshot placeholder */}
      <div className="relative aspect-[16/10] overflow-hidden bg-gradient-to-br from-cream-300 to-cream-400">
        <div className="flex h-full flex-col items-center justify-center gap-2 p-6 text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-cream-100 shadow-sm">
            <Github className="h-6 w-6 text-ink-400" />
          </div>
          <p className="text-sm font-medium text-ink-400">
            {project.screenshotHint}
          </p>
          <p className="rounded-full bg-mint-300/15 px-3 py-1 text-xs font-medium text-mint-300">
            Screenshot needed — see notes below
          </p>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center justify-between gap-3">
          <span className="tag bg-teal-500/10 text-amber-400">{project.category}</span>
          <div className="flex items-center gap-2">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-ink-400 transition-colors hover:text-amber-400 focus-ring rounded"
              aria-label={`${project.title} on GitHub`}
            >
              <Github className="h-4 w-4" />
            </a>
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-ink-400 transition-colors hover:text-amber-400 focus-ring rounded"
                aria-label={`${project.title} live demo`}
              >
                <ExternalLink className="h-4 w-4" />
              </a>
            )}
          </div>
        </div>

        <h3 className="mt-3 font-display text-lg font-semibold text-ink-50">
          {project.title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-ink-300">
          {project.description}
        </p>

        {/* Tech tags */}
        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="rounded-md bg-cream-400/50 px-2.5 py-1 text-xs font-medium text-ink-300"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Expandable details */}
        <button
          onClick={onToggle}
          className="mt-4 flex items-center gap-1 text-sm font-medium text-teal-400 transition-colors hover:text-teal-300 focus-ring rounded"
        >
          <ChevronDown
            className={`h-4 w-4 transition-transform ${isExpanded ? 'rotate-180' : ''}`}
          />
          {isExpanded ? 'Hide details' : 'View details'}
        </button>

        {isExpanded && (
          <div className="mt-4 space-y-4 border-t border-cream-400 pt-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-ink-400">
                Key features
              </p>
              <ul className="mt-2 space-y-1.5">
                {project.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2 text-sm text-ink-300">
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-mint-300" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-ink-400">
                My contribution
              </p>
              <p className="mt-1 text-sm leading-relaxed text-ink-300">
                {project.contribution}
              </p>
            </div>
          </div>
        )}
      </div>
    </article>
  );
}

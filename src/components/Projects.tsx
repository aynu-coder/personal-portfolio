import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, ExternalLink, Github } from 'lucide-react';
import { projects, type Project } from '@/data/portfolio';
import { useSectionMotion } from '@/hooks/useSectionMotion';

export function Projects() {
  const sectionRef = useRef<HTMLElement | null>(null);
  useSectionMotion(sectionRef);

  return (
    <section ref={sectionRef} id="work" className="bg-cream-50 py-20 lg:py-28">
      <div className="mx-auto max-w-content px-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p data-reveal className="text-sm font-semibold uppercase tracking-wider text-amber-400">
              Software Projects
            </p>
            <h2 data-reveal className="section-heading mt-3 text-3xl text-ink-50 sm:text-4xl lg:text-5xl">
              Selected engineering work
            </h2>
          </div>
          <p data-reveal className="max-w-sm text-sm leading-relaxed text-ink-400">
            A few projects I have built across hospitality, agriculture, travel,
            social media, and online shopping.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {projects.map((project) => (
            <ProjectCard
              key={project.title}
              project={project}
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
}: {
  project: Project;
}) {
  const [selectedImage, setSelectedImage] = useState(0);
  const dragStartX = useRef<number | null>(null);
  const ignoreNextClick = useRef(false);

  useEffect(() => {
    if (project.images.length < 2) return;
    const interval = window.setInterval(() => {
      setSelectedImage((current) => (current + 1) % project.images.length);
    }, 4500);
    return () => window.clearInterval(interval);
  }, [project.images.length]);

  const moveImage = (direction: number) => {
    setSelectedImage((current) =>
      (current + direction + project.images.length) % project.images.length,
    );
  };

  const finishSwipe = (endX: number) => {
    if (dragStartX.current === null) return;
    const distance = endX - dragStartX.current;
    if (Math.abs(distance) > 40) {
      moveImage(distance < 0 ? 1 : -1);
      ignoreNextClick.current = true;
      window.setTimeout(() => {
        ignoreNextClick.current = false;
      }, 350);
    }
    dragStartX.current = null;
  };

  return (
    <article data-reveal className="card group flex flex-col overflow-hidden hover:border-teal-400 hover:shadow-lg hover:shadow-teal-500/5">
      <div
        data-reveal-image
        className="relative aspect-[16/10] touch-pan-y cursor-grab overflow-hidden bg-cream-300 active:cursor-grabbing"
        role="region"
        aria-label={`${project.title} screenshots`}
        aria-roledescription="carousel"
        onPointerDown={(event) => {
          if ((event.target as HTMLElement).closest?.('button')) return;
          dragStartX.current = event.clientX;
        }}
        onPointerUp={(event) => finishSwipe(event.clientX)}
        onPointerCancel={() => {
          dragStartX.current = null;
        }}
      >
        <div
          className="flex h-full transition-transform duration-500 ease-out"
          style={{
            transform: `translateX(-${(selectedImage / project.images.length) * 100}%)`,
          }}
          onClick={() => {
            if (ignoreNextClick.current) {
              ignoreNextClick.current = false;
              return;
            }
            moveImage(1);
          }}
          onKeyDown={(event) => {
            if (event.key === 'Enter' || event.key === ' ') {
              event.preventDefault();
              moveImage(1);
            }
          }}
          role="button"
          tabIndex={0}
          aria-label={`Advance ${project.title} screenshots`}
        >
          {project.images.map((image, index) => (
            <img
              key={image}
              src={image}
              alt={`${project.title} screenshot ${index + 1}`}
              className="h-full w-full flex-none object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.025]"
              loading="lazy"
              decoding="async"
              draggable={false}
            />
          ))}
        </div>
        <button
          type="button"
          onClick={() => moveImage(-1)}
          aria-label={`Previous ${project.title} screenshot`}
          className="absolute left-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-cream-50/30 bg-cream-50/80 text-ink-50 backdrop-blur-sm transition hover:bg-teal-500 hover:text-cream-50 focus-ring"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button
          type="button"
          onClick={() => moveImage(1)}
          aria-label={`Next ${project.title} screenshot`}
          className="absolute right-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-cream-50/30 bg-cream-50/80 text-ink-50 backdrop-blur-sm transition hover:bg-teal-500 hover:text-cream-50 focus-ring"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
        <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-1.5">
          {project.images.map((_, index) => (
            <span
              key={index}
              aria-hidden="true"
              className={`h-1 rounded-full transition-all ${
                selectedImage === index ? 'w-6 bg-teal-300' : 'w-2 bg-cream-50/70'
              }`}
            />
          ))}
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

      </div>
    </article>
  );
}

import { useRef } from 'react';
import { ExternalLink } from 'lucide-react';
import { creativeWorks } from '@/data/portfolio';
import { useSectionMotion } from '@/hooks/useSectionMotion';

export function CreativeWork() {
  const sectionRef = useRef<HTMLElement | null>(null);
  useSectionMotion(sectionRef);

  return (
    <section ref={sectionRef} id="creative" className="bg-cream-100 py-20 lg:py-28">
      <div className="mx-auto max-w-content px-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p data-reveal className="text-sm font-semibold uppercase tracking-wider text-mint-300">
              Graphic Design & Branding
            </p>
            <h2 data-reveal className="section-heading mt-3 text-3xl text-ink-50 sm:text-4xl lg:text-5xl">
              Selected creative work
            </h2>
          </div>
          <p data-reveal className="max-w-sm text-sm leading-relaxed text-ink-400">
            Branding, logo design, print, and advertising graphics. View full
            projects on my Behance portfolio.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {creativeWorks.map((work) => (
            <a
              key={work.title}
              data-reveal
              href={work.behanceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="card group block overflow-hidden hover:border-teal-400 hover:shadow-lg hover:shadow-teal-500/5"
            >
              <div data-reveal-image className="relative aspect-[4/3] overflow-hidden bg-cream-300">
                {work.images.length > 0 ? (
                  <div className="flex h-full">
                    {work.images.map((image, index) => (
                      <img
                        key={image}
                        src={image}
                        alt={`${work.title} preview ${index + 1}`}
                        className="h-full min-w-0 flex-1 object-contain transition-transform duration-700 ease-out group-hover:scale-[1.025]"
                        loading="lazy"
                      />
                    ))}
                  </div>
                ) : (
                  <div className="flex h-full items-center justify-center p-6 text-center">
                    <p className="max-w-xs text-sm font-medium text-ink-400">
                      {work.imageHint ?? 'Artwork image coming soon.'}
                    </p>
                  </div>
                )}

                {/* Category badge */}
                <div className="absolute left-4 top-4">
                  <span className="rounded-full bg-cream-50/85 px-3 py-1 text-xs font-medium text-ink-50 backdrop-blur-sm">
                    {work.category}
                  </span>
                </div>

                {/* Hover overlay */}
                <div className="absolute inset-0 flex items-end bg-gradient-to-t from-cream-50/80 to-transparent p-5 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <div className="flex items-center gap-2 text-amber-400">
                    <ExternalLink className="h-4 w-4" />
                    <span className="text-sm font-medium">View on Behance</span>
                  </div>
                </div>
              </div>

              {/* Caption */}
              <div className="p-5">
                <h3 className="font-display text-base font-semibold text-ink-50">
                  {work.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-400">
                  {work.description}
                </p>
              </div>
            </a>
          ))}
        </div>

        <div className="mt-10 flex items-center justify-center">
          <a
            href="https://www.behance.net/aynuaynu1"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border border-cream-400 px-6 py-3 text-sm font-semibold text-ink-100 transition-all hover:border-mint-300 hover:text-mint-300 focus-ring"
          >
            <ExternalLink className="h-4 w-4" />
            View full Behance portfolio
          </a>
        </div>
      </div>
    </section>
  );
}

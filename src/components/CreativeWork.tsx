import { ExternalLink } from 'lucide-react';
import { creativeWorks } from '@/data/portfolio';

export function CreativeWork() {
  return (
    <section id="creative" className="bg-cream-100 py-20 lg:py-28">
      <div className="mx-auto max-w-content px-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-mint-300">
              Graphic Design & Branding
            </p>
            <h2 className="section-heading mt-3 text-3xl text-ink-50 sm:text-4xl lg:text-5xl">
              Selected creative work
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-ink-400">
            Branding, logo design, print, and advertising graphics. View full
            projects on my Behance portfolio.
          </p>
        </div>

        {/* Gallery grid with varied sizes */}
        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {creativeWorks.map((work, index) => {
            // Vary the aspect ratios for visual interest
            const isLarge = index === 0 || index === 3;
            const isTall = index === 1 || index === 4;

            return (
              <a
                key={work.title}
                href={work.behanceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`card group block overflow-hidden hover:border-teal-400 hover:shadow-lg hover:shadow-teal-500/5 ${
                  isLarge ? 'sm:col-span-2' : ''
                }`}
              >
                {/* Image placeholder */}
                <div
                  className={`relative overflow-hidden bg-gradient-to-br from-cream-300 to-cream-400 ${
                    isLarge
                      ? 'aspect-[16/9]'
                      : isTall
                        ? 'aspect-[4/5]'
                        : 'aspect-square'
                  }`}
                >
                  <div className="flex h-full flex-col items-center justify-center gap-3 p-6 text-center">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-cream-100 shadow-sm">
                      <span className="font-display text-xl font-bold text-mint-300">
                        AE
                      </span>
                    </div>
                    <p className="max-w-xs text-sm font-medium text-ink-400">
                      {work.imageHint}
                    </p>
                    <span className="rounded-full bg-teal-500/10 px-3 py-1 text-xs font-medium text-amber-400">
                      Image needed — see notes below
                    </span>
                  </div>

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
            );
          })}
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

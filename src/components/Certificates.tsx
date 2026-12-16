import { useRef } from 'react';
import { Award, ExternalLink } from 'lucide-react';
import { certificates } from '@/data/portfolio';
import { useSectionMotion } from '@/hooks/useSectionMotion';

export function Certificates() {
  const sectionRef = useRef<HTMLElement | null>(null);
  useSectionMotion(sectionRef);

  return (
    <section ref={sectionRef} id="certificates" className="bg-cream-100 py-20 lg:py-28">
      <div className="mx-auto max-w-content px-6">
        <div className="mb-12">
          <p data-reveal className="text-sm font-semibold uppercase tracking-wider text-amber-400">
            Recognition
          </p>
          <h2 data-reveal className="section-heading mt-3 text-3xl text-ink-50 sm:text-4xl lg:text-5xl">
            Achievements & certificates
          </h2>
        </div>

        {certificates.length > 0 ? (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {certificates.map((certificate) => {
              const card = (
                <article data-reveal className="card h-full overflow-hidden">
                  {certificate.image ? (
                    <img
                      src={certificate.image}
                      alt={`${certificate.title} certificate`}
                      data-reveal-image
                      className="aspect-[4/3] w-full object-cover"
                      loading="lazy"
                    />
                  ) : (
                    <div className="flex aspect-[4/3] items-center justify-center bg-cream-300 text-amber-400">
                      <Award className="h-12 w-12" />
                    </div>
                  )}
                  <div className="p-5">
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="font-display text-xl font-semibold text-ink-50">
                        {certificate.title}
                      </h3>
                      {certificate.credentialUrl && (
                        <ExternalLink
                          className="mt-1 h-4 w-4 shrink-0 text-amber-400"
                          aria-hidden="true"
                        />
                      )}
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-ink-300">
                      {certificate.description}
                    </p>
                    {certificate.issuer && (
                      <p className="mt-2 text-xs uppercase tracking-wider text-amber-400">
                        {certificate.issuer}
                      </p>
                    )}
                    {certificate.date && (
                      <p className="mt-1 text-xs uppercase tracking-wider text-amber-400">
                        {certificate.date}
                      </p>
                    )}
                  </div>
                </article>
              );

              return certificate.credentialUrl ? (
                <a
                  key={certificate.title}
                  href={certificate.credentialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block rounded-md focus-ring"
                  aria-label={`View ${certificate.title} credential`}
                >
                  {card}
                </a>
              ) : (
                <div key={certificate.title}>{card}</div>
              );
            })}
          </div>
        ) : (
          <div className="card flex flex-col items-center px-6 py-12 text-center">
            <Award className="h-10 w-10 text-amber-400" aria-hidden="true" />
            <p className="mt-4 font-display text-2xl font-semibold text-ink-50">
              Certificates coming soon
            </p>
            <p className="mt-2 max-w-md text-sm leading-relaxed text-ink-400">
              Courses, certifications, and professional achievements will appear here.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}

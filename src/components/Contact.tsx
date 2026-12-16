import { useRef } from 'react';
import { Mail, Phone, Github, ExternalLink, MapPin } from 'lucide-react';
import { useSectionMotion } from '@/hooks/useSectionMotion';
import { publicImage } from '@/utils/publicImage';

export function Contact() {
  const sectionRef = useRef<HTMLElement | null>(null);
  useSectionMotion(sectionRef);

  return (
    <section ref={sectionRef} id="contact" className="bg-cream-100 py-20 lg:py-28">
      <div className="mx-auto max-w-content px-6">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <div data-reveal className="mb-6 flex items-center gap-4">
              <img
                src={publicImage('/images/portfolio/profile/photo_2026-04-25_17-06-19.webp')}
                alt="Aynalem Eshetu"
                className="h-16 w-16 rounded-full border-2 border-amber-400 bg-black object-cover object-[center_25%]"
                loading="lazy"
                decoding="async"
              />
              <p className="text-sm font-medium text-ink-300">Let’s connect</p>
            </div>
            <p data-reveal className="text-sm font-semibold uppercase tracking-wider text-amber-400">
              Contact
            </p>
            <h2 data-reveal className="section-heading mt-3 text-3xl text-ink-50 sm:text-4xl lg:text-5xl">
              Let's build something
              <br />
              together.
            </h2>
            <p data-reveal className="mt-6 max-w-md text-base leading-relaxed text-ink-300">
              Whether you need a web application, a brand identity, or both — I'm
              open to internships, freelance projects, and collaborations.
              Reach out through any of the channels below.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                data-reveal
                href="mailto:aynuaynu65@gmail.com"
                className="inline-flex items-center gap-2 rounded-xl bg-teal-500 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-teal-400 focus-ring"
              >
                <Mail className="h-4 w-4" />
                Send an email
              </a>
              <a
                data-reveal
                href="tel:+251973880895"
                className="inline-flex items-center gap-2 rounded-xl border border-cream-400 px-6 py-3 text-sm font-semibold text-ink-100 transition-colors hover:border-amber-400 hover:text-amber-400 focus-ring"
              >
                <Phone className="h-4 w-4" />
                Call me
              </a>
            </div>
          </div>

          <div className="space-y-3">
            {[
              {
                icon: Mail,
                label: 'Email',
                value: 'aynuaynu65@gmail.com',
                href: 'mailto:aynuaynu65@gmail.com',
              },
              {
                icon: Phone,
                label: 'Phone',
                value: '+251 9 73 88 08 95',
                href: 'tel:+251973880895',
              },
              {
                icon: Github,
                label: 'GitHub',
                value: 'github.com/aynu-coder',
                href: 'https://github.com/aynu-coder',
                external: true,
              },
              {
                icon: ExternalLink,
                label: 'Behance',
                value: 'behance.net/aynuaynu1',
                href: 'https://www.behance.net/aynuaynu1',
                external: true,
              },
              {
                icon: ExternalLink,
                label: 'X',
                value: 'x.com/AynuAynu272466',
                href: 'https://x.com/AynuAynu272466',
                external: true,
              },
              {
                icon: MapPin,
                label: 'Location',
                value: 'Bahir Dar, Ethiopia',
                href: null,
              },
            ].map((item) => (
              <a
                key={item.label}
                data-reveal
                href={item.href ?? '#'}
                target={item.external ? '_blank' : undefined}
                rel={item.external ? 'noopener noreferrer' : undefined}
                className={`group flex items-center gap-4 rounded-xl border border-cream-300 bg-cream-200 p-5 transition-all ${
                  item.href
                    ? 'hover:border-teal-500 hover:bg-cream-300'
                    : 'cursor-default'
                } focus-ring`}
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-teal-500/15 text-amber-400">
                  <item.icon className="h-4.5 w-4.5" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-medium uppercase tracking-wider text-ink-400">
                    {item.label}
                  </p>
                  <p className="truncate text-sm font-medium text-ink-100">
                    {item.value}
                  </p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

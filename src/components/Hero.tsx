import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ArrowDown, Sparkles } from 'lucide-react';
import { publicImage } from '@/utils/publicImage';

export function Hero() {
  const heroRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;

    const media = gsap.matchMedia(hero);
    const ctx = gsap.context(() => {
      media.add('(prefers-reduced-motion: no-preference)', () => {
        const select = gsap.utils.selector(hero);
        const gradients = select('[data-hero-gradient]');

        gsap
          .timeline({ defaults: { ease: 'power3.out' } })
          .from(select('[data-hero-badge]'), {
            autoAlpha: 0,
            y: 18,
            duration: 1.1,
          })
          .from(
            select('[data-hero-heading]'),
            { autoAlpha: 0, y: 36, duration: 1.5 },
            '-=0.42',
          )
          .from(
            select('[data-hero-intro]'),
            { autoAlpha: 0, y: 18, duration: 1.2 },
            '-=0.35',
          )
          .from(
            select('[data-hero-cta]'),
            { autoAlpha: 0, y: 14, duration: 0.9, stagger: 0.22 },
            '-=0.2',
          )
          .from(
            select('[data-hero-stat]'),
            { autoAlpha: 0, y: 16, duration: 0.9, stagger: 0.22 },
            '-=0.15',
          )
          .from(
            select('[data-hero-profile-image]'),
            { autoAlpha: 0, scale: 0.88, duration: 1.8, ease: 'power2.out' },
            0.25,
          );

        gsap.to(select('[data-hero-profile-image]'), {
          scale: 1.025,
          duration: 14,
          delay: 2.2,
          ease: 'sine.inOut',
          repeat: -1,
          yoyo: true,
        });

        if (gradients[0]) {
          gsap.to(gradients[0], {
            x: 18,
            y: -20,
            scale: 1.04,
            duration: 16,
            ease: 'sine.inOut',
            repeat: -1,
            yoyo: true,
          });
        }
        if (gradients[1]) {
          gsap.to(gradients[1], {
            x: -16,
            y: 18,
            scale: 1.035,
            duration: 19,
            ease: 'sine.inOut',
            repeat: -1,
            yoyo: true,
          });
        }
      });
    }, hero);

    return () => {
      media.revert();
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={heroRef}
      id="top"
      className="relative overflow-hidden bg-cream-50 pt-32 pb-20 lg:pt-40 lg:pb-28"
    >
      <div data-hero-gradient className="absolute right-0 top-0 -z-10 h-[500px] w-[500px] rounded-full bg-teal-500/15 blur-3xl" />
      <div data-hero-gradient className="absolute -left-20 bottom-0 -z-10 h-[400px] w-[400px] rounded-full bg-amber-400/10 blur-3xl" />

      <div className="relative mx-auto grid max-w-content gap-12 px-6 md:grid-cols-[minmax(0,1fr)_auto] md:items-center">
        <div>
        <div data-hero-badge className="flex flex-wrap items-center gap-3">
          <span className="text-xs font-semibold uppercase tracking-[0.24em] text-ink-300">
            Hello, I'm Aynalem
          </span>
          <span className="tag bg-teal-500/10 text-amber-400 border border-teal-500/30">
            <Sparkles className="h-3 w-3" />
            Available for opportunities
          </span>
        </div>

        <h1 data-hero-heading className="section-heading mt-6 max-w-4xl text-4xl text-ink-50 max-md:max-w-[calc(100%_-_130px)] sm:text-5xl lg:text-6xl xl:text-7xl">
          Software engineer
          <br />
          <span className="text-teal-400">designing</span> and{' '}
          <span className="text-amber-400">creating</span>
          <br />
          across disciplines.
        </h1>

        <p data-hero-intro className="mt-6 max-w-xl text-lg leading-relaxed text-ink-300">
          I'm Aynalem Eshetu — a final-year Software Engineering student at
          Bahir Dar University who builds web applications and designs visual
          identities. I work at the intersection of code and craft.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-4">
          <a
            data-hero-cta
            href="#work"
            className="group inline-flex items-center gap-2 rounded-xl bg-teal-500 px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-teal-400 focus-ring"
          >
            View my work
            <ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
          </a>
          <a
            data-hero-cta
            href="#creative"
            className="inline-flex items-center gap-2 rounded-xl border border-cream-400 px-6 py-3 text-sm font-semibold text-ink-100 transition-all hover:border-amber-400 hover:text-amber-400 focus-ring"
          >
            Creative portfolio
          </a>
        </div>

        <div className="mt-16 grid grid-cols-2 gap-6 sm:grid-cols-4">
          {[
            { label: 'Years coding', value: '4+' },
            { label: 'GitHub projects', value: '12+' },
            { label: 'Disciplines', value: '2' },
            { label: 'Currently', value: 'Student' },
          ].map((stat) => (
            <div data-hero-stat key={stat.label} className="border-l-2 border-cream-400 pl-4">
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

        <div className="relative mx-auto w-fit max-md:absolute max-md:right-6 max-md:top-16 max-md:z-10 max-md:scale-[0.38] max-md:origin-top-right">
          <div className="absolute -inset-3 rounded-full border-2 border-amber-400/70 shadow-[0_0_48px_rgba(230,184,63,0.22)]" />
          <div className="relative h-64 w-64 overflow-hidden rounded-full border-[6px] border-amber-400 bg-black shadow-[0_16px_60px_rgba(0,0,0,0.65)] sm:h-80 sm:w-80">
            <div className="flex h-full items-center justify-center bg-black font-display text-6xl text-amber-400">
              AE
            </div>
            <img
              data-hero-profile-image
              src={publicImage('/images/portfolio/profile/photo_2026-04-25_17-06-19.webp')}
              alt="Portrait of Aynalem Eshetu"
              className="absolute inset-0 z-10 h-full w-full object-cover object-[center_25%]"
              onError={(event) => {
                event.currentTarget.style.display = 'none';
              }}
              draggable={false}
            />
          </div>
          <p className="mt-5 text-center text-xs font-semibold uppercase tracking-[0.28em] text-amber-400">
            Aynalem Eshetu
          </p>
        </div>
      </div>
    </section>
  );
}

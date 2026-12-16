import { useRef } from 'react';
import { GraduationCap, Code2, Palette } from 'lucide-react';
import { useSectionMotion } from '@/hooks/useSectionMotion';
import { publicImage } from '@/utils/publicImage';

export function About() {
  const sectionRef = useRef<HTMLElement | null>(null);
  useSectionMotion(sectionRef);

  return (
    <section ref={sectionRef} id="about" className="bg-cream-100 py-20 lg:py-28">
      <div className="mx-auto max-w-content px-6">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <div className="mb-8 flex items-center gap-5">
              <div data-reveal-image className="relative h-28 w-28 shrink-0 rounded-full border-4 border-amber-400 bg-black p-1 shadow-[0_0_30px_rgba(242,174,36,0.2)] sm:h-36 sm:w-36">
                <img
                  src={publicImage('/images/portfolio/profile/photo_2026-04-25_17-06-19.webp')}
                  alt="Aynalem Eshetu"
                  className="h-full w-full rounded-full object-cover object-[center_25%]"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div>
                <p data-reveal className="text-sm font-semibold uppercase tracking-wider text-amber-400">
                  About me
                </p>
                <h2 data-reveal className="section-heading mt-3 text-3xl text-ink-50 sm:text-4xl lg:text-5xl">
                  Two disciplines,
                  <br />
                  one craftsperson.
                </h2>
              </div>
            </div>
            <div className="mt-6 space-y-4 text-base leading-relaxed text-ink-300">
              <p data-reveal>
                I'm Aynalem Eshetu, a final-year Software Engineering student at
                Bahir Dar University in Ethiopia. My technical work spans
                full-stack web development, from PHP and MySQL backends to React
                frontends, along with projects in Java, C, and Python.
              </p>
              <p data-reveal>
                Beyond code, I work in graphic design and branding — creating
                logos, brand identities, book covers, business cards, and
                advertising graphics. I also have experience in video editing.
                This dual skillset lets me approach problems from both a
                technical and visual perspective.
              </p>
              <p data-reveal>
                I'm currently seeking opportunities where I can apply both my
                engineering and design skills to build products that are not
                only functional but also thoughtfully crafted.
              </p>
            </div>
          </div>

          <div className="space-y-4">
            {[
              {
                icon: GraduationCap,
                title: 'Software Engineering Student',
                detail:
                  'Final year at Bahir Dar University — studying algorithms, databases, OOP, web development, and software design.',
              },
              {
                icon: Code2,
                title: 'Full-Stack Developer',
                detail:
                  'Built projects in PHP, React, Node.js, Java, and Python — from travel planners to e-commerce sites and AI chatbots.',
              },
              {
                icon: Palette,
                title: 'Graphic Designer',
                detail:
                  'Branding, logo design, print design, and advertising graphics. Proficient in Adobe Photoshop and Illustrator.',
              },
            ].map((item) => (
              <div
                key={item.title}
                data-reveal
                className="card group p-6 hover:border-teal-400 hover:shadow-lg hover:shadow-teal-500/5"
              >
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-teal-500/15 text-amber-400 transition-colors group-hover:bg-teal-500/25">
                    <item.icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-display text-base font-semibold text-ink-50">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-ink-400">
                      {item.detail}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

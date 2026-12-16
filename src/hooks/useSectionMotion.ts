import { useEffect, type RefObject } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function useSectionMotion<T extends HTMLElement>(sectionRef: RefObject<T | null>) {
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const media = gsap.matchMedia(section);
    const ctx = gsap.context(() => {
      media.add('(prefers-reduced-motion: no-preference)', () => {
        const reveals = gsap.utils.toArray<HTMLElement>('[data-reveal]', section);
        const images = gsap.utils.toArray<HTMLElement>('[data-reveal-image]', section);

        if (reveals.length) {
          gsap.from(reveals, {
            autoAlpha: 0,
            y: 28,
            duration: 1.05,
            stagger: 0.12,
            ease: 'power3.out',
            scrollTrigger: { trigger: section, start: 'top 78%', once: true },
          });
        }

        if (images.length) {
          gsap.from(images, {
            autoAlpha: 0,
            clipPath: 'inset(0 0 18% 0)',
            scale: 1.035,
            duration: 1.25,
            stagger: 0.16,
            ease: 'power2.out',
            scrollTrigger: { trigger: section, start: 'top 78%', once: true },
          });
        }
      });
    }, section);

    return () => {
      media.revert();
      ctx.revert();
    };
  }, [sectionRef]);
}

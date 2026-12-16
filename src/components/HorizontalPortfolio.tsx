import { useEffect, useId, useRef, useState } from 'react';
import { gsap } from 'gsap';
import {
  ArrowDownRight,
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  Github,
  Mail,
  MapPin,
  Pause,
  Phone,
  Play,
} from 'lucide-react';
import { creativeWorks, projects, skills, certificates } from '@/data/portfolio';
import { publicImage } from '@/utils/publicImage';

const portrait = publicImage('/images/portfolio/profile/photo_2026-04-25_17-06-19.webp');
const pageLabels = ['Hello', 'About', 'Skills', 'Projects', 'Graphics', 'Achievement', 'Contact'];

const allPortfolioImages = Array.from(
  new Set([
    portrait,
    ...projects.flatMap((item) => item.images),
    ...creativeWorks.flatMap((item) => item.images),
    ...certificates.flatMap((item) => (item.image ? [item.image] : [])),
  ]),
);

const skillGroups: { label: string; values: string[] }[] = [
  { label: 'Languages', values: skills.languages },
  { label: 'Frontend', values: skills.frontend },
  { label: 'Backend & Data', values: skills.backend },
  { label: 'Tools & Workflow', values: skills.tools },
  { label: 'Design', values: skills.design },
];

function Portrait({ className = '' }: { className?: string }) {
  const orbGradientId = useId();
  return (
    <div className={`relative aspect-square rounded-full border-[5px] border-amber-400 bg-black p-1 shadow-[0_0_42px_rgba(242,174,36,0.2)] ${className}`}>
      <img
        src={portrait}
        alt="Aynalem Eshetu"
        className="relative z-10 h-full w-full rounded-full object-cover object-[center_25%]"
        loading="eager"
        decoding="sync"
      />
      <svg
        viewBox="-26 -26 252 252"
        aria-hidden="true"
        className="pointer-events-none absolute -inset-5 z-20 h-[calc(100%+2.5rem)] w-[calc(100%+2.5rem)] overflow-visible"
      >
        <defs>
          <radialGradient id={orbGradientId} cx="35%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#FFE699" />
            <stop offset="55%" stopColor="#F2AE24" />
            <stop offset="100%" stopColor="#B77907" />
          </radialGradient>
        </defs>
        <circle
          cx="100"
          cy="100"
          r="116"
          fill="none"
          stroke="#F2AE24"
          strokeOpacity="0.68"
          strokeWidth="1.5"
        />
        <g data-orbit-ring>
          <circle cx="100" cy="-16" r="6.5" fill={`url(#${orbGradientId})`} />
          <circle cx="216" cy="100" r="5" fill={`url(#${orbGradientId})`} />
          <circle cx="100" cy="216" r="6.5" fill={`url(#${orbGradientId})`} />
          <circle cx="-16" cy="100" r="5" fill={`url(#${orbGradientId})`} />
        </g>
      </svg>
    </div>
  );
}

const networkNodes: [number, number, number][] = [
  [38, 42, 4.5],
  [82, 28, 10],
  [136, 36, 4],
  [184, 52, 13],
  [234, 34, 3.5],
  [54, 96, 12],
  [104, 88, 7.5],
  [154, 106, 9],
  [208, 102, 7],
  [250, 86, 4],
  [44, 152, 5.5],
  [92, 142, 7],
  [144, 158, 10.5],
  [192, 154, 8],
  [236, 148, 4],
  [88, 198, 11.5],
  [156, 212, 9.5],
  [206, 198, 4.5],
  [124, 232, 3.5],
];

const networkEdges: [number, number][] = [
  [0, 1], [1, 2], [1, 5], [1, 6], [2, 3], [3, 4], [3, 6], [3, 7], [3, 8],
  [4, 9], [5, 6], [5, 10], [5, 11], [6, 7], [6, 11], [6, 12], [7, 8], [7, 12],
  [7, 13], [8, 9], [8, 13], [8, 14], [10, 11], [10, 15], [11, 12], [11, 15],
  [12, 13], [12, 15], [12, 16], [13, 14], [13, 16], [13, 17], [14, 17], [15, 16],
  [15, 18], [16, 18], [16, 17],
];

function SlideFrame({
  id,
  page,
  children,
  tone = 'bg-cream-50',
  showNetwork = false,
}: {
  id: string;
  page: number;
  children: React.ReactNode;
  tone?: string;
  showNetwork?: boolean;
}) {
  const nodeGradId = useId();
  return (
    <section
      id={id}
      data-slide={page}
      aria-label={`${pageLabels[page]} page`}
      className={`relative h-full w-screen flex-none overflow-hidden ${tone}`}
    >
      {/* First corner circle */}
      <div className="pointer-events-none absolute -right-28 -top-36 h-96 w-96 rounded-full border border-amber-400/20" />

      {/* Network constellation graphic (shown only on 2 pages) */}
      {showNetwork && (
        <svg
          data-bg-shape="0"
          viewBox="0 0 280 250"
          aria-hidden="true"
          className="pointer-events-none absolute left-2 top-14 h-56 w-64 sm:left-8 sm:top-16 sm:h-80 sm:w-96"
        >
          <defs>
            <radialGradient id={nodeGradId} cx="35%" cy="35%" r="65%">
              <stop offset="0%" stopColor="#FFE699" stopOpacity="0.6" />
              <stop offset="60%" stopColor="#F2AE24" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#875B08" stopOpacity="0.35" />
            </radialGradient>
          </defs>
          {networkEdges.map(([a, b]) => (
            <line
              key={`${a}-${b}`}
              x1={networkNodes[a][0]}
              y1={networkNodes[a][1]}
              x2={networkNodes[b][0]}
              y2={networkNodes[b][1]}
              stroke="#C9B48B"
              strokeOpacity="0.24"
              strokeWidth="1.2"
            />
          ))}
          {networkNodes.map(([cx, cy, r], index) => (
            <circle
              key={index}
              cx={cx}
              cy={cy}
              r={r}
              fill={`url(#${nodeGradId})`}
            />
          ))}
        </svg>
      )}

      {/* Big Shape 2: Offset rotated diamond pair (bottom-right) */}
      <svg
        data-bg-shape="1"
        viewBox="0 0 120 120"
        aria-hidden="true"
        className="pointer-events-none absolute bottom-10 right-4 h-44 w-44 sm:bottom-12 sm:right-12 sm:h-60 sm:w-60"
      >
        <rect
          x="26"
          y="26"
          width="56"
          height="56"
          transform="rotate(45 54 54)"
          fill="#875B08"
          fillOpacity="0.2"
        />
        <rect
          x="35"
          y="26"
          width="56"
          height="56"
          transform="rotate(45 63 54)"
          fill="none"
          stroke="#F2AE24"
          strokeOpacity="0.28"
          strokeWidth="2.4"
        />
      </svg>

      {children}
    </section>
  );
}

export function HorizontalPortfolio() {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const touchStart = useRef<number | null>(null);
  const prefersReducedMotion = useRef(
    window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );
  const [activePage, setActivePage] = useState(0);
  const [isPlaying, setIsPlaying] = useState(!prefersReducedMotion.current);
  const [projectIndex, setProjectIndex] = useState(0);
  const [projectImageIndex, setProjectImageIndex] = useState(0);
  const [creativeIndex, setCreativeIndex] = useState(0);
  const [creativeImageIndex, setCreativeImageIndex] = useState(0);

  useEffect(() => {
    const preloaded = allPortfolioImages.map((src) => {
      const img = new Image();
      img.decoding = 'async';
      img.src = src;
      img.decode?.().catch(() => {});
      return img;
    });
    return () => {
      preloaded.length = 0;
    };
  }, []);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || prefersReducedMotion.current) return;

    const ctx = gsap.context(() => {
      const orbitRings = gsap.utils.toArray<SVGGElement>('[data-orbit-ring]', root);
      orbitRings.forEach((ring) => {
        gsap.to(ring, {
          rotation: 360,
          svgOrigin: '100 100',
          duration: 14,
          ease: 'none',
          repeat: -1,
        });
      });

      const bgShapes = gsap.utils.toArray<HTMLElement>('[data-bg-shape]', root);
      bgShapes.forEach((shape, index) => {
        const isFirst = index % 2 === 0;
        gsap.to(shape, {
          x: isFirst ? 18 : -20,
          y: isFirst ? -16 : 16,
          rotation: isFirst ? -6 : 8,
          duration: isFirst ? 3.4 : 4.0,
          ease: 'sine.inOut',
          repeat: -1,
          yoyo: true,
        });
      });
    }, root);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const root = rootRef.current;
    const track = trackRef.current;
    if (!root || !track) return;

    const duration = prefersReducedMotion.current ? 0 : 0.36;
    const pageTween = gsap.to(track, {
      x: -window.innerWidth * activePage,
      duration,
      ease: 'power3.out',
      overwrite: true,
    });
    const ctx = gsap.context(() => {
      const activeSlide = track.children[activePage];
      const reveals = activeSlide?.querySelectorAll('[data-slide-reveal]');
      if (reveals?.length && !prefersReducedMotion.current) {
        gsap.fromTo(
          reveals,
          { autoAlpha: 0, y: 10 },
          { autoAlpha: 1, y: 0, duration: 0.25, stagger: 0.025, ease: 'power2.out', delay: 0 },
        );
      }
    }, root);

    return () => {
      pageTween.kill();
      ctx.revert();
    };
  }, [activePage]);

  useEffect(() => {
    if (activePage !== 3 || prefersReducedMotion.current) return;
    const root = rootRef.current;
    const stage = root?.querySelector<HTMLElement>('[data-project-stage]');
    if (!root || !stage) return;

    const motionKind = (projectIndex + projectImageIndex) % 3;
    const ctx = gsap.context(() => {
      gsap.set(stage, { x: 0, y: 0, rotation: 0, rotationX: 0, rotationY: 0, scale: 1 });

      if (motionKind === 0) {
        // Up and down floating showcase movement
        gsap.timeline()
          .fromTo(stage, { y: 18 }, { y: -8, duration: 0.45, ease: 'power2.out' })
          .to(stage, {
            y: 8,
            duration: 1.5,
            ease: 'sine.inOut',
            repeat: -1,
            yoyo: true,
          });
      } else if (motionKind === 1) {
        // Tactile shake then gentle float
        gsap.timeline()
          .to(stage, { x: -9, rotation: -1.4, duration: 0.08, ease: 'power1.inOut' })
          .to(stage, { x: 9, rotation: 1.4, duration: 0.08, ease: 'power1.inOut' })
          .to(stage, { x: -6, rotation: -0.9, duration: 0.08, ease: 'power1.inOut' })
          .to(stage, { x: 5, rotation: 0.7, duration: 0.08, ease: 'power1.inOut' })
          .to(stage, { x: 0, rotation: 0, duration: 0.12, ease: 'power2.out' })
          .to(stage, {
            y: -6,
            duration: 1.4,
            ease: 'sine.inOut',
            repeat: -1,
            yoyo: true,
          });
      } else {
        // 3D perspective tilt & zoom sway
        gsap.fromTo(
          stage,
          { scale: 0.97, rotateY: -4, rotateX: 2 },
          {
            scale: 1.025,
            rotateY: 4,
            rotateX: -2,
            duration: 2.1,
            ease: 'sine.inOut',
            repeat: -1,
            yoyo: true,
          },
        );
      }
    }, root);

    return () => ctx.revert();
  }, [activePage, projectIndex, projectImageIndex]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'ArrowRight') {
        setIsPlaying(false);
        setActivePage((page) => Math.min(page + 1, pageLabels.length - 1));
      }
      if (event.key === 'ArrowLeft') {
        setIsPlaying(false);
        setActivePage((page) => Math.max(0, page - 1));
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    const onResize = () => {
      if (trackRef.current) {
        gsap.set(trackRef.current, { x: -window.innerWidth * activePage });
      }
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [activePage]);

  useEffect(() => {
    if (!isPlaying) return;
    if (activePage === 3) {
      const timer = window.setInterval(() => {
        setProjectIndex((index) => (index + 1) % projects.length);
        setProjectImageIndex(0);
      }, 3200);
      return () => window.clearInterval(timer);
    }
    if (activePage === 4) {
      const timer = window.setInterval(() => {
        setCreativeIndex((index) => (index + 1) % creativeWorks.length);
        setCreativeImageIndex(0);
      }, 3200);
      return () => window.clearInterval(timer);
    }
  }, [activePage, isPlaying]);

  useEffect(() => {
    if (!isPlaying || (activePage !== 3 && activePage !== 4)) return;
    const item = activePage === 3 ? projects[projectIndex] : creativeWorks[creativeIndex];
    if (item.images.length < 2) return;
    const timer = window.setInterval(() => {
      if (activePage === 3) {
        setProjectImageIndex((index) => (index + 1) % item.images.length);
      } else {
        setCreativeImageIndex((index) => (index + 1) % item.images.length);
      }
    }, 1600);
    return () => window.clearInterval(timer);
  }, [activePage, creativeIndex, isPlaying, projectIndex]);

  useEffect(() => {
    if (!isPlaying) return;
    if (activePage >= pageLabels.length - 1) {
      setIsPlaying(false);
      return;
    }
    const delays = [4000, 5000, 5500, projects.length * 3200, creativeWorks.length * 3200, 5500];
    const timer = window.setTimeout(() => setActivePage((page) => page + 1), delays[activePage]);
    return () => window.clearTimeout(timer);
  }, [activePage, isPlaying]);

  const goTo = (page: number) => {
    setActivePage(Math.max(0, Math.min(page, pageLabels.length - 1)));
  };

  const pauseForTouchSwipe = (endX: number) => {
    if (touchStart.current === null) return;
    const delta = endX - touchStart.current;
    if (Math.abs(delta) > 48) {
      setIsPlaying(false);
      goTo(activePage + (delta < 0 ? 1 : -1));
    }
    touchStart.current = null;
  };

  const project = projects[projectIndex];
  const creative = creativeWorks[creativeIndex];
  const softenLogoMatte = ['BRAVO Logo', 'Bridgeport Consulting Logo', 'LELACON Logo'].includes(creative.title);
  const certificate = certificates[0];

  return (
    <div
      ref={rootRef}
      className="fixed inset-0 z-0 h-[100svh] w-screen overflow-hidden bg-cream-50 text-ink-50"
      onTouchStart={(event) => { touchStart.current = event.touches[0]?.clientX ?? null; }}
      onTouchEnd={(event) => pauseForTouchSwipe(event.changedTouches[0]?.clientX ?? 0)}
    >
      <header className="absolute inset-x-0 top-0 z-30 flex items-center justify-between px-5 py-4 sm:px-8 lg:px-12">
        <button onClick={() => { setIsPlaying(false); goTo(0); }} className="font-display text-lg font-bold tracking-tight text-ink-50 focus-ring rounded">
          Aynalem<span className="text-amber-400">.</span>
        </button>
        <nav aria-label="Portfolio pages" className="hidden items-center gap-5 md:flex">
          {pageLabels.map((label, index) => (
            <button
              key={label}
              onClick={() => { setIsPlaying(false); goTo(index); }}
              className={`text-xs font-semibold transition-colors focus-ring rounded ${activePage === index ? 'text-amber-400' : 'text-ink-300 hover:text-ink-50'}`}
              aria-current={activePage === index ? 'page' : undefined}
            >
              {label}
            </button>
          ))}
        </nav>
        <span className="font-mono text-xs text-ink-300">{String(activePage + 1).padStart(2, '0')} / 07</span>
      </header>

      <div
        ref={trackRef}
        className="flex h-full w-max will-change-transform"
        aria-label="Horizontal portfolio presentation. Use left and right arrow keys to change pages."
      >
        <SlideFrame id="top" page={0} showNetwork>
          <div className="mx-auto grid h-full max-w-content grid-cols-[minmax(0,1fr)_minmax(112px,36vw)] items-center gap-3 px-4 pb-20 pt-24 sm:gap-8 sm:px-6 md:grid-cols-[1.08fr_0.92fr] lg:px-12">
            <div className="relative z-10">
              <p data-slide-reveal className="text-sm font-semibold uppercase tracking-[0.24em] text-amber-400">Welcome to my portfolio</p>
              <h1 data-slide-reveal className="section-heading mt-5 text-3xl font-bold text-ink-50 sm:text-6xl lg:text-7xl">
                Hello, I’m<br /><span className="text-teal-400">Aynalem.</span>
              </h1>
              <p data-slide-reveal className="mt-5 max-w-xl text-lg leading-relaxed text-ink-300">
                Software Engineering student and web developer creating practical, thoughtful digital experiences.
              </p>
              <button data-slide-reveal onClick={() => { setIsPlaying(false); goTo(1); }} className="mt-8 inline-flex items-center gap-3 rounded-full bg-amber-400 px-6 py-3 text-sm font-bold text-cream-50 transition hover:bg-amber-300 focus-ring">
                Meet me <ArrowDownRight className="h-4 w-4" />
              </button>
            </div>
            <div className="relative mx-auto w-full max-w-[13.5rem] md:w-[min(37vw,29rem)] md:max-w-none">
              <Portrait className="relative z-10 w-full" />
            </div>
          </div>
        </SlideFrame>

        <SlideFrame id="about" page={1} tone="bg-cream-100">
          <div className="mx-auto grid h-full max-w-content items-center gap-8 px-6 pb-20 pt-24 md:grid-cols-[0.75fr_1.25fr] lg:gap-14 lg:px-12">
            <div className="mx-auto w-[min(32vw,10rem)] md:w-full md:max-w-[21rem]">
              <Portrait className="w-full" />
            </div>
            <div>
              <p data-slide-reveal className="text-xs font-semibold uppercase tracking-[0.24em] text-amber-400">About me</p>
              <h2 data-slide-reveal className="section-heading mt-3 text-4xl font-bold text-ink-50 sm:text-5xl lg:text-6xl">Aynalem Eshetu</h2>
              <p data-slide-reveal className="mt-3 text-lg font-medium text-teal-300">Software Engineering Student & Web Developer</p>
              <p data-slide-reveal className="mt-5 max-w-2xl text-sm leading-relaxed text-ink-300 sm:text-base">
                I’m a final-year Software Engineering student at Bahir Dar University in Ethiopia. I build full-stack web applications with tools including React, PHP, and MySQL.
              </p>
              <p data-slide-reveal className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-300 sm:text-base">
                I also work in graphic design, branding, and video editing. Combining engineering and visual design helps me create products that are useful and considered.
              </p>
              <div className="mt-6 grid grid-cols-3 gap-2">
                {['Software Engineering Student', 'Full-Stack Developer', 'Graphic Designer'].map((item) => (
                  <div data-slide-reveal key={item} className="rounded-xl border border-cream-300 bg-cream-200/70 p-2 text-[10px] font-semibold leading-relaxed text-ink-200 sm:p-3 sm:text-sm">{item}</div>
                ))}
              </div>
            </div>
          </div>
        </SlideFrame>

        <SlideFrame id="skills" page={2} showNetwork>
          <div className="mx-auto grid h-full max-w-content items-center gap-7 px-6 pb-20 pt-24 md:grid-cols-[1.05fr_1.15fr] lg:gap-12 lg:px-12">
            <div className="grid grid-cols-2 gap-3">
              <div className="col-span-2 overflow-hidden rounded-2xl border border-cream-300 bg-cream-200 shadow-xl">
                <img src={projects[2].images[0]} alt="AgriFlow Ethiopia dashboard screenshot" className="aspect-[16/9] w-full object-cover object-top" loading="eager" decoding="sync" />
              </div>
              <div className="overflow-hidden rounded-xl border border-cream-300 bg-cream-300 shadow-lg">
                <img src={creativeWorks[1].images[0]} alt="Ethio Green Organic Fertilizer design" className="aspect-[4/3] w-full object-contain" loading="eager" decoding="sync" />
              </div>
              <div className="overflow-hidden rounded-xl border border-cream-300 bg-cream-300 shadow-lg">
                <img src={creativeWorks[0].images[0]} alt="BRAVO logo design" className="aspect-[4/3] w-full object-contain" loading="eager" decoding="sync" />
              </div>
            </div>
            <div>
              <p data-slide-reveal className="text-xs font-semibold uppercase tracking-[0.24em] text-amber-400">Technical skills</p>
              <h2 data-slide-reveal className="section-heading mt-3 text-4xl font-bold text-ink-50 sm:text-5xl">Tools of the trade</h2>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {skillGroups.map((group) => (
                  <div data-slide-reveal key={group.label} className="rounded-xl border border-cream-300 bg-cream-200/70 p-4">
                    <p className="text-xs font-semibold uppercase tracking-wider text-amber-400">{group.label}</p>
                    <p className="mt-2 text-xs leading-relaxed text-ink-200 sm:text-sm">{group.values.join(' · ')}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </SlideFrame>

        <SlideFrame id="work" page={3} tone="bg-cream-100">
          <div className="mx-auto grid h-full max-w-content items-center gap-8 px-6 pb-20 pt-24 md:grid-cols-[1.28fr_0.72fr] lg:gap-12 lg:px-12">
            <div className="relative [perspective:900px]">
              <div
                data-project-stage
                className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl border border-cream-300 bg-cream-200 shadow-2xl will-change-transform md:aspect-[16/10]"
              >
                {projects.map((item, pIdx) =>
                  item.images.map((imgSrc, iIdx) => {
                    const isActive = pIdx === projectIndex && iIdx === projectImageIndex % item.images.length;
                    return (
                      <img
                        key={imgSrc}
                        src={imgSrc}
                        alt={`${item.title} screenshot ${iIdx + 1}`}
                        className={`absolute inset-0 h-full w-full object-cover object-top transition-opacity duration-200 ${isActive ? 'opacity-100' : 'pointer-events-none opacity-0'}`}
                        loading="eager"
                        decoding="sync"
                        aria-hidden={!isActive}
                      />
                    );
                  }),
                )}
              </div>
              <div className="mt-4 flex items-center justify-between">
                <div className="flex gap-2">
                  <button onClick={() => { setProjectImageIndex((index) => (index + project.images.length - 1) % project.images.length); setIsPlaying(false); }} className="rounded-full border border-cream-300 p-2 text-ink-200 transition hover:text-amber-400 focus-ring" aria-label="Previous project image"><ArrowLeft className="h-4 w-4" /></button>
                  <button onClick={() => { setProjectImageIndex((index) => (index + 1) % project.images.length); setIsPlaying(false); }} className="rounded-full border border-cream-300 p-2 text-ink-200 transition hover:text-amber-400 focus-ring" aria-label="Next project image"><ArrowRight className="h-4 w-4" /></button>
                </div>
                <span className="font-mono text-xs text-ink-400">{String(projectIndex + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}</span>
              </div>
            </div>
            <div>
              <p data-slide-reveal className="text-xs font-semibold uppercase tracking-[0.24em] text-amber-400">Selected engineering work</p>
              <h2 data-slide-reveal className="section-heading mt-3 text-4xl font-bold text-ink-50 sm:text-5xl">{project.title}</h2>
              <span data-slide-reveal className="mt-4 inline-flex rounded-full bg-teal-500/15 px-3 py-1 text-xs font-semibold text-amber-400">{project.category}</span>
              <p data-slide-reveal className="mt-4 max-w-xl text-sm leading-relaxed text-ink-300 sm:text-base">{project.description}</p>
              <p data-slide-reveal className="mt-4 text-xs leading-relaxed text-ink-400 sm:text-sm">{project.technologies.join(' · ')}</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a data-slide-reveal href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-lg bg-teal-500 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-teal-400 focus-ring"><Github className="h-4 w-4" /> GitHub</a>
                {project.liveUrl && <a data-slide-reveal href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-lg border border-cream-300 px-4 py-2.5 text-sm font-semibold text-ink-100 transition hover:border-amber-400 hover:text-amber-400 focus-ring">Live site <ExternalLink className="h-4 w-4" /></a>}
              </div>
              <div className="mt-7 flex gap-2" aria-label="Choose project">
                {projects.map((item, index) => <button key={item.title} onClick={() => { setProjectIndex(index); setProjectImageIndex(0); setIsPlaying(false); }} aria-label={`Show ${item.title}`} className={`h-2 rounded-full transition-all ${projectIndex === index ? 'w-8 bg-amber-400' : 'w-2 bg-ink-500'}`} />)}
              </div>
            </div>
          </div>
        </SlideFrame>

        <SlideFrame id="creative" page={4}>
          <div className="mx-auto grid h-full max-w-content items-center gap-8 px-6 pb-20 pt-24 md:grid-cols-[1.28fr_0.72fr] lg:gap-12 lg:px-12">
            <div className={`relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-cream-300 shadow-2xl ${softenLogoMatte ? 'bg-cream-300' : 'bg-cream-200'}`}>
              {creativeWorks.map((item, cIdx) =>
                item.images.map((imgSrc, iIdx) => {
                  const isActive = cIdx === creativeIndex && iIdx === creativeImageIndex % item.images.length;
                  return (
                    <img
                      key={imgSrc}
                      src={imgSrc}
                      alt={`${item.title} artwork ${iIdx + 1}`}
                      className={`absolute inset-0 h-full w-full object-contain transition-opacity duration-200 ${isActive ? 'opacity-100' : 'pointer-events-none opacity-0'}`}
                      loading="eager"
                      decoding="sync"
                      aria-hidden={!isActive}
                    />
                  );
                }),
              )}
              <div className="absolute bottom-3 right-3 z-10 flex gap-2">
                <button onClick={() => { setCreativeImageIndex((index) => (index + creative.images.length - 1) % creative.images.length); setIsPlaying(false); }} className="rounded-full bg-cream-50/90 p-2 text-ink-50 focus-ring" aria-label="Previous artwork image"><ArrowLeft className="h-4 w-4" /></button>
                <button onClick={() => { setCreativeImageIndex((index) => (index + 1) % creative.images.length); setIsPlaying(false); }} className="rounded-full bg-cream-50/90 p-2 text-ink-50 focus-ring" aria-label="Next artwork image"><ArrowRight className="h-4 w-4" /></button>
              </div>
            </div>
            <div>
              <p data-slide-reveal className="text-xs font-semibold uppercase tracking-[0.24em] text-amber-400">Graphic design & branding</p>
              <h2 data-slide-reveal className="section-heading mt-3 text-4xl font-bold text-ink-50 sm:text-5xl">{creative.title}</h2>
              <p data-slide-reveal className="mt-3 text-sm font-semibold text-teal-300">{creative.category}</p>
              <p data-slide-reveal className="mt-5 max-w-xl text-sm leading-relaxed text-ink-300 sm:text-base">{creative.description}</p>
              <a data-slide-reveal href={creative.behanceUrl} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex items-center gap-2 rounded-lg border border-cream-300 px-4 py-2.5 text-sm font-semibold text-ink-100 transition hover:border-amber-400 hover:text-amber-400 focus-ring">View on Behance <ExternalLink className="h-4 w-4" /></a>
              <div className="mt-7 flex flex-wrap gap-2" aria-label="Choose creative project">
                {creativeWorks.map((item, index) => <button key={item.title} onClick={() => { setCreativeIndex(index); setCreativeImageIndex(0); setIsPlaying(false); }} aria-label={`Show ${item.title}`} className={`h-2 rounded-full transition-all ${creativeIndex === index ? 'w-8 bg-amber-400' : 'w-2 bg-ink-500'}`} />)}
              </div>
            </div>
          </div>
        </SlideFrame>

        <SlideFrame id="certificates" page={5} tone="bg-cream-100">
          <div className="mx-auto grid h-full max-w-content items-center gap-8 px-6 pb-20 pt-24 md:grid-cols-[1.15fr_0.85fr] lg:gap-14 lg:px-12">
            <div className="overflow-hidden rounded-2xl border border-cream-300 bg-cream-200 shadow-2xl">
              {certificate?.image && <img src={certificate.image} alt="First place hackathon certificate" className="aspect-[4/3] w-full object-contain" loading="eager" decoding="sync" />}
            </div>
            <div>
              <p data-slide-reveal className="text-xs font-semibold uppercase tracking-[0.24em] text-amber-400">Achievement & certificate</p>
              <h2 data-slide-reveal className="section-heading mt-3 text-4xl font-bold text-ink-50 sm:text-5xl">First place<br />in AI health</h2>
              <p data-slide-reveal className="mt-5 text-lg font-semibold text-teal-300">Venture Meda Health Tech Innovation Hackathon</p>
              <p data-slide-reveal className="mt-4 max-w-xl text-sm leading-relaxed text-ink-300 sm:text-base">Our team built a website to help hospitals coordinate patient transfers.</p>
              <p data-slide-reveal className="mt-5 text-xs uppercase tracking-wider text-ink-400">10 November 2026</p>
            </div>
          </div>
        </SlideFrame>

        <SlideFrame id="contact" page={6}>
          <div className="mx-auto grid h-full max-w-content items-center gap-8 px-6 pb-20 pt-24 md:grid-cols-[0.95fr_1.05fr] lg:gap-14 lg:px-12">
            <div className="overflow-hidden rounded-2xl border border-cream-300 bg-cream-300 shadow-2xl">
              <img src={projects[0].images[0]} alt="Hospitality Management System project" className="aspect-[16/10] w-full object-cover object-top md:aspect-[4/3]" loading="eager" decoding="sync" />
            </div>
            <div>
              <p data-slide-reveal className="text-xs font-semibold uppercase tracking-[0.24em] text-amber-400">Let’s connect</p>
              <h2 data-slide-reveal className="section-heading mt-3 text-4xl font-bold text-ink-50 sm:text-5xl lg:text-6xl">Hello from<br />Aynalem.</h2>
              <p data-slide-reveal className="mt-4 max-w-xl text-sm leading-relaxed text-ink-300 sm:text-base">I’m open to internships, freelance projects, and collaborations. Reach out through any of these channels.</p>
              <div className="mt-6 grid grid-cols-2 gap-2 sm:gap-3">
                <ContactLink icon={<Mail className="h-4 w-4" />} label="Email" value="aynuaynu65@gmail.com" href="mailto:aynuaynu65@gmail.com" />
                <ContactLink icon={<Phone className="h-4 w-4" />} label="Phone" value="+251 9 73 88 08 95" href="tel:+251973880895" />
                <ContactLink icon={<Github className="h-4 w-4" />} label="GitHub" value="github.com/aynu-coder" href="https://github.com/aynu-coder" />
                <ContactLink icon={<ExternalLink className="h-4 w-4" />} label="Behance" value="behance.net/aynuaynu1" href="https://www.behance.net/aynuaynu1" />
                <ContactLink icon={<ExternalLink className="h-4 w-4" />} label="X" value="x.com/AynuAynu272466" href="https://x.com/AynuAynu272466" />
                <div data-slide-reveal className="flex items-center gap-3 rounded-xl border border-cream-300 bg-cream-200/70 p-3 text-xs text-ink-300"><MapPin className="h-4 w-4 shrink-0 text-amber-400" /> Bahir Dar, Ethiopia</div>
              </div>
            </div>
          </div>
        </SlideFrame>
      </div>

      <div className="absolute inset-x-0 bottom-0 z-40 flex items-center justify-between px-5 pb-4 sm:px-8 lg:px-12">
        <div className="flex gap-1.5" aria-label="Choose page">
          {pageLabels.map((label, index) => (
            <button key={label} onClick={() => { setIsPlaying(false); goTo(index); }} aria-label={`Go to ${label} page`} aria-current={activePage === index ? 'page' : undefined} className={`h-1.5 rounded-full transition-all ${activePage === index ? 'w-8 bg-amber-400' : 'w-2 bg-ink-400 hover:bg-ink-200'}`} />
          ))}
        </div>
        <div className="flex items-center gap-2 rounded-full border border-cream-300 bg-cream-100/90 p-1.5 shadow-lg backdrop-blur">
          <button onClick={() => { setIsPlaying(false); goTo(activePage - 1); }} disabled={activePage === 0} className="rounded-full p-2 text-ink-100 transition hover:bg-cream-300 focus-ring disabled:opacity-40" aria-label="Previous page"><ArrowLeft className="h-4 w-4" /></button>
          <button onClick={() => setIsPlaying((playing) => !playing)} className="rounded-full bg-amber-400 p-2 text-cream-50 transition hover:bg-amber-300 focus-ring" aria-label={isPlaying ? 'Pause presentation' : 'Play presentation'}>{isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}</button>
          <button onClick={() => { setIsPlaying(false); goTo(activePage + 1); }} disabled={activePage === pageLabels.length - 1} className="rounded-full p-2 text-ink-100 transition hover:bg-cream-300 focus-ring disabled:opacity-40" aria-label="Next page"><ArrowRight className="h-4 w-4" /></button>
        </div>
      </div>
    </div>
  );
}

function ContactLink({ icon, label, value, href }: { icon: React.ReactNode; label: string; value: string; href: string }) {
  return (
    <a data-slide-reveal href={href} target={href.startsWith('http') ? '_blank' : undefined} rel={href.startsWith('http') ? 'noopener noreferrer' : undefined} className="flex min-w-0 items-center gap-3 rounded-xl border border-cream-300 bg-cream-200/70 p-3 transition hover:border-amber-400 focus-ring">
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-teal-500/15 text-amber-400">{icon}</span>
      <span className="min-w-0"><span className="block text-[10px] font-semibold uppercase tracking-wider text-ink-400">{label}</span><span className="block truncate text-xs font-medium text-ink-100">{value}</span></span>
    </a>
  );
}

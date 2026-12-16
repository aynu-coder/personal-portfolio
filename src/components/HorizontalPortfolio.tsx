import { useEffect, useRef, useState } from 'react';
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

const portrait = publicImage('/images/portfolio/profile/photo_2026-04-25_17-06-19.png');
const pageLabels = ['Hello', 'About', 'Skills', 'Projects', 'Graphics', 'Achievement', 'Contact'];

const skillGroups: { label: string; values: string[] }[] = [
  { label: 'Languages', values: skills.languages },
  { label: 'Frontend', values: skills.frontend },
  { label: 'Backend & Data', values: skills.backend },
  { label: 'Tools & Workflow', values: skills.tools },
  { label: 'Design', values: skills.design },
];

function Portrait({ className = '' }: { className?: string }) {
  return (
    <div className={`relative aspect-square rounded-full border-[5px] border-amber-400 bg-black p-1 shadow-[0_0_42px_rgba(242,174,36,0.2)] ${className}`}>
      <img
        src={portrait}
        alt="Aynalem Eshetu"
        className="h-full w-full rounded-full object-cover object-[center_25%]"
        decoding="async"
      />
    </div>
  );
}

function SlideFrame({
  id,
  page,
  children,
  tone = 'bg-cream-50',
}: {
  id: string;
  page: number;
  children: React.ReactNode;
  tone?: string;
}) {
  return (
    <section
      id={id}
      data-slide={page}
      aria-label={`${pageLabels[page]} page`}
      className={`relative h-full w-screen flex-none overflow-hidden ${tone}`}
    >
      <div className="pointer-events-none absolute -right-28 -top-36 h-96 w-96 rounded-full border border-amber-400/20" />
      <div className="pointer-events-none absolute -bottom-32 -left-28 h-80 w-80 rounded-full bg-teal-500/15 blur-3xl" />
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
    const root = rootRef.current;
    const track = trackRef.current;
    if (!root || !track) return;

    const duration = prefersReducedMotion.current ? 0 : 1.15;
    const pageTween = gsap.to(track, {
      x: -window.innerWidth * activePage,
      duration,
      ease: 'power3.inOut',
      overwrite: true,
    });
    const ctx = gsap.context(() => {
      const activeSlide = track.children[activePage];
      const reveals = activeSlide?.querySelectorAll('[data-slide-reveal]');
      if (reveals?.length && !prefersReducedMotion.current) {
        gsap.fromTo(
          reveals,
          { autoAlpha: 0, y: 22 },
          { autoAlpha: 1, y: 0, duration: 0.85, stagger: 0.1, ease: 'power2.out', delay: 0.25 },
        );
      }
    }, root);

    return () => {
      pageTween.kill();
      ctx.revert();
    };
  }, [activePage]);

  useEffect(() => {
    const root = rootRef.current;
    const activeSlide = root?.querySelector<HTMLElement>(`[data-slide="${activePage}"]`);
    const media = activeSlide?.querySelector<HTMLElement>('[data-current-media]');
    if (!root || !media || prefersReducedMotion.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(media, { autoAlpha: 0, scale: 1.025 }, { autoAlpha: 1, scale: 1, duration: 0.8, ease: 'power2.out' });
    }, root);
    return () => ctx.revert();
  }, [activePage, projectImageIndex, projectIndex, creativeImageIndex, creativeIndex]);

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
      }, 5000);
      return () => window.clearInterval(timer);
    }
    if (activePage === 4) {
      const timer = window.setInterval(() => {
        setCreativeIndex((index) => (index + 1) % creativeWorks.length);
        setCreativeImageIndex(0);
      }, 5000);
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
    }, 2500);
    return () => window.clearInterval(timer);
  }, [activePage, creativeIndex, isPlaying, projectIndex]);

  useEffect(() => {
    if (!isPlaying) return;
    if (activePage >= pageLabels.length - 1) {
      setIsPlaying(false);
      return;
    }
    const delays = [7000, 9500, 11000, projects.length * 5000, creativeWorks.length * 5000, 10000];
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
  const projectImage = project.images[projectImageIndex % project.images.length];
  const creative = creativeWorks[creativeIndex];
  const creativeImage = creative.images[creativeImageIndex % creative.images.length];
  const softenLogoMatte = ['BRAVO Logo', 'Bridgeport Consulting Logo', 'LELACON Logo'].includes(creative.title);
  const certificate = certificates[0];

  return (
    <div
      ref={rootRef}
      className="fixed inset-0 z-0 h-[100svh] w-screen overflow-hidden bg-cream-50 text-ink-50"
      onTouchStart={(event) => { touchStart.current = event.touches[0]?.clientX ?? null; }}
      onTouchEnd={(event) => pauseForTouchSwipe(event.changedTouches[0]?.clientX ?? 0)}
      onKeyDown={(event) => {
        if (event.key === 'ArrowRight') { setIsPlaying(false); goTo(activePage + 1); }
        if (event.key === 'ArrowLeft') { setIsPlaying(false); goTo(activePage - 1); }
      }}
    >
      <header className="absolute inset-x-0 top-0 z-30 flex items-center justify-between px-5 py-4 sm:px-8 lg:px-12">
        <button onClick={() => goTo(0)} className="font-display text-lg font-bold tracking-tight text-ink-50 focus-ring rounded">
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
        <SlideFrame id="top" page={0}>
          <div className="mx-auto grid h-full max-w-content grid-cols-[minmax(0,1fr)_minmax(96px,32vw)] items-center gap-3 px-4 pb-20 pt-24 sm:gap-8 sm:px-6 md:grid-cols-[1.15fr_0.85fr] lg:px-12">
            <div className="relative z-10">
              <p data-slide-reveal className="text-sm font-semibold uppercase tracking-[0.24em] text-amber-400">Welcome to my portfolio</p>
              <h1 data-slide-reveal className="section-heading mt-5 text-3xl font-bold text-ink-50 sm:text-6xl lg:text-7xl">
                Hello, I’m<br /><span className="text-teal-400">Aynalem.</span>
              </h1>
              <p data-slide-reveal className="mt-5 max-w-xl text-lg leading-relaxed text-ink-300">
                Software Engineering student and web developer creating practical, thoughtful digital experiences.
              </p>
              <button data-slide-reveal onClick={() => goTo(1)} className="mt-8 inline-flex items-center gap-3 rounded-full bg-amber-400 px-6 py-3 text-sm font-bold text-cream-50 transition hover:bg-amber-300 focus-ring">
                Meet me <ArrowDownRight className="h-4 w-4" />
              </button>
            </div>
            <div data-slide-reveal className="relative mx-auto w-full max-w-[12rem] md:w-[min(34vw,26rem)] md:max-w-none">
              <div className="absolute -inset-5 rounded-full border border-amber-400/70" />
              <Portrait className="relative z-10 w-full" />
            </div>
          </div>
        </SlideFrame>

        <SlideFrame id="about" page={1} tone="bg-cream-100">
          <div className="mx-auto grid h-full max-w-content items-center gap-8 px-6 pb-20 pt-24 md:grid-cols-[0.75fr_1.25fr] lg:gap-14 lg:px-12">
            <div data-slide-reveal className="mx-auto w-[min(32vw,10rem)] md:w-full md:max-w-[21rem]">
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

        <SlideFrame id="skills" page={2}>
          <div className="mx-auto grid h-full max-w-content items-center gap-7 px-6 pb-20 pt-24 md:grid-cols-[1fr_1.2fr] lg:gap-12 lg:px-12">
            <div data-slide-reveal className="overflow-hidden rounded-2xl border border-cream-300 bg-cream-200 shadow-xl">
              <img src={projects[0].images[0]} alt="Hospitality Management System screenshot" className="aspect-[16/7] w-full object-cover object-top md:aspect-[4/3]" decoding="async" />
              <p className="p-3 text-xs font-medium text-ink-300">A project built with these tools</p>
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
          <div className="mx-auto grid h-full max-w-content items-center gap-8 px-6 pb-20 pt-24 md:grid-cols-[1.15fr_0.85fr] lg:gap-12 lg:px-12">
            <div className="relative" data-slide-reveal>
              <div className="overflow-hidden rounded-2xl border border-cream-300 bg-cream-200 shadow-2xl">
                <img data-current-media key={projectImage} src={projectImage} alt={`${project.title} screenshot`} className="aspect-[16/6] w-full object-cover object-top md:aspect-[16/10]" decoding="async" />
              </div>
              <div className="mt-4 flex items-center justify-between">
                <div className="flex gap-2">
                  <button onClick={() => { setProjectImageIndex((index) => (index + project.images.length - 1) % project.images.length); setIsPlaying(false); }} className="rounded-full border border-cream-300 p-2 text-ink-200 transition hover:text-amber-400 focus-ring" aria-label="Previous project image"><ArrowLeft className="h-4 w-4" /></button>
                  <button onClick={() => { setProjectImageIndex((index) => (index + 1) % project.images.length); setIsPlaying(false); }} className="rounded-full border border-cream-300 p-2 text-ink-200 transition hover:text-amber-400 focus-ring" aria-label="Next project image"><ArrowRight className="h-4 w-4" /></button>
                </div>
                <span className="font-mono text-xs text-ink-400">{String(projectIndex + 1).padStart(2, '0')} / 05</span>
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
          <div className="mx-auto grid h-full max-w-content items-center gap-8 px-6 pb-20 pt-24 md:grid-cols-[1.15fr_0.85fr] lg:gap-12 lg:px-12">
            <div data-slide-reveal className={`relative overflow-hidden rounded-2xl border border-cream-300 shadow-2xl ${softenLogoMatte ? 'bg-cream-300' : 'bg-cream-200'}`}>
              <img data-current-media key={creativeImage} src={creativeImage} alt={`${creative.title} artwork`} className="aspect-[16/8] w-full object-contain md:aspect-[4/3]" decoding="async" />
              <div className="absolute bottom-3 right-3 flex gap-2">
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
          <div className="mx-auto grid h-full max-w-content items-center gap-8 px-6 pb-20 pt-24 md:grid-cols-[1fr_1fr] lg:gap-14 lg:px-12">
            <div data-slide-reveal className="overflow-hidden rounded-2xl border border-cream-300 bg-cream-200 shadow-2xl">
              {certificate?.image && <img data-slide-reveal src={certificate.image} alt="First place hackathon certificate" className="aspect-[16/8] w-full object-contain md:aspect-[4/3]" decoding="async" />}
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
          <div className="mx-auto grid h-full max-w-content items-center gap-8 px-6 pb-20 pt-24 md:grid-cols-[0.8fr_1.2fr] lg:gap-14 lg:px-12">
            <div data-slide-reveal className="mx-auto grid w-full max-w-[22rem] grid-cols-2 gap-3 md:max-w-none">
              <div className="col-span-2 overflow-hidden rounded-2xl border border-cream-300 bg-cream-300 shadow-xl">
                <img src={projects[0].images[0]} alt="Hospitality Management System project" className="aspect-[16/9] w-full object-cover object-top" decoding="async" />
              </div>
              <div className="overflow-hidden rounded-xl border border-cream-300 bg-cream-300">
                <img src={creativeWorks[1].images[0]} alt="Ethio Green Organic Fertilizer design" className="aspect-square w-full object-contain" decoding="async" />
              </div>
              <div className="overflow-hidden rounded-xl border border-cream-300 bg-cream-300">
                <img src={creativeWorks[0].images[0]} alt="BRAVO logo design" className="aspect-square w-full object-contain" decoding="async" />
              </div>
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

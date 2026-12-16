import { useState, useEffect } from 'react';
import { Menu, X, Github } from 'lucide-react';

const navLinks = [
  { label: 'Work', href: '#work' },
  { label: 'Creative', href: '#creative' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Certificates', href: '#certificates' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-cream-50/90 backdrop-blur-md border-b border-cream-300 shadow-sm'
          : 'bg-transparent'
      }`}
    >
      <nav className="mx-auto flex max-w-content items-center justify-between px-6 py-4 lg:py-5">
        <a
          href="#top"
          className="font-display text-lg font-bold tracking-tight text-ink-50 focus-ring rounded"
        >
          Aynalem<span className="text-amber-400">.</span>
        </a>

        <ul className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-sm font-medium text-ink-300 transition-colors hover:text-amber-400 focus-ring rounded"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden md:flex items-center gap-4">
          <a
            href="https://github.com/aynu-coder"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-sm font-medium text-ink-200 transition-colors hover:text-amber-400 focus-ring rounded"
          >
            <Github className="h-4 w-4" />
            GitHub
          </a>
          <a
            href="#contact"
            className="rounded-lg bg-teal-500 px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-teal-400 focus-ring"
          >
            Get in touch
          </a>
        </div>

        <button
          onClick={() => setMobileOpen((v) => !v)}
          className="md:hidden text-ink-100 focus-ring rounded p-1"
          aria-label="Toggle navigation menu"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {mobileOpen && (
        <div className="md:hidden border-t border-cream-300 bg-cream-50">
          <ul className="flex flex-col gap-1 px-6 py-4">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="block py-2 text-base font-medium text-ink-200 transition-colors hover:text-amber-400"
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href="https://github.com/aynu-coder"
                target="_blank"
                rel="noopener noreferrer"
                className="block py-2 text-base font-medium text-ink-200 transition-colors hover:text-amber-400"
              >
                GitHub
              </a>
            </li>
            <li>
              <a
                href="#contact"
                onClick={() => setMobileOpen(false)}
                className="mt-2 inline-block rounded-lg bg-teal-500 px-5 py-2.5 text-sm font-semibold text-white"
              >
                Get in touch
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}

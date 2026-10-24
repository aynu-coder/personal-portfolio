import { Github, Mail, ExternalLink } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-cream-50 border-t border-cream-300 py-10">
      <div className="mx-auto max-w-content px-6">
        <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
          <div>
            <a
              href="#top"
              className="font-display text-lg font-bold text-ink-50"
            >
              Aynalem<span className="text-amber-400">.</span>
            </a>
            <p className="mt-1 text-sm text-ink-400">
              Software engineer & graphic designer
            </p>
          </div>

          <div className="flex items-center gap-4">
            <a
              href="https://github.com/aynu-coder"
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-cream-400 text-ink-300 transition-colors hover:border-amber-400 hover:text-amber-400 focus-ring"
              aria-label="GitHub"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href="https://www.behance.net/aynuaynu1"
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-cream-400 text-ink-300 transition-colors hover:border-amber-400 hover:text-amber-400 focus-ring"
              aria-label="Behance"
            >
              <ExternalLink className="h-4 w-4" />
            </a>
            <a
              href="mailto:aynuaynu65@gmail.com"
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-cream-400 text-ink-300 transition-colors hover:border-amber-400 hover:text-amber-400 focus-ring"
              aria-label="Email"
            >
              <Mail className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="mt-8 border-t border-cream-300 pt-6 text-center">
          <p className="text-xs text-ink-400">
            &copy; {new Date().getFullYear()} Aynalem Eshetu. Built with React,
            TypeScript, and Tailwind CSS.
          </p>
        </div>
      </div>
    </footer>
  );
}

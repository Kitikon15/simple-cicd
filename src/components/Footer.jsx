import { ArrowUp, Github } from 'lucide-react';
import { profileConfig } from '../data/profile';

export default function Footer({ isFallback, lastSynced }) {
  const year = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-slate-200/80 bg-white/50 backdrop-blur-md dark:border-slate-800/80 dark:bg-slate-950/50">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-8 sm:flex-row sm:px-6 lg:px-8">
        <div className="text-center sm:text-left">
          <p className="text-sm font-medium text-slate-600 dark:text-slate-300">
            © {year} {profileConfig.fullName}. Built with React, Vite & Tailwind CSS.
          </p>
          <p className="mt-0.5 text-xs text-slate-400 dark:text-slate-500">
            {isFallback
              ? 'Serving fallback GitHub snapshot (API rate limit or offline).'
              : lastSynced
                ? `Synced with GitHub API · ${lastSynced.toLocaleTimeString([], {
                    hour: '2-digit',
                    minute: '2-digit',
                  })}`
                : 'Connected to GitHub API.'}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <a
            href={profileConfig.socialLinks.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub profile"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200/80 bg-white/70 text-slate-600 transition-colors hover:border-indigo-400 hover:text-indigo-600 dark:border-slate-700/80 dark:bg-slate-900/70 dark:text-slate-300 dark:hover:border-cyan-400 dark:hover:text-cyan-300"
          >
            <Github className="h-4 w-4" />
          </a>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-200/80 bg-white/70 px-3 text-xs font-semibold text-slate-700 transition-all hover:-translate-y-0.5 hover:border-indigo-400 hover:text-indigo-600 dark:border-slate-700/80 dark:bg-slate-900/70 dark:text-slate-200 dark:hover:border-cyan-400 dark:hover:text-cyan-300"
          >
            <ArrowUp className="h-3.5 w-3.5" />
            Top
          </button>
        </div>
      </div>
    </footer>
  );
}

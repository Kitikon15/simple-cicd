import {
  Calendar,
  ExternalLink,
  GitFork,
  Github,
  Star,
} from 'lucide-react';
import { profileConfig } from '../data/profile';

function formatDate(isoString) {
  if (!isoString) return 'Unknown';
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return 'Unknown';
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

function normalizeUrl(url) {
  if (!url) return '';
  const trimmed = url.trim();
  if (!trimmed) return '';
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return `https://${trimmed}`;
}

export default function ProjectCard({ repo, isFeatured }) {
  const languageColor =
    profileConfig.languageColors[repo.language] ||
    profileConfig.languageColors.Default;

  const description =
    repo.description?.trim() ||
    profileConfig.repoDescriptions[repo.name] ||
    'Public repository on GitHub — open the repo to explore the source code and setup.';

  const liveUrl = normalizeUrl(repo.homepage);

  return (
    <article className="glass-panel group flex h-full min-w-0 flex-col rounded-2xl p-5 transition-all duration-200 hover:-translate-y-1 hover:border-indigo-400/70 hover:shadow-xl hover:shadow-indigo-500/10 dark:hover:border-cyan-400/60 dark:hover:shadow-cyan-500/10">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            {isFeatured && (
              <span className="rounded-md bg-gradient-to-r from-indigo-500/15 to-cyan-500/15 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-indigo-600 ring-1 ring-inset ring-indigo-500/25 dark:text-cyan-300 dark:ring-cyan-400/30">
                Featured
              </span>
            )}
            {liveUrl && (
              <span className="inline-flex items-center gap-1 rounded-md bg-emerald-500/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-emerald-700 ring-1 ring-inset ring-emerald-500/25 dark:text-emerald-300">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                Live
              </span>
            )}
          </div>
          <h3 className="mt-2 truncate text-base font-bold text-slate-900 transition-colors group-hover:text-indigo-600 dark:text-white dark:group-hover:text-cyan-300" title={repo.name}>
            {repo.name}
          </h3>
        </div>

        <a
          href={repo.html_url}
          target="_blank"
          rel="noreferrer"
          aria-label={`Open ${repo.name} on GitHub`}
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-slate-200/80 bg-white/60 text-slate-500 transition-colors hover:border-indigo-400 hover:text-indigo-600 dark:border-slate-700/80 dark:bg-slate-900/60 dark:text-slate-400 dark:hover:border-cyan-400 dark:hover:text-cyan-300"
        >
          <Github className="h-4 w-4" />
        </a>
      </div>

      <p className="mt-3 line-clamp-3 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
        {description}
      </p>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-slate-200/70 pt-4 text-xs text-slate-500 dark:border-slate-800/80 dark:text-slate-400">
        <div className="flex items-center gap-3">
          {repo.language ? (
            <span className="inline-flex items-center gap-1.5 font-medium text-slate-700 dark:text-slate-200">
              <span
                className="h-2.5 w-2.5 rounded-full"
                style={{ backgroundColor: languageColor }}
              />
              {repo.language}
            </span>
          ) : (
            <span className="inline-flex items-center gap-1.5 text-slate-400 dark:text-slate-500">
              <span className="h-2.5 w-2.5 rounded-full bg-slate-400/60" />
              General
            </span>
          )}

          <span className="inline-flex items-center gap-1" title="Stars">
            <Star className="h-3.5 w-3.5 text-amber-500/90" />
            {repo.stargazers_count ?? 0}
          </span>
          <span className="inline-flex items-center gap-1" title="Forks">
            <GitFork className="h-3.5 w-3.5 text-slate-400" />
            {repo.forks_count ?? 0}
          </span>
        </div>

        <span className="inline-flex items-center gap-1 font-mono text-[11px]" title="Last updated">
          <Calendar className="h-3 w-3" />
          {formatDate(repo.updated_at)}
        </span>
      </div>

      <div className="mt-4 flex items-center gap-2">
        <a
          href={repo.html_url}
          target="_blank"
          rel="noreferrer"
          className="inline-flex flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-xl border border-slate-200/80 bg-white/70 px-2.5 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-indigo-400/70 hover:text-indigo-600 sm:px-3 dark:border-slate-700/80 dark:bg-slate-900/70 dark:text-slate-200 dark:hover:border-cyan-400/60 dark:hover:text-cyan-300"
        >
          <Github className="h-3.5 w-3.5 shrink-0" />
          Source Code
        </a>

        {liveUrl && (
          <a
            href={liveUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-xl bg-gradient-to-r from-indigo-600 to-cyan-500 px-2.5 py-2 text-xs font-semibold text-white shadow-sm shadow-indigo-500/20 transition-all hover:opacity-95 sm:px-3"
          >
            <ExternalLink className="h-3.5 w-3.5 shrink-0" />
            Live Demo
          </a>
        )}
      </div>
    </article>
  );
}

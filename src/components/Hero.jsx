import {
  ArrowDownRight,
  FolderGit2,
  Github,
  Globe,
  RefreshCw,
  Sparkles,
  Users,
  UserPlus,
} from 'lucide-react';
import { profileConfig } from '../data/profile';

export default function Hero({
  profile,
  repos,
  loading,
  isFallback,
  errorMessage,
  onRefresh,
}) {
  const displayName =
    (profile?.name && profile.name.trim()) || profileConfig.displayName;
  const bio = profileConfig.bioOverride || profile?.bio || '';
  const githubBio = profile?.bio?.trim();
  const liveDemoCount = repos.filter(
    (repo) => repo.homepage && repo.homepage.trim().length > 0
  ).length;
  const languageCount = new Set(
    repos.map((repo) => repo.language).filter(Boolean)
  ).size;

  const stats = [
    {
      label: 'Public Repos',
      value: profile?.public_repos ?? repos.length,
      icon: FolderGit2,
      accent: 'text-indigo-500 dark:text-indigo-400',
    },
    {
      label: 'Followers',
      value: profile?.followers ?? 0,
      icon: Users,
      accent: 'text-cyan-500 dark:text-cyan-400',
    },
    {
      label: 'Following',
      value: profile?.following ?? 0,
      icon: UserPlus,
      accent: 'text-indigo-500 dark:text-indigo-400',
    },
    {
      label: 'Live Demos',
      value: liveDemoCount,
      icon: Globe,
      accent: 'text-cyan-500 dark:text-cyan-400',
    },
  ];

  return (
    <section
      id="top"
      className="relative mx-auto max-w-6xl px-4 pb-16 pt-12 sm:px-6 sm:pt-20 lg:px-8 lg:pb-24"
    >
      <div className="grid items-center gap-10 lg:grid-cols-[1.25fr_0.75fr] lg:gap-16">
        <div className="animate-fade-in-up min-w-0 space-y-6">
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-indigo-200/80 bg-indigo-50/80 px-3.5 py-1.5 text-xs font-semibold text-indigo-700 dark:border-indigo-500/30 dark:bg-indigo-500/10 dark:text-cyan-300">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan-500" />
              </span>
              {profileConfig.availability}
            </span>

            {isFallback && (
              <button
                type="button"
                onClick={onRefresh}
                title={errorMessage || 'Retry live GitHub sync'}
                className="inline-flex items-center gap-1.5 rounded-full border border-amber-300/70 bg-amber-50/80 px-3 py-1 text-xs font-medium text-amber-800 transition-colors hover:bg-amber-100 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-300 dark:hover:bg-amber-500/20"
              >
                <RefreshCw className={`h-3 w-3 ${loading ? 'animate-spin' : ''}`} />
                Snapshot mode · Retry
              </button>
            )}
          </div>

          <div className="space-y-3">
            <p className="font-mono text-sm font-medium tracking-wide text-indigo-600 dark:text-cyan-400">
              {profileConfig.greeting}
            </p>
            <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl dark:text-white">
              {displayName}{' '}
              <span className="bg-gradient-to-r from-indigo-500 via-sky-500 to-cyan-400 bg-clip-text text-transparent">
                Thettham
              </span>
            </h1>
            <p className="text-lg font-medium text-slate-600 sm:text-xl dark:text-slate-300">
              {profileConfig.role}
            </p>
          </div>

          <p className="max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-400">
            {bio}
          </p>

          {githubBio && (
            <p className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-xs text-slate-500 dark:text-slate-400">
              <Sparkles className="h-3.5 w-3.5 shrink-0 text-cyan-500" />
              <span>GitHub bio: &ldquo;{githubBio}&rdquo;</span>
              <span aria-hidden="true">·</span>
              <span>{languageCount} active languages</span>
            </p>
          )}

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-cyan-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-indigo-500/35 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500"
            >
              View Projects
              <ArrowDownRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </a>
            <a
              href={profile?.html_url || profileConfig.socialLinks.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300/80 bg-white/80 px-6 py-3 text-sm font-semibold text-slate-800 backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-indigo-400/70 hover:text-indigo-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500 dark:border-slate-700/80 dark:bg-slate-900/70 dark:text-slate-100 dark:hover:border-cyan-400/60 dark:hover:text-cyan-300"
            >
              <Github className="h-4 w-4" />
              GitHub Profile
            </a>
          </div>
        </div>

        <div className="flex min-w-0 justify-center lg:justify-end">
          <div className="animate-float-slow relative">
            <div className="absolute -inset-4 rounded-3xl bg-gradient-to-tr from-indigo-500/25 via-sky-500/20 to-cyan-400/25 blur-2xl" />
            <div className="glass-panel relative rounded-3xl p-4 shadow-2xl shadow-slate-900/10 dark:shadow-slate-950/60">
              <div className="relative overflow-hidden rounded-2xl bg-slate-200 dark:bg-slate-800">
                <img
                  src={profile?.avatar_url}
                  alt={`${displayName} GitHub avatar`}
                  className="h-56 w-56 object-cover sm:h-64 sm:w-64"
                />
                <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/20" />
              </div>
              <div className="mt-4 flex items-center justify-between px-1">
                <div>
                  <p className="text-sm font-bold text-slate-900 dark:text-white">
                    @{profile?.login || profileConfig.githubUsername}
                  </p>
                  <p className="font-mono text-xs text-slate-500 dark:text-slate-400">
                    {profile?.location || profileConfig.location}
                  </p>
                </div>
                <span className="rounded-lg bg-indigo-500/10 px-2.5 py-1 font-mono text-xs font-medium text-indigo-600 dark:bg-cyan-400/10 dark:text-cyan-300">
                  {loading ? 'Syncing…' : isFallback ? 'Snapshot' : 'Live API'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-14 grid grid-cols-2 gap-4 sm:mt-16 lg:grid-cols-4">
        {stats.map(({ label, value, icon: Icon, accent }) => (
          <div
            key={label}
            className="glass-panel group min-w-0 rounded-2xl p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-indigo-400/60 sm:p-5 dark:hover:border-cyan-400/50"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">
                {label}
              </span>
              <Icon className={`h-4 w-4 ${accent} transition-transform duration-200 group-hover:scale-110`} />
            </div>
            <p className="mt-3 text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
              {value}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

import { useMemo, useState } from 'react';
import { ChevronDown, Globe, Search, SlidersHorizontal, X } from 'lucide-react';
import { profileConfig } from '../data/profile';
import ProjectCard from './ProjectCard';

const INITIAL_VISIBLE = 9;

export default function Projects({ repos, loading }) {
  const [selectedLanguage, setSelectedLanguage] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [onlyLiveDemos, setOnlyLiveDemos] = useState(false);
  const [sortBy, setSortBy] = useState('featured');
  const [visibleCount, setVisibleCount] = useState(INITIAL_VISIBLE);

  const featuredSet = useMemo(
    () => new Set(profileConfig.featuredRepos.map((name) => name.toLowerCase())),
    []
  );

  const languages = useMemo(() => {
    const counts = new Map();
    repos.forEach((repo) => {
      if (repo.language) {
        counts.set(repo.language, (counts.get(repo.language) || 0) + 1);
      }
    });
    const sorted = Array.from(counts.entries()).sort((a, b) => b[1] - a[1]);
    return [['All', repos.length], ...sorted];
  }, [repos]);

  const filteredRepos = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const list = repos.filter((repo) => {
      if (selectedLanguage !== 'All' && repo.language !== selectedLanguage) {
        return false;
      }
      if (onlyLiveDemos && !(repo.homepage && repo.homepage.trim())) {
        return false;
      }
      if (!query) return true;

      const fallbackDesc = profileConfig.repoDescriptions[repo.name] || '';
      const haystack = `${repo.name} ${repo.description || ''} ${fallbackDesc} ${
        repo.language || ''
      }`.toLowerCase();
      return haystack.includes(query);
    });

    return [...list].sort((a, b) => {
      if (sortBy === 'featured') {
        const aFeat = featuredSet.has(a.name.toLowerCase()) ? 1 : 0;
        const bFeat = featuredSet.has(b.name.toLowerCase()) ? 1 : 0;
        if (aFeat !== bFeat) return bFeat - aFeat;
        return new Date(b.updated_at || 0) - new Date(a.updated_at || 0);
      }
      if (sortBy === 'stars') {
        const diff = (b.stargazers_count || 0) - (a.stargazers_count || 0);
        if (diff !== 0) return diff;
        return new Date(b.updated_at || 0) - new Date(a.updated_at || 0);
      }
      if (sortBy === 'name') {
        return a.name.localeCompare(b.name);
      }
      return new Date(b.updated_at || 0) - new Date(a.updated_at || 0);
    });
  }, [repos, selectedLanguage, onlyLiveDemos, searchQuery, sortBy, featuredSet]);

  const visibleRepos = filteredRepos.slice(0, visibleCount);
  const hasMore = visibleCount < filteredRepos.length;

  const handleResetFilters = () => {
    setSelectedLanguage('All');
    setSearchQuery('');
    setOnlyLiveDemos(false);
    setSortBy('featured');
    setVisibleCount(INITIAL_VISIBLE);
  };

  return (
    <section
      id="projects"
      className="mx-auto max-w-6xl space-y-8 px-4 py-16 sm:px-6 lg:px-8 lg:py-24"
    >
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div className="space-y-2">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-indigo-600 dark:text-cyan-400">
            03. Projects
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
            Explore my GitHub work
          </h2>
        </div>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Showing <span className="font-semibold text-slate-900 dark:text-white">{visibleRepos.length}</span> of{' '}
          <span className="font-semibold text-slate-900 dark:text-white">{filteredRepos.length}</span> repositories
        </p>
      </div>

      {/* Search & Controls */}
      <div className="glass-panel space-y-4 rounded-2xl p-4 sm:p-5">
        <div className="flex flex-col gap-3 md:flex-row md:items-center">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setVisibleCount(INITIAL_VISIBLE);
              }}
              placeholder="Search projects by name, description, or language..."
              aria-label="Search projects"
              className="w-full rounded-xl border border-slate-200/80 bg-white/80 py-2.5 pl-10 pr-10 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700/80 dark:bg-slate-900/80 dark:text-white dark:placeholder:text-slate-500 dark:focus:border-cyan-400 dark:focus:ring-cyan-400/20"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-1 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => {
                setOnlyLiveDemos((prev) => !prev);
                setVisibleCount(INITIAL_VISIBLE);
              }}
              aria-pressed={onlyLiveDemos}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2.5 text-xs font-semibold transition-all ${
                onlyLiveDemos
                  ? 'border-emerald-500/60 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                  : 'border-slate-200/80 bg-white/70 text-slate-600 hover:border-indigo-400/60 dark:border-slate-700/80 dark:bg-slate-900/70 dark:text-slate-300 dark:hover:border-cyan-400/60'
              }`}
            >
              <Globe className="h-3.5 w-3.5" />
              Live Demos
            </button>

            <label className="inline-flex items-center gap-2 rounded-xl border border-slate-200/80 bg-white/70 px-3 py-2 text-xs text-slate-600 dark:border-slate-700/80 dark:bg-slate-900/70 dark:text-slate-300">
              <SlidersHorizontal className="h-3.5 w-3.5 text-slate-400" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                aria-label="Sort repositories"
                className="bg-transparent font-semibold text-slate-800 focus:outline-none dark:text-slate-100"
              >
                <option value="featured" className="bg-white dark:bg-slate-900">Featured first</option>
                <option value="updated" className="bg-white dark:bg-slate-900">Recently updated</option>
                <option value="stars" className="bg-white dark:bg-slate-900">Most stars</option>
                <option value="name" className="bg-white dark:bg-slate-900">Name (A–Z)</option>
              </select>
            </label>
          </div>
        </div>

        {/* Language Filter Buttons */}
        <div className="flex flex-wrap gap-2">
          {languages.map(([language, count]) => {
            const active = selectedLanguage === language;
            const dotColor =
              language !== 'All'
                ? profileConfig.languageColors[language] ||
                  profileConfig.languageColors.Default
                : null;
            return (
              <button
                key={language}
                type="button"
                onClick={() => {
                  setSelectedLanguage(language);
                  setVisibleCount(INITIAL_VISIBLE);
                }}
                aria-pressed={active}
                className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all duration-200 ${
                  active
                    ? 'border-indigo-500 bg-gradient-to-r from-indigo-600 to-cyan-500 text-white shadow-md shadow-indigo-500/20'
                    : 'border-slate-200/80 bg-white/70 text-slate-700 hover:border-indigo-400/70 hover:text-indigo-600 dark:border-slate-700/80 dark:bg-slate-900/60 dark:text-slate-300 dark:hover:border-cyan-400/60 dark:hover:text-cyan-300'
                }`}
              >
                {dotColor && (
                  <span
                    className={`h-2 w-2 rounded-full ${active ? 'ring-1 ring-white/80' : ''}`}
                    style={{ backgroundColor: dotColor }}
                  />
                )}
                {language}
                <span
                  className={`rounded-full px-1.5 py-0.5 font-mono text-[10px] ${
                    active
                      ? 'bg-white/20 text-white'
                      : 'bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Grid */}
      {loading && repos.length === 0 ? (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, idx) => (
            <div
              key={idx}
              className="glass-panel h-56 animate-pulse rounded-2xl p-5"
            />
          ))}
        </div>
      ) : visibleRepos.length === 0 ? (
        <div className="glass-panel flex flex-col items-center justify-center rounded-2xl px-6 py-16 text-center">
          <Search className="h-10 w-10 text-slate-400" />
          <h3 className="mt-4 text-lg font-semibold text-slate-900 dark:text-white">
            No matching projects found
          </h3>
          <p className="mt-1 max-w-md text-sm text-slate-500 dark:text-slate-400">
            Try clearing your search query or switching to a different language filter.
          </p>
          <button
            type="button"
            onClick={handleResetFilters}
            className="mt-5 rounded-xl bg-gradient-to-r from-indigo-600 to-cyan-500 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-indigo-500/20 transition-opacity hover:opacity-95"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {visibleRepos.map((repo) => (
              <ProjectCard
                key={repo.id}
                repo={repo}
                isFeatured={featuredSet.has(repo.name.toLowerCase())}
              />
            ))}
          </div>

          {(hasMore || visibleCount > INITIAL_VISIBLE) && (
            <div className="flex flex-wrap items-center justify-center gap-3 pt-4">
              {hasMore && (
                <>
                  <button
                    type="button"
                    onClick={() => setVisibleCount((prev) => prev + 9)}
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-300/80 bg-white/80 px-5 py-2.5 text-sm font-semibold text-slate-800 transition-all hover:border-indigo-400/70 hover:text-indigo-600 dark:border-slate-700/80 dark:bg-slate-900/70 dark:text-slate-100 dark:hover:border-cyan-400/60 dark:hover:text-cyan-300"
                  >
                    <ChevronDown className="h-4 w-4" />
                    Show More ({filteredRepos.length - visibleCount} remaining)
                  </button>
                  <button
                    type="button"
                    onClick={() => setVisibleCount(filteredRepos.length)}
                    className="inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium text-indigo-600 transition-colors hover:bg-indigo-500/10 dark:text-cyan-300 dark:hover:bg-cyan-500/10"
                  >
                    View All ({filteredRepos.length})
                  </button>
                </>
              )}
              {!hasMore && visibleCount > INITIAL_VISIBLE && (
                <button
                  type="button"
                  onClick={() => setVisibleCount(INITIAL_VISIBLE)}
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-300/80 bg-white/80 px-5 py-2.5 text-sm font-semibold text-slate-700 transition-all hover:border-indigo-400/70 hover:text-indigo-600 dark:border-slate-700/80 dark:bg-slate-900/70 dark:text-slate-200 dark:hover:border-cyan-400/60 dark:hover:text-cyan-300"
                >
                  Collapse List
                </button>
              )}
            </div>
          )}
        </>
      )}
    </section>
  );
}

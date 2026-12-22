import { useMemo } from 'react';
import { Blocks, Cpu, Layers, Layout, Terminal } from 'lucide-react';
import { profileConfig } from '../data/profile';

const CATEGORY_ICONS = {
  frontend: Layout,
  backend: Layers,
  automation: Terminal,
  web3: Blocks,
  other: Cpu,
};

export default function AboutSkills({ repos }) {
  const { languageStats, categorizedSkills, totalTaggedRepos } = useMemo(() => {
    const counts = new Map();
    repos.forEach((repo) => {
      if (repo.language) {
        counts.set(repo.language, (counts.get(repo.language) || 0) + 1);
      }
    });

    const sortedStats = Array.from(counts.entries())
      .map(([name, count]) => ({
        name,
        count,
        color:
          profileConfig.languageColors[name] ||
          profileConfig.languageColors.Default,
      }))
      .sort((a, b) => b.count - a.count);

    const assigned = new Set();
    const groups = profileConfig.skillCategories
      .map((category) => {
        const matched = category.languages
          .filter((lang) => counts.has(lang))
          .map((lang) => {
            assigned.add(lang);
            return {
              name: lang,
              count: counts.get(lang),
              color:
                profileConfig.languageColors[lang] ||
                profileConfig.languageColors.Default,
            };
          })
          .sort((a, b) => b.count - a.count);

        return {
          ...category,
          items: matched,
          totalRepos: matched.reduce((sum, item) => sum + item.count, 0),
        };
      })
      .filter((group) => group.items.length > 0);

    const leftovers = sortedStats.filter((item) => !assigned.has(item.name));
    if (leftovers.length > 0) {
      groups.push({
        id: 'other',
        title: 'Other Languages',
        description: 'Additional languages detected across your public GitHub repositories.',
        items: leftovers,
        totalRepos: leftovers.reduce((sum, item) => sum + item.count, 0),
      });
    }

    const total = sortedStats.reduce((sum, item) => sum + item.count, 0);
    return {
      languageStats: sortedStats,
      categorizedSkills: groups,
      totalTaggedRepos: total,
    };
  }, [repos]);

  return (
    <section className="mx-auto max-w-6xl space-y-20 px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      {/* About */}
      <div id="about" className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
        <div className="min-w-0 space-y-4">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-indigo-600 dark:text-cyan-400">
            01. About Me
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
            Turning ideas into clean, deployable software.
          </h2>
          <div className="h-1 w-16 rounded-full bg-gradient-to-r from-indigo-500 to-cyan-400" />
        </div>

        <div className="glass-panel min-w-0 space-y-4 rounded-2xl p-5 sm:p-8">
          {profileConfig.aboutParagraphs.map((paragraph, index) => (
            <p
              key={index}
              className="text-base leading-relaxed text-slate-600 dark:text-slate-300"
            >
              {paragraph}
            </p>
          ))}

          {totalTaggedRepos > 0 && (
            <div className="pt-4">
              <div className="mb-2 flex flex-wrap items-center justify-between gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
                <span>GitHub Language Distribution</span>
                <span>{totalTaggedRepos} tagged repos</span>
              </div>
              <div className="flex h-2.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                {languageStats.map((lang) => (
                  <div
                    key={lang.name}
                    title={`${lang.name}: ${lang.count} repos (${Math.round(
                      (lang.count / totalTaggedRepos) * 100
                    )}%)`}
                    style={{
                      width: `${(lang.count / totalTaggedRepos) * 100}%`,
                      backgroundColor: lang.color,
                    }}
                    className="h-full transition-all duration-300 first:rounded-l-full last:rounded-r-full"
                  />
                ))}
              </div>
              <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2">
                {languageStats.slice(0, 6).map((lang) => (
                  <span
                    key={lang.name}
                    className="inline-flex items-center gap-1.5 text-xs text-slate-600 dark:text-slate-300"
                  >
                    <span
                      className="h-2.5 w-2.5 rounded-full"
                      style={{ backgroundColor: lang.color }}
                    />
                    <span className="font-medium">{lang.name}</span>
                    <span className="text-slate-400 dark:text-slate-500">
                      {Math.round((lang.count / totalTaggedRepos) * 100)}%
                    </span>
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Skills */}
      <div id="skills" className="space-y-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="space-y-2">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-indigo-600 dark:text-cyan-400">
              02. Tech Stack & Skills
            </p>
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
              Derived directly from GitHub
            </h2>
          </div>
          <p className="max-w-md text-sm text-slate-500 dark:text-slate-400">
            Categories and repository counts update automatically from the primary languages across my public repositories.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {categorizedSkills.map((category) => {
            const Icon = CATEGORY_ICONS[category.id] || Cpu;
            return (
              <div
                key={category.id}
                className="glass-panel group min-w-0 rounded-2xl p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-indigo-400/60 sm:p-6 dark:hover:border-cyan-400/50"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500/15 to-cyan-500/15 text-indigo-600 ring-1 ring-inset ring-indigo-500/20 dark:text-cyan-300 dark:ring-cyan-400/25">
                      <Icon className="h-5 w-5" />
                    </span>
                    <div>
                      <h3 className="text-base font-bold text-slate-900 dark:text-white">
                        {category.title}
                      </h3>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        {category.totalRepos}{' '}
                        {category.totalRepos === 1 ? 'repository' : 'repositories'}
                      </p>
                    </div>
                  </div>
                </div>

                <p className="mt-3 text-sm text-slate-600 dark:text-slate-400">
                  {category.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {category.items.map((lang) => (
                    <span
                      key={lang.name}
                      className="inline-flex items-center gap-2 rounded-lg border border-slate-200/80 bg-white/80 px-3 py-1.5 text-xs font-semibold text-slate-800 shadow-sm dark:border-slate-700/80 dark:bg-slate-900/80 dark:text-slate-100"
                    >
                      <span
                        className="h-2 w-2 rounded-full"
                        style={{ backgroundColor: lang.color }}
                      />
                      {lang.name}
                      <span className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[10px] font-medium text-slate-500 dark:bg-slate-800 dark:text-slate-400">
                        {lang.count}
                      </span>
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {profileConfig.additionalTools?.length > 0 && (
          <div className="glass-panel flex flex-col gap-3 rounded-2xl p-5 sm:flex-row sm:items-center sm:justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Frameworks & Tooling
            </span>
            <div className="flex flex-wrap gap-2">
              {profileConfig.additionalTools.map((tool) => (
                <span
                  key={tool}
                  className="rounded-full border border-indigo-200/70 bg-indigo-50/70 px-3 py-1 text-xs font-medium text-indigo-700 dark:border-cyan-500/20 dark:bg-cyan-500/10 dark:text-cyan-200"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

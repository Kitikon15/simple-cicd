import { useCallback, useEffect, useState } from 'react';
import { fallbackProfile, fallbackRepos, profileConfig } from '../data/profile';

const CACHE_KEY = `gh_portfolio_${profileConfig.githubUsername}_v1`;
const CACHE_TTL_MS = 10 * 60 * 1000; // 10 minutes

function readCache() {
  try {
    const raw = sessionStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed?.timestamp || Date.now() - parsed.timestamp > CACHE_TTL_MS) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

function writeCache(profile, repos) {
  try {
    sessionStorage.setItem(
      CACHE_KEY,
      JSON.stringify({
        timestamp: Date.now(),
        profile,
        repos,
      })
    );
  } catch {
    // Ignore storage quota errors
  }
}

export function useGitHubData() {
  const username = profileConfig.githubUsername;
  const [profile, setProfile] = useState(fallbackProfile);
  const [repos, setRepos] = useState(fallbackRepos);
  const [loading, setLoading] = useState(true);
  const [isFallback, setIsFallback] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [lastSynced, setLastSynced] = useState(null);

  const fetchData = useCallback(
    async ({ bypassCache = false, signal } = {}) => {
      setLoading(true);
      setErrorMessage('');

      if (!bypassCache) {
        const cached = readCache();
        if (cached?.profile && Array.isArray(cached?.repos)) {
          setProfile(cached.profile);
          setRepos(cached.repos);
          setIsFallback(false);
          setLastSynced(new Date(cached.timestamp));
          setLoading(false);
          return;
        }
      }

      try {
        const headers = {
          Accept: 'application/vnd.github+json',
        };

        const [profileRes, reposRes] = await Promise.all([
          fetch(`https://api.github.com/users/${username}`, { headers, signal }),
          fetch(
            `https://api.github.com/users/${username}/repos?sort=updated&per_page=100`,
            { headers, signal }
          ),
        ]);

        if (!profileRes.ok || !reposRes.ok) {
          const isRateLimited =
            profileRes.status === 403 ||
            reposRes.status === 403 ||
            profileRes.headers.get('x-ratelimit-remaining') === '0';

          throw new Error(
            isRateLimited
              ? 'GitHub API rate limit reached — displaying cached snapshot data.'
              : `GitHub API returned an error (${profileRes.status}/${reposRes.status}) — displaying snapshot data.`
          );
        }

        const [profileJson, reposJson] = await Promise.all([
          profileRes.json(),
          reposRes.json(),
        ]);

        const normalizedRepos = Array.isArray(reposJson)
          ? reposJson.map((repo) => ({
              id: repo.id,
              name: repo.name,
              description: repo.description,
              html_url: repo.html_url,
              homepage: repo.homepage,
              language: repo.language,
              stargazers_count: repo.stargazers_count ?? 0,
              forks_count: repo.forks_count ?? 0,
              updated_at: repo.updated_at,
              topics: Array.isArray(repo.topics) ? repo.topics : [],
              fork: Boolean(repo.fork),
            }))
          : fallbackRepos;

        setProfile(profileJson);
        setRepos(normalizedRepos);
        setIsFallback(false);
        setLastSynced(new Date());
        writeCache(profileJson, normalizedRepos);
      } catch (err) {
        if (err?.name === 'AbortError') return;
        setProfile(fallbackProfile);
        setRepos(fallbackRepos);
        setIsFallback(true);
        setErrorMessage(
          err?.message ||
            'Unable to reach GitHub API right now — displaying snapshot data.'
        );
      } finally {
        setLoading(false);
      }
    },
    [username]
  );

  useEffect(() => {
    const controller = new AbortController();
    fetchData({ signal: controller.signal });
    return () => controller.abort();
  }, [fetchData]);

  const refresh = useCallback(() => {
    fetchData({ bypassCache: true });
  }, [fetchData]);

  return {
    profile,
    repos,
    loading,
    isFallback,
    errorMessage,
    lastSynced,
    refresh,
  };
}

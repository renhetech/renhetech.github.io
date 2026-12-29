export interface RepoSummary {
  id: number;
  name: string;
  description: string | null;
  htmlUrl: string;
  homepage: string | null;
  language: string | null;
  topics: string[];
  stars: number;
  forks: number;
  openIssues: number;
  license: string | null;
  pushedAt: string;
}

interface SnapshotPayload {
  updatedAt?: string;
  source?: string;
  repos: RepoSummary[];
}

interface GitHubRepoApiItem {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  topics?: string[];
  stargazers_count: number;
  forks_count: number;
  open_issues_count: number;
  license?: { spdx_id?: string | null } | null;
  pushed_at: string;
  fork: boolean;
  archived: boolean;
}

const GITHUB_USER = 'renhetech';
const EXCLUDED_REPOS = new Set(['renhetech.github.io', 'renhetech']);
const CACHE_KEY = 'renhetech_repos_cache_v2';
const CACHE_TTL_MS = 10 * 60 * 1000; // 10 minutes
export const MAX_DISPLAY_REPOS = 6;

export const LANGUAGE_COLORS: Record<string, string> = {
  TypeScript: '#3178c6',
  JavaScript: '#b8941f',
  Rust: '#b85d19',
  Go: '#008ca8',
  Python: '#4b7399',
  Swift: '#d9532f',
  Kotlin: '#7f52ff',
  Dart: '#0175c2',
  C: '#6b7280',
  'C++': '#a8556f',
  Shell: '#5b8a42',
  HTML: '#c95b38',
  CSS: '#6b5b95',
};

export function formatShortDate(iso: string, lang: 'zh' | 'en'): string {
  try {
    const date = new Date(iso);
    if (Number.isNaN(date.getTime())) return iso.slice(0, 10);
    if (lang === 'zh') {
      return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(
        date.getDate(),
      ).padStart(2, '0')}`;
    }
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  } catch {
    return iso.slice(0, 10);
  }
}

/**
 * Step 1 of Hybrid Strategy (C): Load static build/cron snapshot (`/repos.json`).
 * Updated every 8 hours by .github/workflows/sync-repos.yml.
 */
export async function loadSnapshotRepos(limit = MAX_DISPLAY_REPOS): Promise<{
  repos: RepoSummary[];
  source: string;
}> {
  try {
    const res = await fetch('/repos.json', { cache: 'no-cache' });
    if (!res.ok) return { repos: [], source: 'missing' };
    const data = (await res.json()) as SnapshotPayload;
    if (!Array.isArray(data.repos)) return { repos: [], source: 'invalid' };
    return { repos: data.repos.slice(0, limit), source: data.source ?? 'snapshot' };
  } catch {
    return { repos: [], source: 'error' };
  }
}

/**
 * Step 2 of Hybrid Strategy (C): Quietly refresh from public GitHub API
 * with 10-minute sessionStorage cache. Fails silently so snapshot remains visible.
 */
export async function fetchLiveRepos(limit = MAX_DISPLAY_REPOS): Promise<RepoSummary[] | null> {
  try {
    const cachedRaw = sessionStorage.getItem(CACHE_KEY);
    if (cachedRaw) {
      const cached = JSON.parse(cachedRaw) as { ts: number; repos: RepoSummary[] };
      if (Date.now() - cached.ts < CACHE_TTL_MS && Array.isArray(cached.repos)) {
        return cached.repos.slice(0, limit);
      }
    }
  } catch {
    // Ignore storage errors in private mode.
  }

  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), 5000);

  try {
    const url = `https://api.github.com/users/${GITHUB_USER}/repos?sort=pushed&direction=desc&per_page=20&type=owner`;
    const res = await fetch(url, {
      signal: controller.signal,
      headers: { Accept: 'application/vnd.github+json' },
    });

    if (!res.ok) return null;

    const data = (await res.json()) as GitHubRepoApiItem[];
    const mapped: RepoSummary[] = data
      .filter((r) => !r.fork && !r.archived && !EXCLUDED_REPOS.has(r.name.toLowerCase()))
      .map((r) => ({
        id: r.id,
        name: r.name,
        description: r.description,
        htmlUrl: r.html_url,
        homepage: r.homepage && r.homepage.trim() ? r.homepage.trim() : null,
        language: r.language,
        topics: Array.isArray(r.topics) ? r.topics : [],
        stars: r.stargazers_count,
        forks: r.forks_count,
        openIssues: r.open_issues_count,
        license:
          r.license?.spdx_id && r.license.spdx_id !== 'NOASSERTION' ? r.license.spdx_id : null,
        pushedAt: r.pushed_at,
      }));

    try {
      sessionStorage.setItem(CACHE_KEY, JSON.stringify({ ts: Date.now(), repos: mapped }));
    } catch {
      // Ignore storage errors.
    }

    return mapped.slice(0, limit);
  } catch {
    return null;
  } finally {
    window.clearTimeout(timer);
  }
}

import { useEffect, useState } from 'react';
import { ArrowUpRight, GitFork, Star } from 'lucide-react';
import { COMPANY } from '../data/company';
import {
  fetchLiveRepos,
  formatShortDate,
  LANGUAGE_COLORS,
  loadSnapshotRepos,
  MAX_DISPLAY_REPOS,
  type RepoSummary,
} from '../lib/githubRepos';
import type { Lang } from '../lib/preferences';

const LABELS = {
  zh: {
    emptyTitle: '仓库正在筹备中',
    emptyDesc: 'github.com/renhetech 暂无公开软件仓库；新建并公开后将自动展示最近更新的 6 个项目。',
    visitGithub: '打开 GitHub 主页',
    noDesc: '暂无项目简介。',
  },
  en: {
    emptyTitle: 'Repositories are in preparation',
    emptyDesc:
      'No public repositories are live under github.com/renhetech yet. The 6 most recently pushed repos will appear here automatically.',
    visitGithub: 'Open GitHub Profile',
    noDesc: 'No description provided yet.',
  },
};

function LanguageDot({ language }: { language: string }) {
  const color = LANGUAGE_COLORS[language] ?? 'var(--text-muted)';
  return (
    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[var(--text-secondary)]">
      <span className="h-2 w-2 rounded-full" style={{ backgroundColor: color }} />
      <span>{language}</span>
    </span>
  );
}

/**
 * R2 — Compact Editorial Repository Ledger (up to 6 latest public repos).
 * Hybrid Strategy (C): renders static `/repos.json` snapshot (refreshed every 8h
 * via GitHub Actions) instantly, then silently refreshes from live GitHub API.
 */
export function RepoSection({ lang }: { lang: Lang }) {
  const t = LABELS[lang];
  const [repos, setRepos] = useState<RepoSummary[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    let cancelled = false;

    async function hydrate() {
      // 1. Instant render from 8-hour static snapshot
      const snapshot = await loadSnapshotRepos(MAX_DISPLAY_REPOS);
      if (cancelled) return;
      if (snapshot.repos.length > 0) {
        setRepos(snapshot.repos);
      }
      setHydrated(true);

      // 2. Quiet live refresh from GitHub public API (10-minute session cache)
      const live = await fetchLiveRepos(MAX_DISPLAY_REPOS);
      if (cancelled || live === null) return;
      if (live.length > 0 || snapshot.source !== 'preview-snapshot') {
        setRepos(live);
      }
    }

    void hydrate();
    return () => {
      cancelled = true;
    };
  }, []);

  if (!hydrated) {
    return (
      <div className="divide-y divide-[var(--border-line)] border border-[var(--border-line)] bg-[var(--bg-surface)]">
        {[0, 1, 2].map((i) => (
          <div key={i} className="h-20 px-6 py-5 animate-pulse flex items-center justify-between">
            <div className="h-4 w-32 bg-[var(--bg-subtle)] rounded" />
            <div className="h-4 w-64 bg-[var(--bg-subtle)] rounded hidden md:block" />
            <div className="h-4 w-20 bg-[var(--bg-subtle)] rounded" />
          </div>
        ))}
      </div>
    );
  }

  if (repos.length === 0) {
    return (
      <div className="border border-dashed border-[var(--border-strong)] bg-[var(--bg-surface)] p-8 sm:p-10 text-center space-y-3">
        <div className="text-base font-semibold text-[var(--text-primary)]">{t.emptyTitle}</div>
        <p className="mx-auto max-w-lg text-xs sm:text-sm leading-relaxed text-[var(--text-secondary)]">
          {t.emptyDesc}
        </p>
        <a
          href={COMPANY.githubUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-[var(--accent)] hover:underline pt-1"
        >
          <span>{t.visitGithub}</span>
          <ArrowUpRight className="h-3.5 w-3.5" />
        </a>
      </div>
    );
  }

  return (
    <div className="divide-y divide-[var(--border-line)] border border-[var(--border-line)] bg-[var(--bg-surface)]">
      {repos.map((repo) => (
        <article
          key={repo.id}
          className="p-5 sm:p-6 grid grid-cols-1 md:grid-cols-12 gap-4 items-center hover:bg-[var(--bg-subtle)]/40 transition-colors"
        >
          <div className="md:col-span-3 space-y-1.5">
            <a
              href={repo.htmlUrl}
              target="_blank"
              rel="noreferrer"
              className="font-mono text-sm sm:text-base font-semibold text-[var(--text-primary)] hover:text-[var(--accent)] transition-colors inline-flex items-center gap-1"
            >
              <span>{repo.name}</span>
            </a>
            <div className="flex flex-wrap items-center gap-2.5">
              {repo.language && <LanguageDot language={repo.language} />}
              {repo.license && (
                <span className="font-mono text-[10px] text-[var(--text-muted)]">
                  {repo.license}
                </span>
              )}
            </div>
          </div>

          <div className="md:col-span-6 space-y-2">
            <p className="text-xs sm:text-sm leading-relaxed text-[var(--text-secondary)]">
              {repo.description ?? t.noDesc}
            </p>
            {repo.topics.length > 0 && (
              <div className="flex flex-wrap gap-1.5">
                {repo.topics.slice(0, 4).map((topic) => (
                  <span
                    key={topic}
                    className="font-mono text-[10px] px-1.5 py-0.5 bg-[var(--bg-subtle)] text-[var(--text-secondary)]"
                  >
                    #{topic}
                  </span>
                ))}
              </div>
            )}
          </div>

          <div className="md:col-span-3 flex md:flex-col md:items-end justify-between gap-2 font-mono text-[11px] text-[var(--text-muted)]">
            <div className="flex items-center gap-3">
              <span className="inline-flex items-center gap-1">
                <Star className="h-3 w-3" />
                {repo.stars}
              </span>
              <span className="inline-flex items-center gap-1">
                <GitFork className="h-3 w-3" />
                {repo.forks}
              </span>
            </div>
            <div className="flex items-center gap-3">
              <span>{formatShortDate(repo.pushedAt, lang)}</span>
              <a
                href={repo.htmlUrl}
                target="_blank"
                rel="noreferrer"
                aria-label={repo.name}
                className="text-[var(--accent)] hover:underline inline-flex items-center"
              >
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}

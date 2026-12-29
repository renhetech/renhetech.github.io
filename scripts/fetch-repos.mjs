import { writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';

const GITHUB_USER = 'renhetech';
const LIMIT = 6;
const EXCLUDED_REPOS = new Set(['renhetech.github.io', 'renhetech']);
const OUT_PATH = resolve(process.cwd(), 'public/repos.json');

async function main() {
  const headers = {
    Accept: 'application/vnd.github+json',
    'User-Agent': 'renhetech-site-sync',
  };
  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }

  const url = `https://api.github.com/users/${GITHUB_USER}/repos?sort=pushed&direction=desc&per_page=20&type=owner`;
  const res = await fetch(url, { headers });

  if (!res.ok) {
    throw new Error(`GitHub API failed with status ${res.status}: ${await res.text()}`);
  }

  const raw = await res.json();
  const repos = raw
    .filter((r) => !r.fork && !r.archived && !EXCLUDED_REPOS.has(String(r.name).toLowerCase()))
    .slice(0, LIMIT)
    .map((r) => ({
      id: r.id,
      name: r.name,
      description: r.description ?? null,
      htmlUrl: r.html_url,
      homepage: r.homepage && r.homepage.trim() ? r.homepage.trim() : null,
      language: r.language ?? null,
      topics: Array.isArray(r.topics) ? r.topics : [],
      stars: r.stargazers_count ?? 0,
      forks: r.forks_count ?? 0,
      openIssues: r.open_issues_count ?? 0,
      license:
        r.license?.spdx_id && r.license.spdx_id !== 'NOASSERTION' ? r.license.spdx_id : null,
      pushedAt: r.pushed_at,
    }));

  const payload = {
    updatedAt: new Date().toISOString(),
    source: 'github-actions-snapshot',
    repos,
  };

  await writeFile(OUT_PATH, `${JSON.stringify(payload, null, 2)}\n`, 'utf8');
  console.log(`Synced ${repos.length} repositories to ${OUT_PATH}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});

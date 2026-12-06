import { useEffect, useState } from 'react';
import Reveal from './Reveal.jsx';
import { Icon, GithubIcon } from './Icons.jsx';
import { GITHUB_USERNAME, GITHUB_EXCLUDED_REPOS } from '../config/site.js';

// "More Projects" — pulls your 6 most recently updated public repos live from the GitHub API.
// Same rules as before: skips forks, repos without a description, and the ones already featured.
//   fetch failed  → heading + list both hidden
//   nothing left  → list hidden (heading stays, as in the original)
export default function GithubProjects() {
  const [state, setState] = useState({ status: 'loading', repos: [] });

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await fetch(`https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=6`);
        if (!res.ok) throw new Error('GitHub request failed');
        const repos = await res.json();
        const filtered = repos.filter((r) => !r.fork && r.description && !GITHUB_EXCLUDED_REPOS.includes(r.name));
        if (!cancelled) setState({ status: filtered.length ? 'ok' : 'empty', repos: filtered.slice(0, 6) });
      } catch {
        if (!cancelled) setState({ status: 'error', repos: [] });
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const { status, repos } = state;
  const hideList = status === 'empty' || status === 'error';

  return (
    <>
      <Reveal className="github-projects-title" style={status === 'error' ? { display: 'none' } : undefined}>
        <GithubIcon size={15} />More Projects on Future
      </Reveal>
      <div id="github-projects" style={hideList ? { display: 'none' } : undefined}>
        {repos.map((r) => (
          <Reveal key={r.id} className="gh-card">
            <div className="gh-card-name">{r.name}</div>
            <div className="gh-card-desc">{r.description}</div>
            <div className="gh-card-meta">
              {r.language && (
                <span><Icon name="code-2" size={11} />{r.language}</span>
              )}
              <span><Icon name="star" size={11} />{r.stargazers_count}</span>
              <span><Icon name="git-fork" size={11} />{r.forks_count}</span>
            </div>
            <div style={{ marginTop: '.8rem' }}>
              <a href={r.html_url} target="_blank" rel="noopener" className="project-link" style={{ fontSize: '.78rem' }}>
                <GithubIcon size={13} />&nbsp;View on GitHub&nbsp;<Icon name="arrow-right" size={11} />
              </a>
            </div>
          </Reveal>
        ))}
      </div>
    </>
  );
}

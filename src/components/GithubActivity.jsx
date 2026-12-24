import { useEffect, useMemo, useRef, useState } from 'react';
import Reveal from './Reveal.jsx';
import { Icon, GithubIcon } from './Icons.jsx';
import { GITHUB_USERNAME, GITHUB_CONTRIBUTIONS_API } from '../config/site.js';
import { person } from '../data/portfolio.js';

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const LEVELS = [0, 1, 2, 3, 4];

// Dates arrive as YYYY-MM-DD; format them in UTC so no visitor's timezone shifts the day.
const formatDate = (iso, options) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-US', { timeZone: 'UTC', ...options });
const shortDate = (iso) => formatDate(iso, { month: 'short', day: 'numeric' });
const longDate = (iso) => formatDate(iso, { month: 'long', day: 'numeric', year: 'numeric' });
const plural = (n, word) => `${n.toLocaleString('en-US')} ${word}${n === 1 ? '' : 's'}`;

function summarize(days) {
  // rows are Sunday → Saturday, so the first week may start part-way down
  const offset = new Date(`${days[0].date}T00:00:00Z`).getUTCDay();
  const weeks = Math.ceil((offset + days.length) / 7);

  let total = 0;
  let activeDays = 0;
  let streak = 0;
  let longestStreak = 0;
  let best = days[0];
  days.forEach((d) => {
    total += d.count;
    if (d.count > 0) activeDays += 1;
    streak = d.count > 0 ? streak + 1 : 0;
    longestStreak = Math.max(longestStreak, streak);
    if (d.count > best.count) best = d;
  });

  // label a column when its month changes; drop labels that would collide with the next one
  const months = [];
  for (let w = 0; w < weeks; w += 1) {
    const month = Number(days[Math.max(0, w * 7 - offset)].date.slice(5, 7)) - 1;
    if (!months.length || months[months.length - 1].month !== month) months.push({ week: w, month });
  }
  const monthLabels = months.filter((m, i) => (months[i + 1]?.week ?? weeks) - m.week >= 2);

  return { offset, weeks, total, activeDays, longestStreak, best, monthLabels };
}

function Calendar({ days, summary }) {
  const scrollRef = useRef(null);
  const [tip, setTip] = useState(null);

  // on narrow screens the calendar scrolls sideways: start at the most recent weeks
  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollLeft = el.scrollWidth;
  }, []);

  const showTip = (e) => {
    const { index } = e.target.dataset;
    if (index === undefined) {
      setTip(null);
      return;
    }
    const cell = e.target.getBoundingClientRect();
    const box = scrollRef.current.parentElement.getBoundingClientRect();
    const center = cell.left - box.left + cell.width / 2;
    setTip({
      day: days[index],
      left: Math.min(Math.max(center, 95), box.width - 95),
      top: cell.top - box.top,
    });
  };

  const { offset, weeks, total, monthLabels } = summary;
  return (
    <div className="contrib-wrap">
      <div className="contrib-scroll" ref={scrollRef} onScroll={() => setTip(null)} tabIndex={0} role="group" aria-label="Contribution calendar">
        <div
          className="contrib-grid"
          style={{ gridTemplateColumns: `2rem repeat(${weeks}, minmax(0, 1fr))` }}
          role="img"
          aria-label={`${plural(total, 'GitHub contribution')} between ${longDate(days[0].date)} and ${longDate(days[days.length - 1].date)}`}
          onPointerOver={showTip}
          onPointerDown={showTip}
          onPointerLeave={() => setTip(null)}
        >
          {monthLabels.map((m) => (
            <span key={m.week} className="contrib-month" style={{ gridColumn: m.week + 2 }}>{MONTHS[m.month]}</span>
          ))}
          {['Mon', 'Wed', 'Fri'].map((d, i) => (
            <span key={d} className="contrib-day" style={{ gridRow: i * 2 + 3 }}>{d}</span>
          ))}
          {days.map((d, i) => (
            <span
              key={d.date}
              className="contrib-cell"
              data-level={d.level}
              data-index={i}
              style={{ gridColumn: Math.floor((i + offset) / 7) + 2, gridRow: ((i + offset) % 7) + 2 }}
            />
          ))}
        </div>
      </div>
      {tip && (
        <div className="contrib-tip" style={{ left: tip.left, top: tip.top }}>
          <strong>{tip.day.count ? plural(tip.day.count, 'contribution') : 'No contributions'}</strong>
          <span>{formatDate(tip.day.date, { month: 'short', day: 'numeric', year: 'numeric' })}</span>
        </div>
      )}
    </div>
  );
}

// GitHub contribution calendar for the last year, fetched live on each visit.
export default function GithubActivity() {
  const [state, setState] = useState({ status: 'loading', days: [] });

  useEffect(() => {
    const controller = new AbortController();
    (async () => {
      try {
        const res = await fetch(`${GITHUB_CONTRIBUTIONS_API}/${GITHUB_USERNAME}?y=last`, { signal: controller.signal });
        if (!res.ok) throw new Error('Contributions request failed');
        const { contributions } = await res.json();
        if (!contributions?.length) throw new Error('No contribution data');
        setState({ status: 'ok', days: contributions });
      } catch {
        if (!controller.signal.aborted) setState({ status: 'error', days: [] });
      }
    })();
    return () => controller.abort();
  }, []);

  const { status, days } = state;
  const summary = useMemo(() => (days.length ? summarize(days) : null), [days]);

  return (
    <section id="github">
      <Reveal className="section-label">Open Source</Reveal>
      <Reveal as="h2" className="section-title">GitHub <span className="gradient-text">Contributions</span></Reveal>
      <Reveal className="contrib-card">
        {!summary && (
          <p className="contrib-message" role="status">
            {status === 'loading' ? 'Loading contributions…' : "The contribution calendar couldn't be loaded right now. You can see it on my GitHub profile."}
          </p>
        )}
        {summary && (
          <>
            <dl className="contrib-stats">
              <div><dt>Last year</dt><dd>{summary.total.toLocaleString('en-US')} <small>contributions</small></dd></div>
              <div><dt>Active days</dt><dd>{summary.activeDays}</dd></div>
              <div><dt>Longest streak</dt><dd>{plural(summary.longestStreak, 'day')}</dd></div>
              <div><dt>Busiest day</dt><dd>{summary.best.count} <small>on {shortDate(summary.best.date)}</small></dd></div>
            </dl>
            <Calendar days={days} summary={summary} />
          </>
        )}
        <div className="contrib-footer">
          <a href={person.github} className="project-link" target="_blank" rel="noopener">
            <GithubIcon size={15} /> View GitHub profile <Icon name="arrow-right" size={13} />
          </a>
          {summary && (
            <div className="contrib-legend" aria-hidden="true">
              Less {LEVELS.map((l) => <span key={l} className="contrib-cell" data-level={l} />)} More
            </div>
          )}
        </div>
      </Reveal>
    </section>
  );
}

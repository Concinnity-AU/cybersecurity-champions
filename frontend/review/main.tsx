/* Question review sheet: every active challenge on one page, drawn with the
   quiz's own components, plus the answer, explanation and source. Built by
   `npm run review` from the local D1 database. */

import { useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import '../src/styles.css';
import './review.css';
import { Mockup } from '../src/components/Mockup';
import { ScenarioAttachment } from '../src/components/Challenge';
import { AlertIcon } from '../src/components/Icon';
import type {
  ApiOption, ChallengeType, PickStrongerMetadata, ScenarioMetadata, SpotItMetadata,
} from '../src/lib/types';
import challenges from './data/challenges.json';

interface Row {
  key: string;
  type: ChallengeType;
  category: string;
  difficulty: number;
  correct_answer: string;
  metadata: unknown;
  source_note: string | null;
  prompt: string;
  options: ApiOption[];
  explanation: string;
  caveat: string | null;
}

// Optional: review/data/stats.json = { [key]: { n, correct } } from live answers.
const statFiles = import.meta.glob('./data/stats.json', { eager: true, import: 'default' });
const stats = (Object.values(statFiles)[0] || {}) as Record<string, { n: number; correct: number }>;
const metaFiles = import.meta.glob('./data/meta.json', { eager: true, import: 'default' });
const meta = (Object.values(metaFiles)[0] || { source: 'local' }) as { source: 'live' | 'local'; at?: string };
const builtOn = meta.at
  ? new Date(meta.at).toLocaleDateString('en-AU', { day: 'numeric', month: 'short', year: 'numeric' })
  : '';

// What changed in the most recent batch (9 Dec 2026). Update when reviewing a new batch.
const CHANGES: Record<string, string> = {
  personalised_parcel_sms_01: 'New',
  fake_order_refund_email_01: 'New',
  breach_protection_offer_01: 'New',
  safe_account_call_01: 'New',
  real_auspost_sms_01: 'Explanation updated',
  password_length_vs_complexity_01: 'Year updated',
  just_been_scammed_01: 'Answers reworded',
  unexpected_2fa_code_01: 'Answers reworded',
  facebook_friend_loan_01: 'Message and answers rewritten',
  ai_voice_call_01: 'Call and answers rewritten',
  qr_code_parking_01: 'Answers reworded',
  fake_family_emergency_01: 'Messages rewritten',
  fake_seek_job_01: 'Email rewritten',
  fake_mygov_sms_01: 'Text rewritten',
};

const TYPE_LABEL: Record<ChallengeType, string> = {
  spot_it: 'Spot it',
  pick_stronger: 'Pick the stronger',
  scenario: 'What do you do?',
  real_ai: 'Real or AI?',
};
const TYPE_ORDER: ChallengeType[] = ['spot_it', 'scenario', 'real_ai', 'pick_stronger'];

const rows = (challenges as Row[]).slice().sort(
  (a, b) => TYPE_ORDER.indexOf(a.type) - TYPE_ORDER.indexOf(b.type) || a.difficulty - b.difficulty,
);

const Visual = ({ r }: { r: Row }) => {
  if (r.type === 'spot_it') return <Mockup data={r.metadata as SpotItMetadata} />;
  if (r.type === 'pick_stronger') {
    const meta = r.metadata as PickStrongerMetadata;
    return (
      <div className={`pwd pwd--${meta.mode}`}>
        {meta.options.map((o, i) => (
          <div key={o.id} className={`pwd__card pwd__card--${meta.mode}`}>
            {meta.mode === 'string' ? (
              <>
                <span className="pwd__letter">{String.fromCharCode(65 + i)}</span>
                <div className="pwd__value">{o.value}</div>
                <div className="pwd__hint">Shown after answering: {o.hint}</div>
              </>
            ) : (
              <>
                <div className="approach__top">
                  <div className="approach__avatar" style={{ background: o.avatarColor }}>{o.avatar}</div>
                  <div className="approach__name">{o.person}</div>
                </div>
                <p className="approach__line">{o.line}</p>
              </>
            )}
          </div>
        ))}
      </div>
    );
  }
  const meta = r.metadata as ScenarioMetadata;
  return (
    <div className={`scenario ${r.type === 'real_ai' ? 'is-ai' : ''}`}>
      <div className="scenario__card">
        <ScenarioAttachment hint={meta.visual_hint ?? null} attachmentData={meta.attachmentData} />
        <p className="scenario__prompt">{r.prompt}</p>
      </div>
    </div>
  );
};

const Card = ({ r, n }: { r: Row; n: number }) => {
  const s = stats[r.key];
  const showPrompt = r.type === 'spot_it' || r.type === 'pick_stronger';
  return (
    <article className="rv-card" id={r.key}>
      <header className="rv-card__head">
        <span className="rv-num">Q{n}</span>
        <span className={`rv-type rv-type--${r.type}`}>{TYPE_LABEL[r.type]}</span>
        <span className="rv-diff" title={`Difficulty ${r.difficulty} of 3`}>
          {[1, 2, 3].map((d) => <i key={d} className={d <= r.difficulty ? 'on' : ''} />)}
          <span>{['', 'Easy', 'Medium', 'Hard'][r.difficulty]}</span>
        </span>
        {CHANGES[r.key] && <span className="rv-change">{CHANGES[r.key]}</span>}
      </header>
      <div className="rv-card__body">
        <div className="rv-visual"><Visual r={r} /></div>
        <div className="rv-detail">
          {showPrompt && <h2 className="rv-prompt">{r.prompt}</h2>}
          <ul className="rv-options">
            {r.options.map((o) => {
              const right = o.id === r.correct_answer;
              return (
                <li key={o.id} className={right ? 'is-right' : ''}>
                  <span className="rv-mark" aria-hidden="true">{right ? '✓' : ''}</span>
                  <span>{o.label}</span>
                  {right && <span className="sr">(correct answer)</span>}
                </li>
              );
            })}
          </ul>
          <div className="rv-why">
            <h3>Explanation</h3>
            <p>{r.explanation}</p>
          </div>
          {r.caveat && (
            <div className="feedback__caveat rv-caveat" role="note">
              <AlertIcon className="feedback__caveat-icon" />
              <div>
                <div className="feedback__caveat-label">But watch out</div>
                <p>{r.caveat}</p>
              </div>
            </div>
          )}
          <dl className="rv-meta">
            {s && (
              <>
                <dt>Live answers</dt>
                <dd>{Math.round((100 * s.correct) / s.n)}% correct ({s.n} answers)</dd>
              </>
            )}
            {r.source_note && (<><dt>Source</dt><dd>{r.source_note}</dd></>)}
            <dt>Key</dt><dd><code>{r.key}</code></dd>
          </dl>
        </div>
      </div>
    </article>
  );
};

const App = () => {
  const [filter, setFilter] = useState<'all' | 'changed' | ChallengeType>('all');
  const counts = useMemo(() => {
    const c: Record<string, number> = { all: rows.length, changed: 0 };
    rows.forEach((r) => {
      c[r.type] = (c[r.type] || 0) + 1;
      if (CHANGES[r.key]) c.changed += 1;
    });
    return c;
  }, []);
  const shown = rows.filter((r) =>
    filter === 'all' ? true : filter === 'changed' ? !!CHANGES[r.key] : r.type === filter,
  );
  const chips: Array<['all' | 'changed' | ChallengeType, string]> = [
    ['all', 'All'], ['changed', 'New or changed'],
    ...TYPE_ORDER.map((t) => [t, TYPE_LABEL[t]] as [ChallengeType, string]),
  ];

  return (
    <main className="rv">
      <header className="rv-top">
        <div className="rv-top__inner">
          <h1>Quiz question review</h1>
          <p>
            All {rows.length} active questions in the Cybersecurity Champions Challenge, drawn the way
            the quiz shows them, with the right answer ticked and the explanation people see afterwards.
            In the quiz, answer order is shuffled and password hints stay hidden until someone answers.
            Every explanation was tidied on 9 Dec; amber boxes are the catches shown apart from the green verdict.
          </p>
          <p className="rv-top__note">
            {meta.source === 'live'
              ? `Live version, taken from the quiz database on ${builtOn}. Tags show what changed on 9 Dec 2026; live answer rates are from all completed quizzes.`
              : `Draft from a local database${builtOn ? ` (${builtOn})` : ''}: may include changes that aren't live yet.`}
          </p>
          <nav className="rv-chips" aria-label="Filter questions">
            {chips.map(([k, label]) => (
              <button
                key={k}
                type="button"
                className={filter === k ? 'is-on' : ''}
                aria-pressed={filter === k}
                onClick={() => setFilter(k)}
              >
                {label} <span>{counts[k] || 0}</span>
              </button>
            ))}
          </nav>
        </div>
      </header>
      <section className="rv-list">
        {shown.map((r) => <Card key={r.key} r={r} n={rows.indexOf(r) + 1} />)}
      </section>
    </main>
  );
};

createRoot(document.getElementById('root')!).render(<App />);

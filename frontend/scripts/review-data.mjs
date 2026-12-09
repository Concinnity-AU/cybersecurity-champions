// Export every active challenge to review/data/challenges.json for the review
// sheet. `npm run review` reads the LOCAL D1 (apply new migrations locally
// first, to review content before shipping). `npm run review:live` reads the
// PRODUCTION D1 (read-only) to show exactly what players see, and also
// refreshes review/data/stats.json from live answers.
import { execFileSync } from 'node:child_process';
import { mkdirSync, writeFileSync } from 'node:fs';

const sql = [
  'SELECT c.key, c.type, c.category, c.difficulty, c.correct_answer,',
  'c.metadata, c.source_note, t.prompt, t.options, t.explanation, t.caveat',
  'FROM challenges c JOIN challenge_translations t',
  "ON t.challenge_id = c.id AND t.language_code = 'en'",
  'WHERE c.is_active = 1 ORDER BY c.type, c.difficulty, c.key',
].join(' ');

// On Windows npx needs a shell, which splits on spaces, so quote the SQL there.
const win = process.platform === 'win32';
const live = process.argv.includes('--remote');
const query = (q) => JSON.parse(execFileSync(
  'npx',
  ['wrangler', 'd1', 'execute', 'cybersecurity-champions-db', live ? '--remote' : '--local', '--json',
    win ? `"--command=${q}"` : `--command=${q}`],
  { encoding: 'utf8', shell: win, maxBuffer: 32 * 1024 * 1024 },
))[0].results;

const rows = query(sql).map((r) => ({
  ...r,
  metadata: JSON.parse(r.metadata || '{}'),
  options: JSON.parse(r.options || '[]'),
}));

mkdirSync('review/data', { recursive: true });
writeFileSync('review/data/challenges.json', JSON.stringify(rows, null, 2));
writeFileSync('review/data/meta.json', JSON.stringify({ source: live ? 'live' : 'local', at: new Date().toISOString() }));
console.log(`review: exported ${rows.length} active challenges (${live ? 'live' : 'local'})`);

if (live) {
  // Per-question correct rates from live answer logs (anonymous aggregate).
  const stats = {};
  for (const c of query('SELECT answers FROM completions')) {
    for (const a of JSON.parse(c.answers || '[]')) {
      const s = (stats[a.key] ||= { n: 0, correct: 0 });
      s.n += 1;
      s.correct += a.correct ? 1 : 0;
    }
  }
  writeFileSync('review/data/stats.json', JSON.stringify(stats, null, 1));
  console.log(`review: live answer stats for ${Object.keys(stats).length} questions`);
}

// Export every active challenge from the LOCAL D1 database to
// review/data/challenges.json for the review sheet (npm run review).
// Run `npm run db:local:init` (or apply new migrations locally) first, so the
// sheet shows the content you're about to ship.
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
const raw = execFileSync(
  'npx',
  ['wrangler', 'd1', 'execute', 'cybersecurity-champions-db', '--local', '--json',
    win ? `"--command=${sql}"` : `--command=${sql}`],
  { encoding: 'utf8', shell: win, maxBuffer: 32 * 1024 * 1024 },
);
const rows = JSON.parse(raw)[0].results.map((r) => ({
  ...r,
  metadata: JSON.parse(r.metadata || '{}'),
  options: JSON.parse(r.options || '[]'),
}));

mkdirSync('review/data', { recursive: true });
writeFileSync('review/data/challenges.json', JSON.stringify(rows, null, 2));
console.log(`review: exported ${rows.length} active challenges`);

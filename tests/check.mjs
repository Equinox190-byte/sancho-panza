// Mechanical checks, no AI needed. Usage: npm run check
// 1. Vocabulary tables in VOCABULARIO.md and the skill copy must match (fails the run).
// 2. Clear-Spanish files: long sentences and banned phrases (reported, does not fail).
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const read = (p) => fs.readFileSync(path.join(root, p), 'utf8');
let failed = false;

// 1. Vocabulary sync: compare only table rows and the filler line.
const rows = (s) => s.split('\n').filter((l) => l.startsWith('|') || l.startsWith('"')).join('\n');
const vocabRoot = read('VOCABULARIO.md');
const vocabSkill = read('skill/sancho-panza/references/vocabulario.md');
if (rows(vocabRoot) === rows(vocabSkill)) {
  console.log('OK   vocabulary tables in sync');
} else {
  console.log('FAIL vocabulary tables differ: VOCABULARIO.md vs skill/sancho-panza/references/vocabulario.md');
  failed = true;
}

// Banned phrases = "Evitar" column + filler list.
const banned = new Set();
for (const line of vocabRoot.split('\n')) {
  const m = line.match(/^\| ([^|]+) \| [^|]+ \|$/);
  if (m && !/Evitar|---/.test(m[1])) m[1].split(' / ').forEach((x) => banned.add(x.trim().toLowerCase()));
}
for (const m of vocabRoot.matchAll(/"([^"]+)"/g)) if (!m[1].includes('...')) banned.add(m[1].toLowerCase());

// 2. Scan clear-Spanish files.
const files = [
  ...fs.readdirSync(path.join(root, 'benchmark/textos')).filter((f) => f.endsWith('_claro.md')).map((f) => 'benchmark/textos/' + f),
  ...fs.readdirSync(path.join(root, 'benchmark/oficial')).filter((f) => f.endsWith('_claro.md')).map((f) => 'benchmark/oficial/' + f),
  'benchmark/salida/resp_es_claro2.md',
];
const strip = (s) => s.replace(/```[\s\S]*?```/g, '').replace(/`[^`]*`/g, '').replace(/^#+ .*$/gm, '');
for (const f of files) {
  const text = strip(read(f));
  const sentences = text.split(/(?<=[.!?:])\s+|\n+/).map((x) => x.trim()).filter(Boolean);
  const long = sentences.filter((x) => x.split(/\s+/).length > 25).length;
  const low = text.toLowerCase();
  // whole-word match (plus enclitic pronouns like 'visualizarlos'), so 'reutilizar' does not count as 'utilizar'
  const esc = (x) => x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const hits = [...banned].filter((b) => new RegExp(`(?<!\\p{L})${esc(b)}(?:lo|la|los|las|le|les|se|me|te|nos)?(?!\\p{L})`, 'u').test(low));
  console.log(`INFO ${f}: ${sentences.length} sentences, ${long} over 25 words, banned phrases: ${hits.length ? hits.join('; ') : 'none'}`);
}

process.exit(failed ? 1 : 0);

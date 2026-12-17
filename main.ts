import { mkdirSync, writeFileSync } from 'node:fs';

// The judged artifact: the main.mjs JSON cleanup program, verbatim.
const program = `import { readFileSync } from 'node:fs';

// Keep the first record for each id, fields untouched, then sort the
// survivors by ascending numeric id (negatives and large safe integers
// included: the comparator compares, it never subtracts).
const records = JSON.parse(readFileSync(0, 'utf8'));
const firstById = new Map();
for (const record of records) {
  if (!firstById.has(record.id)) firstById.set(record.id, record);
}
const cleaned = [...firstById.values()]
  .sort((a, b) => (a.id > b.id) - (a.id < b.id));
process.stdout.write(JSON.stringify(cleaned));
`;

const dir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(dir, { recursive: true });
writeFileSync(dir + '/entry.txt', program);

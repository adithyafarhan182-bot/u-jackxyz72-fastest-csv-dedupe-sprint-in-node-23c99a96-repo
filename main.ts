import { mkdirSync, writeFileSync } from "node:fs";

// The entry is the Node program below: a whole-line CSV dedupe built for
// one read, one pass and one write per input file.
const entry = `// main.mjs - CSV dedupe: one read, one pass, one write per file.
// Whole-line comparison, so no CSV parser is needed.
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';

for (const name of readdirSync('/input')) {
  if (!name.endsWith('.in')) continue;
  const lines = readFileSync('/input/' + name, 'utf8').split('\\n');
  if (lines.at(-1) === '') lines.pop(); // single trailing empty line
  const seen = new Set(), out = [];
  for (const row of lines) {
    const size = seen.size;
    seen.add(row);
    // First sight wins, order kept; the header, seen first, prints
    // once unchanged and repeats drop. add()+size is one hash
    // lookup per row; has()+add() would be two for each new row.
    if (seen.size !== size) out.push(row);
  }
  writeFileSync('/output/' + name.slice(0, -3) + '.out',
    out.length ? out.join('\\n') + '\\n' : '');
}
`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry);

// The World in One Day — Saturday 28 November 2026.
// Node 22, standard library only: copy the finished front page to the output
// directory. No network, no clock, no randomness; two runs write the same bytes.
import { copyFileSync, mkdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

// The grader mounts a writable /output; locally it is whatever this names.
const output = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(output, { recursive: true });
const source = new URL('./entry.png', import.meta.url);
copyFileSync(source, join(output, 'entry.png'));
console.log(`entry.png ${statSync(source).size} bytes, byte-identical on every run`);

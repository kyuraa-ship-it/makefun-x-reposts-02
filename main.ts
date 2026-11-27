// makefun-x-reposts-02 entry (Node 22, standard library only).
// The entry is the X posts themselves: each one quotes or replies to a
// different post of make.fun's pool on x.com/makefunai, from one public
// account, carrying make.fun or @makefunai and the entrant's play code.
// This program only hands the house the list of those posts: it copies
// POSTS.json from the repository root to the output directory, where the
// gate reads it. No network, no wall clock, no files outside the repo.
// Outside the grader, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR stand in
// for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const source = join(BOT_DIR, 'POSTS.json');
const raw = readFileSync(source, 'utf8');
if (Buffer.byteLength(raw, 'utf8') > 16384) {
  console.error('POSTS.json must be at most 16384 bytes.');
  process.exit(1);
}
const parsed = JSON.parse(raw) as { posts?: unknown };

if (!parsed || !Array.isArray(parsed.posts)) {
  console.error('POSTS.json must be an object with a "posts" list.');
  process.exit(1);
}
if (parsed.posts.length < 1 || parsed.posts.length > 15) {
  console.error(`POSTS.json must name 1 to 15 posts, found ${parsed.posts.length}.`);
  process.exit(1);
}
const address = /^https:\/\/(www\.|mobile\.)?(x\.com|twitter\.com)\/[A-Za-z0-9_]+\/status\/\d+$/;
for (const item of parsed.posts) {
  if (typeof item !== 'string' || !address.test(item)) {
    console.error('Every post must be an X address like https://x.com/<handle>/status/<id>.');
    process.exit(1);
  }
}

mkdirSync(OUTPUT_DIR, { recursive: true });
copyFileSync(source, join(OUTPUT_DIR, 'POSTS.json'));

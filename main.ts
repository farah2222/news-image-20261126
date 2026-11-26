// news-image-20261126 entry (Node 22, standard library only).
// The image is the entry.png beside this file: a flat-colour newspaper
// front page summing up Thursday 26 November 2026, drawn with PIL by
// build_image.py. This program copies it to the output directory.
//
// Local run:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const srcPath = new URL('./entry.png', import.meta.url);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, 'entry.png');

// The source must exist and be non-empty; a missing or truncated source
// would otherwise silently produce an invalid entry.
const srcSize = statSync(srcPath).size;
if (srcSize === 0) {
  console.error(`error: source entry.png is empty (${srcPath})`);
  process.exit(1);
}
copyFileSync(srcPath, outPath);

// Verify the copy landed intact: the output must exist and match the
// source byte-for-byte in size before the entry is considered done.
const outSize = statSync(outPath).size;
if (outSize !== srcSize) {
  console.error(`error: entry.png copy mismatch: expected ${srcSize} bytes, wrote ${outSize} bytes`);
  process.exit(1);
}

// Validate the output is a real PNG: the 8-byte magic signature must be
// 89 50 4E 47 0D 0A 1A 0A. A truncated or mis-copied file would fail here
// instead of reaching the judges as a corrupt entry.
const pngMagic = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
const header = readFileSync(outPath).subarray(0, 8);
if (!header.equals(pngMagic)) {
  console.error(`error: ${outPath} is not a valid PNG (bad magic signature)`);
  process.exit(1);
}

console.log(`wrote ${outPath} (${outSize} bytes, PNG verified)`);

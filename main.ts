// news-image-20261126 entry (Node 22, standard library only).
// The image is the entry.png beside this file: a flat-colour newspaper
// front page summing up Thursday 26 November 2026, drawn with PIL by
// build_image.py. This program copies it to the output directory.
//
// Local run:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
copyFileSync(new URL('./entry.png', import.meta.url), join(outDir, 'entry.png'));

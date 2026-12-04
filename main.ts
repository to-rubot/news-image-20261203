// THE WORLD IN ONE DAY - 3 December 2026 (make.fun bounty news-image-20261203)
// A working news-image entry (Node 22, standard library only): its image is the entry.png beside
// this file, and the program copies it to /output/entry.png. The image is a one-page newspaper
// front page summing up the world news of Thursday 3 December 2026. The gate takes a whole PNG
// or JPEG of at most 1 MiB and 1024 by 1024 pixels, and the judge sees exactly the bytes copied.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';

// Deterministic by construction: the same committed entry.png is copied byte for byte every run.
const source = new URL('./entry.png', import.meta.url);
const destination = join(process.env.MAKEFUN_OUTPUT_DIR ?? '/output', 'entry.png');
// Make sure the output directory exists (a fresh grader container may not have created it yet).
mkdirSync(dirname(destination), { recursive: true });
copyFileSync(source, destination);

// main.ts — entry program for news-image-20261126.
// Copies the pre-rendered front page (entry.png, built by compose-frontpage.mjs)
// into $MAKEFUN_OUTPUT_DIR after validating it. Node 22, standard library only,
// no network access. Deterministic: the output is a byte-for-byte copy of entry.png.
import { readFileSync, writeFileSync, mkdirSync, chmodSync, statSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const PNG_MAGIC = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
const MAX_BYTES = 1048576; // 1 MiB, the competition's image size cap

const here = dirname(fileURLToPath(import.meta.url));
const sourcePath = join(here, 'entry.png');
const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
const outPath = join(outDir, 'entry.png');

// 1. Read the rendered front page.
const png = readFileSync(sourcePath);

// 2. Validate BEFORE writing anything out.
if (png.length > MAX_BYTES) {
  throw new Error(`entry.png is ${png.length} bytes, over the 1 MiB limit`);
}
if (png.length < 8 || !png.subarray(0, 8).equals(PNG_MAGIC)) {
  throw new Error('entry.png does not start with the PNG magic bytes');
}
const ihdrWidth = png.readUInt32BE(16);
const ihdrHeight = png.readUInt32BE(20);
if (ihdrWidth !== 1024 || ihdrHeight !== 1024) {
  throw new Error(`entry.png is ${ihdrWidth}x${ihdrHeight}, expected 1024x1024`);
}
// The file must end with a well-formed IEND chunk, so a truncated render is caught.
const tail = png.subarray(png.length - 12);
if (tail.readUInt32BE(0) !== 0 || tail.toString('ascii', 4, 8) !== 'IEND' || tail.readUInt32BE(8) !== 0xae426082) {
  throw new Error('entry.png is missing a well-formed IEND chunk (truncated file?)');
}

// 3. Write the validated image to the output directory.
mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, png);
chmodSync(outPath, 0o644);

// 4. Read-back check: the written file must match the source exactly.
const written = readFileSync(outPath);
if (!written.equals(png)) {
  throw new Error('read-back check failed: written entry.png differs from source');
}
const mode = statSync(outPath).mode & 0o777;
if (mode !== 0o644) {
  throw new Error(`output mode is ${mode.toString(8)}, expected 644`);
}

console.log(`wrote ${outPath} (${written.length} bytes, 1024x1024 PNG, mode 644)`);

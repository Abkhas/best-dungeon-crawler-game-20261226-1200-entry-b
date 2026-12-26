// SPDX-License-Identifier: MIT
// GEARWARD entrypoint: stage the playable game plus its screenshots into the
// output directory and emit the judge dossier beside them.
import { cpSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const repoRoot = dirname(fileURLToPath(import.meta.url));
const outputDir = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? join(repoRoot, 'out'));

mkdirSync(outputDir, { recursive: true });
for (const folder of ['game', 'screenshots']) {
  cpSync(join(repoRoot, folder), join(outputDir, folder), { recursive: true });
}

const dossier = buildDossier(repoRoot, {
  text_max_bytes: 1_048_576,
  screenshots: { max: 8, max_bytes: 262_144 },
});
writeFileSync(join(outputDir, 'dossier.json'), dossier);
console.log(`GEARWARD staged in ${outputDir}; dossier ${dossier.byteLength} bytes`);

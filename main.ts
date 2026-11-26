// StatAtlas — National Statistics Explorer: the hand-in program.
//
// Node 22, standard library only. The site itself lives in app/
// (plain static files: index.html, one stylesheet, and ES modules
// that draw the charts and wire the controls), and the screenshots
// of it running live in screenshots/. This program hands both in:
// it copies app/ and screenshots/ beside this file into the output
// directory and writes /output/dossier.json there, the summary the
// judge reads, using the vendored make.fun library. Leave
// vendor/makefun-frontend.ts untouched: the scorer rebuilds the
// dossier with its own copy and the two must match byte for byte.
//
// Local check — run it twice and compare the two outputs:
//   mkdir -p out-a out-b
//   MAKEFUN_OUTPUT_DIR=out-a node main.ts
//   MAKEFUN_OUTPUT_DIR=out-b node main.ts
//   diff -r out-a out-b
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output.

import { cpSync, existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

// Where this program's own files live, and where the entry goes.
const repoRoot = fileURLToPath(new URL('.', import.meta.url));
const targetDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Empty the target first, so a stale file from an earlier run can
// never leak into the entry, then hand in the two folders. Clear only
// the entries inside the directory, never the directory itself: the
// grader hands us /output as a mount owned by root, and removing the
// directory itself fails with EPERM for the unprivileged user the
// graded run uses (its /output is writable inside, not deletable).
function prepareTarget(dir) {
  if (existsSync(dir)) {
    for (const entry of readdirSync(dir)) {
      rmSync(join(dir, entry), { recursive: true, force: true });
    }
  }
  mkdirSync(dir, { recursive: true });
}

function handInFolders(from, to) {
  cpSync(join(from, 'app'), join(to, 'app'), { recursive: true });
  mkdirSync(join(to, 'screenshots'), { recursive: true });
  if (existsSync(join(from, 'screenshots'))) {
    cpSync(join(from, 'screenshots'), join(to, 'screenshots'), { recursive: true });
  }
}

// The dossier caps are the scorer's own (see the kit's
// reference/gate.json): the text is capped at 160 KiB, at most 4
// screenshots of 256 KiB each, and app/ stays inside 993 files and
// 16 MiB — with room to spare beside /output's own 1,000-entry and
// 64 MiB caps, which app/, screenshots/ and dossier.json share.
function emitDossier(dir) {
  const dossierBytes = buildDossier(dir, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  });
  writeFileSync(join(dir, 'dossier.json'), dossierBytes);
}

prepareTarget(targetDir);
handInFolders(repoRoot, targetDir);
emitDossier(targetDir);

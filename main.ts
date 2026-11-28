// Household Ledger — the entry program (Node 22, standard library only).
//
// The site is plain static files in app/ (index.html, one stylesheet, ES
// modules, no build step, nothing fetched from another origin). This program
// hands it in: it copies app/ and screenshots/ from beside this file to
// /output and writes /output/dossier.json with the vendored make.fun
// library, which the judge reads. vendor/makefun-frontend.ts is the kit's
// copy, unchanged — the scorer rebuilds the dossier with its own copy and
// requires the two to match byte for byte.
//
// Run it locally with MAKEFUN_OUTPUT_DIR standing in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
cpSync(join(here, 'app'), join(out, 'app'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}
import { buildDossier } from './vendor/makefun-frontend.ts';
import { writeFileSync } from 'node:fs';

// The scorer's own caps (from the kit's gate): only text_max_bytes shapes
// the dossier's text; the other limits refuse an entry the scorer would
// refuse — more than 4 screenshots or one over 256 KiB, more than 993 files
// and directories in app/ or 16 MiB of app files. app/ counts beside
// /output's own 1,000-entry cap, which it shares with screenshots/ and
// dossier.json, so the site is kept small on purpose: seven source files,
// one stylesheet, no images of its own.
writeFileSync(
  join(out, 'dossier.json'),
  buildDossier(out, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  }),
);

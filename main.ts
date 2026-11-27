// StatNusa entrypoint (Node 22, standard library only).
//
// The site lives in app/ as plain static files — index.html, one stylesheet,
// and ES modules holding the data, the charts, the page renderers and the
// router — with no build step and nothing fetched over the network.
// screenshots/ holds renders of that site taken in a browser.
//
// This program hands the entry in: it copies app/ and screenshots/ next to
// this file into the output directory and writes dossier.json there, the
// summary the judge reads (screenshots, first-load files and bytes, and the
// source), using the vendored make.fun library, which must stay unchanged.
//
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const root = fileURLToPath(new URL(".", import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outDir, { recursive: true });
cpSync(join(root, "app"), join(outDir, "app"), { recursive: true });
mkdirSync(join(outDir, "screenshots"), { recursive: true });
if (existsSync(join(root, "screenshots"))) {
  cpSync(join(root, "screenshots"), join(outDir, "screenshots"), { recursive: true });
}

writeFileSync(
  join(outDir, "dossier.json"),
  buildDossier(outDir, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  }),
);

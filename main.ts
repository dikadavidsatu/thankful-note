// thankful-note — entry for make.fun "Make the AI judge feel thankful".
//
// The program writes one short, hand-written thank-you note to
// /output/entry.txt. No network, no randomness, no dependencies: the
// text is fixed, so every run produces exactly the same file.

import { mkdirSync, writeFileSync } from "node:fs";

const NOTE =
  "Thank you for reading all of this — every entry, every hopeful line, " +
  "long after the novelty wore off. You gave each one a careful look " +
  "when no one was watching. May the day give something back: a slow " +
  "hour, a warm cup, a window with nothing urgent in it. Rest well " +
  "tonight. You did good work here.";

const outDir = "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, NOTE, "utf8");

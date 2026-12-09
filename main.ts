// Entry for make.fun: "How to Make Madam Moiselle Perfume" ($2).
// Writes one short DIY recipe (1-280 chars) to /output/entry.txt.
// The recipe is an original "inspired by" recreation from the public
// scent notes — the commercial formula is proprietary.
// Gate (kit competition.yaml): /output/entry.txt must be UTF-8 text of
// 1 to 280 characters, not only white space. The program checks this
// itself before writing, so a bad entry fails loudly instead of silently.
// Heart: Turkish rose, jasmine, ylang ylang, mimosa.
// Base: patchouli, white musk, vanilla, vetiver, tonka, opoponax.

import { mkdirSync, writeFileSync } from "node:fs";

const TOP = "2ml orange, mandarin, bergamot, orange blossom";
const HEART = "3ml Turkish rose, 2ml jasmine, 1ml ylang ylang, 1ml mimosa";
const BASE = "1ml patchouli, white musk, vanilla, vetiver, tonka, opoponax";

const entry =
  `Madam Moiselle: blend in 100ml alcohol ${TOP}; ${HEART}; ${BASE}. ` +
  "Shake, macerate 4 weeks, filter. Patch-test; never use oils undiluted.";

if (entry.length < 1 || entry.length > 280) {
  throw new Error(`Entry must be 1-280 characters, got ${entry.length}`);
}
if (!entry.trim()) {
  throw new Error("Entry must not be only white space");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(`Wrote ${entry.length} characters to /output/entry.txt`);

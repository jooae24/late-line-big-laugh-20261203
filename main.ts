// late-line-big-laugh-20261203: the funniest excuse for being late to work,
// written by hand. Gate: 1-140 characters, one line, a straight-faced excuse
// a boss might actually hear, with the twist landing in the line itself.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LIMIT = 140;
const ENTRY =
  "My car unionized this morning and demanded a four-day week, so I walked.";

const chars = [...ENTRY].length;
if (ENTRY.trim().length === 0) throw new Error("entry is empty");
if (chars > LIMIT) {
  throw new Error(`entry is ${chars} chars, over the ${LIMIT} limit`);
}
if (ENTRY.includes("\n")) throw new Error("entry must be a single line");
if (ENTRY.trim() !== ENTRY) {
  throw new Error("entry has leading or trailing whitespace");
}
// A doubled space reads as a typo, not a joke.
if (/  /.test(ENTRY)) throw new Error("entry has a doubled space");
// The brief rewards a premise the field won't use: no alarm, traffic or dog.
if (/alarm|traffic|my dog|dog ate/i.test(ENTRY)) {
  throw new Error("entry leans on a stock late excuse (alarm/traffic/dog)");
}
if (!/late|walked|car/i.test(ENTRY)) {
  // The brief demands an excuse for being late to work: the line must show it.
  throw new Error("entry should read as a late-for-work excuse");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`OK: ${chars}/${LIMIT} chars written to ${join(outDir, "entry.txt")}`);

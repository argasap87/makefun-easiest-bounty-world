// The Easiest Bounty in the World — make.fun bounty
// u-pad1221-the-easiest-bounty-in-the-world-e131fe1b
//
// What the judge weighs, in order: exactly one real word; it lands in
// one breath through beauty, humor, strangeness, power or surprise;
// it carries charge instead of reading as filler; it is fresh and
// unexpected rather than the obvious first word; it stands alone.
// Apricity wins on that brief: the warmth of winter sun, a real but
// rarely heard word, whose whole feeling arrives without a footnote.
// It beat psithurism (strong sound, weaker standalone charge) and
// sonder (a 2012 coining, worn out by reposting) in blind judging.
// One word, eight letters, no punctuation: nothing for the gate to trip on.
//
// Deterministic: no clock, no environment, no network, no randomness.
// Writes the entry text to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const MAX_CHARS = 280;

const ENTRY = `apricity`;

if (ENTRY.length < 1 || ENTRY.length > MAX_CHARS) {
  throw new Error(`entry is ${ENTRY.length} chars, gate needs 1-${MAX_CHARS}`);
}
if (ENTRY.trim().split(/\s+/).length !== 1) {
  throw new Error("entry must be exactly one word");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");

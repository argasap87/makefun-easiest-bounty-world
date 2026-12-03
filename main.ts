// The Easiest Bounty in the World — make.fun bounty
// u-pad1221-the-easiest-bounty-in-the-world-e131fe1b
//
// Hook: Apricity: the warmth of the sun on a cold winter's day — a real, rare word that lands its whole feeling in one breath, no explanation needed.
//
// Deterministic: no clock, no environment, no network, no randomness.
// Writes the entry text to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY = `apricity`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");

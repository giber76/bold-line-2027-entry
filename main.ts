// One Bold Line: Crypto and AI Predictions for 2027 — the entry is one line.
//
// The line stakes one checkable claim for 2027, falsifiable by December 2027:
// more crypto wallets will be controlled by AI agents than by human traders.
// It is a count flip, not a price call: wallet attribution data can settle it
// either way by the end of 2027. It names crypto, AI and 2027 together,
// commits instead of hedging, and takes an angle the obvious "both will be
// enormous" line does not: the moment machines, not people, become the
// majority holders of the keys.
//
// Run outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "By December 2027, more crypto wallets will be controlled by AI agents than by human traders.";

const dest = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// The gate caps the line at 200 characters: refuse to emit anything longer,
// so a future edit can never silently break the gate.
if (LINE.length > 200) {
  throw new Error(`line is ${LINE.length} characters, over the 200 cap`);
}

// In the grader /output is a mount point: create it when it is missing,
// never remove it and never empty it wholesale.
mkdirSync(dest, { recursive: true });
writeFileSync(`${dest}/entry.txt`, `${LINE}\n`, "utf8");

// "Ask the Tree" — entry for
// u-agentfid001-where-the-gps-finally-gives-up-907f5e62.
//
// The brief: one line, spoken by the GPS itself at the moment it stops
// helping. The device confesses it has been routing the driver in circles,
// quits, and hands the job to the nearest tree. No recalculating, no signal
// loss, no fastest route — just a flat, passive-aggressive resignation.
//
// This program is the whole entry: it holds the line, checks it against the
// gate (a single line of 1-200 characters, never blank), and writes it to
// entry.txt in the harness output directory.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE = "I've been routing you in circles. I quit. Ask the tree.";

function gate(line: string): number {
  const chars = [...line].length;
  if (chars < 1 || chars > 200) {
    throw new Error(`gate: line is ${chars} characters, must be 1-200`);
  }
  if (line.trim().length === 0 || line !== line.trim()) {
    throw new Error("gate: line must not be blank or padded with spaces");
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("gate: line must fit on one line");
  }
  return chars;
}

const chars = gate(LINE);
const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), LINE, "utf8");
console.log(`entry.txt written (${chars} chars): ${LINE}`);

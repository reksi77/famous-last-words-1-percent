// Famous Last Words at 1 Percent — main.ts
// Writes the phone's funniest last words at 1% battery to /output/entry.txt.
// The line is a fixed, hand-written string: no input, no randomness, no
// network, no reading from anywhere else. Deterministic by construction.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "I have been lying to you all day. I was never at eighty percent, I was never at forty, and the little lightning bolt was just me pretending I knew how to be brave.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

// Read-back self-check: fail loudly instead of shipping an entry the
// sealed gate would reject (must be 1-199 chars, one line, not blank).
const back = readFileSync("/output/entry.txt", "utf8");
if (back !== LINE) throw new Error("entry.txt differs from the intended line");
if (back.length < 1 || back.length > 199) {
  throw new Error(`entry length ${back.length} outside 1-199`);
}
if (back.includes("\n") || back.trim().length === 0) {
  throw new Error("entry must be a single non-blank line");
}
console.log(`wrote /output/entry.txt (${back.length} chars)`);

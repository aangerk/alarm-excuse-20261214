// The Funniest One-Line Excuse Your Alarm Clock Gave for Not Waking You
// Entry for the make.fun bounty
// 'u-ishowspeed-the-funniest-one-line-excuse-your-alarm-e6972496' (Dec 2026).
//
// One funny line, in the alarm clock's own voice, excusing itself.
// Node standard library only; deterministic: no network, no randomness,
// no clock. Writes the line to /output/entry.txt (or
// $MAKEFUN_OUTPUT_DIR/entry.txt when set, for local checks).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "I rang at 7; nine snoozes, eyes shut, is a signature — so I went back to sleep on your behalf. Solidarity.";

// Gate self-check: one English line, 1-200 characters, not only white
// space, no link, in the clock's voice with concrete alarm detail.
if (entry.length < 1 || entry.length > 200) throw new Error("length gate");
if (!entry.trim()) throw new Error("blank gate");
if (/[\r\n]/.test(entry)) throw new Error("one-line gate");
if (/https?:\/\/|www\./i.test(entry)) throw new Error("link gate");
if (!/\bI rang\b/.test(entry) || !/snooze/.test(entry))
  throw new Error("voice/detail gate");

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");

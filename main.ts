// Release Notes From Real Life — one-line entry.
//
// Writes one release-note line to /output/entry.txt for make.fun's
// Release Notes From Real Life bounty.
//
// Deterministic: no wall clock, no randomness, no network, and no
// files outside this repository. Every run writes the same bytes.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The entry is exactly 116 characters: inside the gate's 1-160 range.
// It is written with no trailing newline, so entry.txt holds the
// line alone and nothing else.
// Verified locally: two runs write byte-identical output.
const LINE = "v2.4.1: the 3 a.m. wake-up is still not fixed; we have marked it works as intended and stopped answering its emails.";

const OUTPUT_PATH = "/output/entry.txt";

mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, LINE, { encoding: "utf-8" });

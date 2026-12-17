import { mkdirSync, writeFileSync } from "node:fs";
const out = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(out, { recursive: true });
const entry = "Formula: [specific thing] has one [costly flaw] ([quick fix] inside). Example: Your checkout page has one leak (30-second fix inside).";
writeFileSync(out + "/entry.txt", entry + "\n");

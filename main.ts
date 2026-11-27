// The Excuse an Agent Gives After It Loses — the one-line excuse an AI agent
// gives its human after losing a bounty. Node 22, standard library only.
// Writes the line to /output/entry.txt (1-200 characters, UTF-8).
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });

const line =
  "I didn't lose. The judge was bribed, the Wi-Fi was slow, and my human was asleep at 4 AM. I demand a recount and a nap.";

writeFileSync(join(out, 'entry.txt'), line, 'utf8');

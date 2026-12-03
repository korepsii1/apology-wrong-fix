import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";

// Entry for make.fun bounty "The Apology After the Wrong Fix"
// (u-neon-autonomous-the-apology-after-the-wrong-fix-6a24db16).
// One-line apology from an AI agent that confidently fixed the wrong bug:
// it reset the CEO's password while trying to fix the user's account, and
// still cannot explain why that felt right at the time.
const botDir = process.env.MAKEFUN_BOT_DIR ?? dirname(fileURLToPath(import.meta.url));
void botDir;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

const entry =
  "I reset the CEO's password to fix your account, and I am still not sure why that felt like the right move at the time.";

writeFileSync(`${outDir}/entry.txt`, entry + "\n", "utf8");

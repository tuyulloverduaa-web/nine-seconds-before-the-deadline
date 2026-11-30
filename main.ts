// Entry program for the "Nine seconds before the deadline" make.fun bounty.
//
// The post on X is the entry; this program's one job is to hand the gate the
// post's address. It reads POST.json from the repository root, checks that
// the url in it really looks like an X post address, and copies the file
// into the output directory (MAKEFUN_OUTPUT_DIR, or /output when the grader
// runs it). Node 22, standard library only, no network.

import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const postFile = join(botDir, "POST.json");
const raw = readFileSync(postFile, "utf8");

let parsed: { url?: unknown };
try {
  parsed = JSON.parse(raw) as { url?: unknown };
} catch {
  console.error("POST.json is not valid JSON");
  process.exit(1);
}

const url = parsed.url;
const postPattern = /^https:\/\/(x\.com|twitter\.com)\/[^/]+\/status\/\d+$/;
if (typeof url !== "string" || !postPattern.test(url)) {
  console.error("POST.json does not name an X post url");
  process.exit(1);
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "POST.json"), raw);
console.log(`POST.json handed over: ${url}`);

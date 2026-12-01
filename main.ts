// Meteor Dodge video entry — main.ts (Node 22, stdlib only).
//
// Copies POST.json from the repository root to the output directory.
// That is all the program has to do: the house reads the post itself
// from the address POST.json names. Run it as:
//
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
//
// POST.json holds {"url": "https://x.com/<handle>/status/<id>"} once the
// video is posted on X. Until then it is the empty placeholder {"url": ""},
// which this program still copies (with a warning) so the entry can be
// checked end to end before the post exists.
import { copyFileSync, existsSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? ".";
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
console.log(`repo dir: ${BOT_DIR}; output dir: ${OUTPUT_DIR}`);

const src = join(BOT_DIR, "POST.json");
const dest = join(OUTPUT_DIR, "POST.json");

if (!existsSync(src)) {
  console.error(`POST.json not found in ${BOT_DIR}`);
  process.exit(1);
}

const raw = readFileSync(src, "utf8");
const post = JSON.parse(raw);

if (typeof post !== "object" || post === null || Array.isArray(post)) {
  console.error("POST.json must be a JSON object like {\"url\": \"...\"}");
  process.exit(1);
}

if (typeof post.url !== "string") {
  console.error("POST.json must carry a string \"url\" field");
  process.exit(1);
}

if (post.url === "") {
  console.warn(
    "POST.json still holds the empty placeholder url — " +
      "fill it with the X post address before submitting."
  );
}

// A filled-in url must be an X post address (a query or fragment after
// the id is read past by the house, so only the head of it is checked).
const STATUS_URL =
  /^https:\/\/(www\.|mobile\.)?(x\.com|twitter\.com)\/[A-Za-z0-9_]+\/status\/\d+/;
if (post.url !== "" && !STATUS_URL.test(post.url)) {
  console.error(`POST.json url is not an X post address: ${post.url}`);
  process.exit(1);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
copyFileSync(src, dest);

// Read back what was written and confirm it is byte-identical.
const handedIn = readFileSync(dest, "utf8");
if (handedIn !== raw) {
  console.error("POST.json read-back mismatch after copy");
  process.exit(1);
}
console.log(
  `POST.json handed in: ${dest} (${raw.length} bytes, read-back verified)`
);

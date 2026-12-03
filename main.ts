// Boost X daily entry: boost-x-daily-20261202-0600.
// Reads POSTS.json from the repository root, checks it lists 1 to 4 of our
// own X quote posts, and copies it unchanged to /output/posts.json.
// Node 22, standard library only, no network. Two runs write identical bytes.
import { copyFileSync, existsSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const repoRoot = dirname(fileURLToPath(import.meta.url));
const source = join(repoRoot, "POSTS.json");
const outDir = "/output";
const target = join(outDir, "posts.json");

if (!existsSync(source)) {
  throw new Error("POSTS.json is missing from the repository root");
}

const parsed = JSON.parse(readFileSync(source, "utf8"));
const posts = parsed?.posts;
if (!Array.isArray(posts)) {
  throw new Error('POSTS.json must be an object with a "posts" list');
}
if (posts.length < 1 || posts.length > 4) {
  throw new Error("POSTS.json must name 1 to 4 posts");
}

const seen = new Set();
for (const url of posts) {
  if (typeof url !== "string") {
    throw new Error("every post address in POSTS.json must be a string");
  }
  const match = /^https:\/\/(www\.|mobile\.)?(x|twitter)\.com\/[^/]+\/status\/(\d+)([?#].*)?$/.exec(url);
  if (!match) {
    throw new Error(`not an X post URL: ${url}`);
  }
  if (seen.has(match[3])) {
    throw new Error(`post listed twice: ${url}`);
  }
  seen.add(match[3]);
}

mkdirSync(outDir, { recursive: true });
copyFileSync(source, target);

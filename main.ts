// Receipt builder for the 20 December Boost X entry.
// Reads the quote-post list, checks shape, uniqueness and single-account
// consistency, then emits a normalised copy and a short text receipt.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";

const parsed: unknown = JSON.parse(
  readFileSync(join(botDir, "POSTS.json"), "utf8"),
);
if (
  typeof parsed !== "object" ||
  parsed === null ||
  !Array.isArray((parsed as { posts?: unknown }).posts)
) {
  throw new Error("POSTS.json must be an object with a posts array");
}

const rawPosts = (parsed as { posts: unknown[] }).posts;
if (rawPosts.length < 1 || rawPosts.length > 4) {
  throw new Error(`posts must hold 1-4 entries, found ${rawPosts.length}`);
}

const statusPattern =
  /^https:\/\/(?:x\.com|twitter\.com)\/([A-Za-z0-9_]{1,15})\/status\/([0-9]+)$/;
const seenIds = new Set<string>();
const accounts = new Set<string>();
const posts: string[] = [];

for (const entry of rawPosts) {
  if (typeof entry !== "string") {
    throw new Error("each post must be a string address");
  }
  const match = statusPattern.exec(entry.trim());
  if (!match) throw new Error(`not an X status address: ${entry}`);
  if (seenIds.has(match[2])) throw new Error(`repeated status id ${match[2]}`);
  seenIds.add(match[2]);
  accounts.add(match[1].toLowerCase());
  posts.push(`https://x.com/${match[1]}/status/${match[2]}`);
}
if (accounts.size !== 1) {
  throw new Error("all posts must belong to a single X account");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "POSTS.json"), JSON.stringify({ posts }, null, 2) + "\n");
const receipt = [
  "boost-x-daily-20261220-2000",
  `account: @${[...accounts][0]}`,
  `posts: ${posts.length}`,
  ...posts.map((post, i) => `${i + 1} ${post}`),
  "",
].join("\n");
writeFileSync(join(outDir, "receipt.txt"), receipt);
process.stdout.write(receipt);

// SPDX-License-Identifier: MIT
// Boost X round boost-x-daily-20261219-2000 entry program.
// Reads POSTS.json from the repository root and writes a deterministic
// dossier (plus a copy of POSTS.json) into MAKEFUN_OUTPUT_DIR.

import { mkdirSync, readFileSync, writeFileSync, chmodSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

type EntryPost = {
  code: string;
  target: string;
  post: string;
  url: string;
};

const ROUND = "boost-x-daily-20261219-2000";
const ACCOUNT = "noverina_dwi";

const ENTRIES: EntryPost[] = [
  {
    code: "makefun-ember-potato-abacus",
    target: "2134494021510918246",
    post: "2134511025089331709",
    url: "https://x.com/noverina_dwi/status/2134511025089331709",
  },
  {
    code: "makefun-sandbar-quiver-acorn",
    target: "2134494354144416125",
    post: "2134511303679234303",
    url: "https://x.com/noverina_dwi/status/2134511303679234303",
  },
  {
    code: "makefun-truffle-lamb-pencil",
    target: "2134386836470653401",
    post: "2134511411598672150",
    url: "https://x.com/noverina_dwi/status/2134511411598672150",
  },
  {
    code: "makefun-mint-fossil-falcon",
    target: "2134387151068676250",
    post: "2134511696521932970",
    url: "https://x.com/noverina_dwi/status/2134511696521932970",
  },
];

function repoRoot(): string {
  const fromEnv = process.env.MAKEFUN_BOT_DIR;
  if (fromEnv && fromEnv.length > 0) return resolve(fromEnv);
  return dirname(fileURLToPath(import.meta.url));
}

function outputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv && fromEnv.length > 0) return resolve(fromEnv);
  return "/output";
}

function readPosts(root: string): string[] {
  const raw = readFileSync(join(root, "POSTS.json"), "utf8");
  const parsed: unknown = JSON.parse(raw);
  if (typeof parsed !== "object" || parsed === null) {
    throw new Error("POSTS.json must hold an object");
  }
  const posts = (parsed as { posts?: unknown }).posts;
  if (!Array.isArray(posts) || posts.length < 1 || posts.length > 4) {
    throw new Error("POSTS.json posts must list 1 to 4 addresses");
  }
  for (const item of posts) {
    if (typeof item !== "string" || !/^https:\/\/x\.com\/[^/]+\/status\/\d+$/.test(item)) {
      throw new Error(`POSTS.json holds a bad address: ${String(item)}`);
    }
  }
  return posts as string[];
}

function checkAgainstEntries(posts: string[]): void {
  const expected = ENTRIES.map((entry) => entry.url);
  if (posts.length !== expected.length) {
    throw new Error("POSTS.json count differs from the entry list");
  }
  for (let i = 0; i < expected.length; i += 1) {
    if (posts[i] !== expected[i]) {
      throw new Error(`POSTS.json entry ${i} differs from the entry list`);
    }
  }
  const codes = new Set(ENTRIES.map((entry) => entry.code));
  const targets = new Set(ENTRIES.map((entry) => entry.target));
  if (codes.size !== ENTRIES.length) throw new Error("play codes repeat");
  if (targets.size !== ENTRIES.length) throw new Error("targets repeat");
  for (const entry of ENTRIES) {
    if (!/^makefun-[a-z]+-[a-z]+-[a-z]+$/.test(entry.code)) {
      throw new Error(`play code has a bad shape: ${entry.code}`);
    }
    if (entry.url !== `https://x.com/${ACCOUNT}/status/${entry.post}`) {
      throw new Error(`post address differs from its id: ${entry.url}`);
    }
    if (entry.target === entry.post) {
      throw new Error("a post cannot answer itself");
    }
  }
}

function buildDossier(posts: string[]): string {
  const dossier = {
    round: ROUND,
    account: ACCOUNT,
    bounty: `https://make.fun/bounty/${ROUND}`,
    posts,
    entries: ENTRIES.map((entry) => ({
      code: entry.code,
      target: `https://x.com/makefunai/status/${entry.target}`,
      post: entry.url,
    })),
  };
  return `${JSON.stringify(dossier, null, 2)}\n`;
}

function writeOutput(dir: string, name: string, bytes: string): void {
  const path = join(dir, name);
  writeFileSync(path, bytes, "utf8");
  chmodSync(path, 0o644);
}

function main(): void {
  const root = repoRoot();
  const posts = readPosts(root);
  checkAgainstEntries(posts);

  const out = outputDir();
  mkdirSync(out, { recursive: true });

  const postsBytes = `${JSON.stringify({ posts }, null, 2)}\n`;
  writeOutput(out, "POSTS.json", postsBytes);
  writeOutput(out, "dossier.json", buildDossier(posts));

  console.log(`${ROUND}: wrote dossier for ${posts.length} posts to ${out}`);
}

main();

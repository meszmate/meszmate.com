#!/usr/bin/env node
// Scaffold a blog post:  pnpm new "Why terminals are hard"
// Creates content/blog/<slug>.mdx with today's date and valid frontmatter.

import fs from "node:fs";
import path from "node:path";

const title = process.argv.slice(2).join(" ").trim();

if (!title) {
  console.error('Usage: pnpm new "Post title"');
  process.exit(1);
}

const slug = title
  .toLowerCase()
  .normalize("NFD")
  .replace(/[̀-ͯ]/g, "")
  .replace(/[^a-z0-9]+/g, "-")
  .replace(/^-+|-+$/g, "");

if (!slug) {
  console.error("That title has no usable characters for a slug.");
  process.exit(1);
}

const dir = path.join(process.cwd(), "content", "blog");
const file = path.join(dir, `${slug}.mdx`);

if (fs.existsSync(file)) {
  console.error(`Already exists: content/blog/${slug}.mdx`);
  process.exit(1);
}

const date = new Date().toISOString().slice(0, 10);

const body = `---
title: ${JSON.stringify(title)}
summary: ""
date: "${date}"
tags: []
draft: true
---

Write here.
`;

fs.mkdirSync(dir, { recursive: true });
fs.writeFileSync(file, body);

console.log(`content/blog/${slug}.mdx`);
console.log(`http://localhost:4321/blog/${slug}`);
console.log("\nIt's a draft, so it stays out of the build until you flip");
console.log("draft: false. Fill in the summary before publishing; it's what");
console.log("shows on the index and in the RSS feed.");

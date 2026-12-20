#!/usr/bin/env node
// Fails the build if the homepage "Actively working on" panel still has
// placeholder latest-change copy. Production deploys run `npm run build`,
// so this keeps labeled placeholder text off the live site.

import { promises as fs } from "node:fs";
import path from "node:path";
import process from "node:process";

const FILE = path.join(process.cwd(), "content", "now-building.json");

async function main() {
  let raw;
  try {
    raw = await fs.readFile(FILE, "utf8");
  } catch {
    console.error("[check-now-building] missing content/now-building.json");
    process.exit(1);
  }

  let parsed;
  try {
    parsed = JSON.parse(raw);
  } catch {
    console.error("[check-now-building] content/now-building.json is not valid JSON");
    process.exit(1);
  }

  if (typeof parsed !== "object" || parsed === null) {
    console.error("[check-now-building] content/now-building.json must be an object");
    process.exit(1);
  }

  const errors = [];

  if (parsed.latestChangeIsPlaceholder === true) {
    errors.push('latestChangeIsPlaceholder is true');
  }

  if (typeof parsed.latestChange !== "string") {
    errors.push("latestChange must be a string");
  } else if (/placeholder/i.test(parsed.latestChange)) {
    errors.push('latestChange contains the word "Placeholder"');
  }

  if (errors.length > 0) {
    console.error("[check-now-building] placeholder content cannot ship:");
    for (const error of errors) console.error("  - " + error);
    process.exit(1);
  }

  console.log("[check-now-building] OK — latest change is not a placeholder");
}

main().catch((error) => {
  console.error("[check-now-building] unexpected:", error);
  process.exit(1);
});

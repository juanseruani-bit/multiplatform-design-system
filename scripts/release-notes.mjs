/**
 * Lightweight release helper that extracts the latest version section from CHANGELOG.md
 * so release notes and Git tag annotations stay aligned.
 * Usage: npm run release:notes
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const changelogPath = path.resolve(__dirname, "..", "CHANGELOG.md");
const raw = fs.readFileSync(changelogPath, "utf8");

const sections = raw.split(/\n(?=## \[v)/);
const latest = sections.find((s) => s.startsWith("## [v"));

if (!latest) {
  console.error("No versioned section found in CHANGELOG.md");
  process.exit(1);
}

console.log(latest.trim());

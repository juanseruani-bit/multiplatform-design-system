/**
 * Exports resolved semantic tokens as W3C-style JSON snapshots per brand and mode.
 * Usage: npm run tokens:export (after building @ds/tokens)
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");

const { createTokens } = await import(
  pathToFileURL(path.join(root, "packages", "tokens", "dist", "index.js")).href
);

const outDir = path.join(root, "packages", "tokens", "dist", "json");
fs.mkdirSync(outDir, { recursive: true });

const brands = ["indigo", "emerald", "amber"];
const modes = ["light", "dark"];

for (const brand of brands) {
  for (const mode of modes) {
    const tokens = createTokens({ brand, mode });
    const file = path.join(outDir, `tokens.${brand}.${mode}.json`);
    fs.writeFileSync(file, JSON.stringify(tokens.semantic, null, 2) + "\n");
  }
}

console.log(`Exported ${brands.length * modes.length} token JSON snapshots to ${outDir}`);

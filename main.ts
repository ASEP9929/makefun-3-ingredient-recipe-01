import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Roast sweet potatoes halved, cut-side down at 220°C for 35 min, till mahogany; spoon over white miso whipped into browned butter: caramel-sweet, salty, nutty.";

const chars = [...line].length;
if (chars < 1 || chars > 160 || line.trim() !== line) {
  throw new Error(`entry line must be 1-160 characters, got ${chars}`);
}
if (/[\r\n]/.test(line)) {
  throw new Error("entry must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");

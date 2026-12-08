import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "BTC grinds up to $48,900 tomorrow, wicks $49,400 on short covering, then fades to close near $48,200 as spot bids thin out above the range. Catalyst: ETF-flow headlines after the US cash open; a 4h close below $46,800 invalidates the call.";

const sentences = (entry.match(/[.!?]/g) ?? []).length;
if (sentences < 1 || sentences > 2) throw new Error("entry must be 1-2 sentences");

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n");
console.log(entry);

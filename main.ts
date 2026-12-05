import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

// ETH price call for tomorrow: liquidation exhaustion plus short covering
// in thin weekend books, with a hard invalidation at today's low.
const entryParts = [
  "ETH bounces to $1,470 tomorrow. ",
  "Today's flush burned $692M in long liquidations, ",
  "86% of all liquidations, while BTC bounced 9% off its $40,833 low ",
  "and held into the close: forced sellers are spent, ",
  "so thin weekend books let short covering chase the $1,549 prior close. ",
  "The $70M of ETF outflows caps the move there. ",
  "Invalidation: an hourly close below $1,240, today's low, ",
  "means the flush is not finished and the bounce call is wrong.",
];
const entry = entryParts.join("");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const entryFile = join(outDir, "entry.txt");
mkdirSync(outDir, { recursive: true });
writeFileSync(entryFile, entry, "utf8");

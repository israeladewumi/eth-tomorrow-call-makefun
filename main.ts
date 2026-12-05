// Tomorrow's ETH call: a relief bounce after a liquidation flush.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const callParts = [
  "ETH closes tomorrow near $1,480. ",
  "Today's $692M long-liquidation flush (86% of all liquidations) looks largely spent, and BTC bouncing about 9% off its $40,833 low says forced selling is easing rather than building. ",
  "On thin weekend books, short covering alone can carry ETH back toward Friday's $1,549 close, though $70M of spot ETF outflows caps the move below it. ",
  "Invalidated by an hourly close below today's $1,243 low.",
];

const targetDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(targetDir, { recursive: true });
writeFileSync(join(targetDir, "entry.txt"), callParts.join(""));

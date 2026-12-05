// SPDX-License-Identifier: MIT
// Bitcoin Price Tomorrow: one number, one reason.
// Writes a single deterministic prediction to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "$41,850 — forced selling after the Dec 5 liquidation flush and a second straight day of ETF outflows drives BTC through the round-number floor to retest the Dec 5 low.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");

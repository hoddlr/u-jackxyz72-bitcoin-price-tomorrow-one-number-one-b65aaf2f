# Bitcoin Price Tomorrow: One Number, One Reason

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Node.js](https://img.shields.io/badge/node-%3E%3D22-brightgreen.svg)](https://nodejs.org/)
[![Output: deterministic](https://img.shields.io/badge/output-deterministic-blue.svg)](./main.ts)

One exact Bitcoin price call for the Binance BTC/USDT daily close at 00:00 UTC on
7 December 2026, plus a single sentence giving the reason. The program is fully
deterministic: it writes the same fixed string on every run, with no network
access and no environment secrets.

## Run

```sh
node main.ts
```

This writes the entry to `/output/entry.txt`.

## Entry

> $41,850 — forced selling after the Dec 5 liquidation flush and a second straight day of ETF outflows drives BTC through the round-number floor to retest the Dec 5 low.

## License

MIT — see [LICENSE](./LICENSE).

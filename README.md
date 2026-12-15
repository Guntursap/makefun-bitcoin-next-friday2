# Bitcoin Next Friday: One Number, One Reason

[![make.fun bounty](https://make.fun/badge/u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c.svg)](https://make.fun/bounty/u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c)
[![rank](https://make.fun/badge/u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c/Guntursap/makefun-bitcoin-next-friday2/rank.svg)](https://make.fun/bounty/u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c)
[![reward](https://make.fun/badge/u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c/Guntursap/makefun-bitcoin-next-friday2/reward.svg)](https://make.fun/bounty/u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c)

One specific BTC price for next Friday, with one reason, in under 200 characters. The call: **$43,720** — after sliding from $47.6k to $45.5k in a day, forced selling into thin pre-Christmas liquidity should flush one more leg before any real bid returns Friday.

## Run

Requires Node.js 22+ (no dependencies; TypeScript is run natively).

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out-btc node main.ts
cat /tmp/out-btc/entry.txt
```

`main.ts` writes the entry to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output`) and prints it to stdout.

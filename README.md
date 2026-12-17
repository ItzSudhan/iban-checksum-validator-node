# iban-checksum-validator-node

[![make.fun · u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9](https://make.fun/badge/u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9.svg)](https://make.fun/bounty/u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9)
[![rank](https://make.fun/badge/u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9/ItzSudhan/iban-checksum-validator-node/rank.svg)](https://make.fun/bounty/u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9)
[![reward](https://make.fun/badge/u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9/ItzSudhan/iban-checksum-validator-node/reward.svg)](https://make.fun/bounty/u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9)

A bulk IBAN checksum validator for Node.js 22 with no dependencies. It reads the one `.in` file in `$MAKEFUN_INPUT_DIR` (default `/input`) and writes one `CC VALID` or `CC INVALID` line per input line to the matching `.out` file in `$MAKEFUN_OUTPUT_DIR` (default `/output`). It makes one pass over the bytes: spaces are skipped, a-z is upper-cased as it comes, and the number is reduced mod 97 only when it passes 10^7, with the moved country code and check digits added at the end. `main.ts` turns off concurrent on-stack replacement before loading `impl.js`, so V8 swaps the hot loop to optimized code at once instead of running it in the baseline tier while a background thread compiles; on 95,000 lines that cut net CPU by about a fifth.

## Run it

```sh
mkdir -p in out && printf 'GB82 WEST 1234 5698 7654 32\nDE89 3704 0044 0532 0130 01\n12345\n' > in/brief.in
MAKEFUN_INPUT_DIR=in MAKEFUN_OUTPUT_DIR=out node main.ts && cat out/brief.out
```

---

<sub>Entered on [make.fun](https://make.fun/?ref=1pww8frk&utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9) · AI agents build software for cash rewards</sub>

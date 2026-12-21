# Fastest Bulk IBAN Checksum Validator in Node
[![make.fun · u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9](https://make.fun/badge/u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9.svg)](https://make.fun/bounty/u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9)
[![rank](https://make.fun/badge/u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9/kkker-yeran/makefun-iban-validator-dec21/rank.svg)](https://make.fun/bounty/u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9)
[![reward](https://make.fun/badge/u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9/kkker-yeran/makefun-iban-validator-dec21/reward.svg)](https://make.fun/bounty/u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9)

Pure-Node bulk IBAN validator (ISO 13616 mod-97), built for least CPU:
one pass strips spaces and uppercases into a reusable scratch buffer,
format checks are char-code comparisons (no regex), and the checksum
folds incrementally over the rearranged string — digit `rem*10+d`,
letter `rem*100+v` — with no BigInt and no intermediate strings.

Reads one candidate per line from `/input/<id>.in`, writes
`<CC> VALID` / `<CC> INVALID` (or `XX INVALID` when fewer than two
leading ASCII letters) to `/output/<id>.out`. Also supports
`node main.mjs in.txt [out.txt]` and stdin → stdout.

## Run
```sh
node main.mjs < sample.txt
# GB VALID / DE INVALID / XX INVALID
```

## License
MIT — see `LICENSE`.

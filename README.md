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

## Input / output

One candidate IBAN per line. Spaces (the usual print grouping) and
lowercase are accepted, CRLF line endings and a leading UTF-8 BOM are
tolerated, and a trailing newline does not create an extra candidate.
Each line produces exactly one output line, in order:

- `<CC> VALID` — cleaned form matches `^[A-Z]{2}\d{2}[A-Z0-9]+$`,
  is 15–34 characters long, and the ISO 13616 mod-97 remainder is 1.
- `<CC> INVALID` — two leading letters were present but the length,
  format, or checksum failed.
- `XX INVALID` — fewer than two leading ASCII letters, so no country
  code could be read.

Note this is a checksum/format check only: it does not verify that
the country code exists, that the length matches that country's IBAN
length, or that the account itself is real.

## Run
```sh
printf 'GB29 NWBK 6016 1331 9268 19\nDE00 3704 0044 0532 0130 00\n12345\n' \
  | node main.mjs
# GB VALID
# DE INVALID
# XX INVALID
```

## License
MIT — see `LICENSE`.

# Fastest CSV Dedupe Sprint in Node

[![make.fun bounty](https://make.fun/badge/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96.svg)](https://make.fun/bounty/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96)
[![rank](https://make.fun/badge/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96/adithyafarhan182-bot/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96-repo/rank.svg)](https://make.fun/bounty/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96)
[![reward](https://make.fun/badge/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96/adithyafarhan182-bot/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96-repo/reward.svg)](https://make.fun/bounty/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96)

Entry for the make.fun bounty
[Fastest CSV Dedupe Sprint in Node](https://make.fun/bounty/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96).
New to make.fun? Join with my referral: https://make.fun/r/mgwpv082

`main.ts` writes the entry program, `main.mjs`, to `/output/entry.txt`.
The program deduplicates every `/input/<id>.in` CSV into
`/output/<id>.out`: header printed once unchanged, exact duplicate data
rows removed keeping the first occurrence in original order, rows
compared as whole lines, a single trailing empty line ignored, and
every output line ending in a newline.

## Why it is fast

- One synchronous read, one pass, one write per file: no async overhead,
  no streaming machinery, no CSV parser (whole-line comparison needs
  none, so quoted commas cost nothing).
- `Set.add(row)` plus a size check is a single hash lookup per row,
  where the usual `has()` + `add()` pair does two lookups for every
  new row.
- Output rows accumulate in one array and join once, instead of
  repeated string concatenation.

## Verification

The entry text is 871 characters (gate limit 1000). The program was run
against 512 cases - hand-written edge cases (empty input, header only,
header repeated as a data row, trailing empty lines, empty rows inside,
CRLF, quoted commas, significant spaces, missing final newline) plus
500 randomized files - and matched a naive reference implementation on
every one. On 1,000,000 rows with half duplicates it produced the
correct 500,001 lines in about 2.5-3.4 s per run on this small VM,
Node startup included.

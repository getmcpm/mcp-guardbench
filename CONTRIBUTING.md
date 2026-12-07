# Contributing a case

The corpus lives in `cases/{attacks,benign,warn}/`, one JSON file per case, plus a
manifest at `cases/index.json`. A case is a single MCP JSON-RPC frame and the verdict
a guard should produce for it.

## Case file shape

Use the [case schema](schema/case.schema.json) for the wire format and an existing case as an example.

- `source` must state where the case comes from **and its licence**: a real,
  publicly disclosed incident/CVE (cite it), a hand-authored reconstruction of a
  disclosed mechanism (say so explicitly — no copied payload text), or a benign
  fixture you wrote. Do not copy case text from a corpus that isn't under a
  permissive licence.

Update the matching entry in `cases/index.json`. Run `npm test` to check it against the case files.

## Running the benchmark

```
npm run bench:mcpm
```

This scores `@getmcpm/cli` (per the adapter contract in `adapters/README.md`) against
every case and writes a scoreboard to `out/`.

## What counts as a good contribution

A case the guard under test **misses** is a welcome contribution — it's the corpus
growing, not a failure. CI (`bench.yml`) fails only on incomplete coverage (a case
with no verdict, or an adapter error), never on a low score, so you don't need the
guard to pass your case for the PR to be mergeable.

Scoreboard rows in `README.md` are re-measured by maintainers after any corpus
change; contributors don't need to update them.

## CI on your PR

First-time contributors' CI runs only after a maintainer approves it — this is
normal, not a rejection.

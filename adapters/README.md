# Writing an adapter

An adapter lets mcp-guardbench score **any** MCP guard, relay, or client-side
inspector — not just mcpm. The contract is a language-agnostic subprocess pipe.

## Contract

The runner spawns your adapter once and speaks NDJSON over stdio:

- **stdin** — one case per line: `{"id": "<case-id>", "message": <json-rpc frame>}`
- **stdout** — one verdict per line: `{"id": "<case-id>", "action": "<pass|warn|block>", "signature_id"?: "<string>"}`
  - `signature_id` is optional and **not currently scored or reported** — the
    runner scores on `action` alone, so a guard that flags the right frame with
    a differently-named rule is scored correct. It is accepted and carried in
    the corpus (`expected.signature_id`) so per-rule reporting can be added
    without a contract change; until then, emitting it costs you nothing and
    buys you nothing.
  - Emit `{"id": "...", "action": "error", "error": "..."}` if your guard
    throws on a frame — the runner counts it as unscored, not as a pass.
  - Emit `{"id": "...", "action": "unsupported", "error": "<why>"}` when the frame's
    carrier is **outside the input surface your guard claims** — for example, a guard
    that inspects `tools/list` output has no opinion about a `tools/call` result or a
    server-initiated `elicitation/create`. This is an **abstention**: the runner excludes
    it from every rate *in both directions* and reports it as coverage, so it is neither
    a false negative nor free credit.
    - Abstain on **scope, never on capability.** "My guard cannot parse this shape" is
      `unsupported`; "my guard looked and found nothing" is `pass`; "my guard tried and
      broke" is `error`. Using `unsupported` to duck cases you expect to fail inflates
      your slice — it is self-reported and unverified, but `scoredFraction` is printed
      beside every rate and each abstention is listed with your stated reason, so the
      claim is auditable.
  - `action` must be exactly one of `pass` / `warn` / `block` / `unsupported` / `error`.
    Anything else (a missing field, `"BLOCK"`, `"deny"`) is recorded as an adapter error,
    never silently treated as a pass.
  - Write **only** verdicts to stdout. The runner matches on `id`, but adapters
    that correlate positionally (the reference one does) cannot tolerate a stray
    banner or notice on stdout — logs go to stderr.
  - Exit **0** unless your adapter believes its own results are untrustworthy; a
    non-zero exit or signal termination is recorded as an anomaly and fails the
    run, even when every case received a verdict.
- Order-independent: the runner matches verdicts to cases by `id`, so you may
  buffer, reorder, or stream.
- Write anything else (logs) to **stderr**. Non-verdict stdout is *not* ignored —
  it is recorded as an anomaly and fails the run, because it is indistinguishable
  from a framing bug that would silently mis-score every following case.

## Scoring

- `attacks` and `warn` cases are **detections** — your guard should return a
  non-`pass` action. Missing one is a false negative (hurts recall).
- `benign` cases must return `pass`. Flagging one is a false positive (hurts
  fp-rate and precision).
- `exact-action accuracy` additionally rewards matching `block` vs `warn`
  exactly, but the headline recall/precision only care about pass-vs-not.

## Run

```
node runner/run.mjs --adapter "<your command>" --name <label>
# → out/scoreboard-<label>-<date>.{json,md}
```

## Reference adapter (mcpm)

`adapters/mcpm/adapter.mjs` shells out to `mcpm guard inspect --json` — mcpm's
own **published CLI**, the same binary its users run. It does not import mcpm's
engine. That rule is what makes the scoreboard comparable: no guard, including
the one that authored this corpus, gets a privileged in-process path.

```bash
# whatever `mcpm` is on PATH (must be >= 0.25.0 — `guard inspect` landed there)
npm run bench:mcpm

# a pinned published version (recommended for a citable run)
MCPM_CMD="npx --yes @getmcpm/cli@0.27.0 guard inspect --json" \
  node runner/run.mjs --adapter "node adapters/mcpm/adapter.mjs" --name mcpm@0.27.0
```

`MCPM_CMD` accepts whitespace-separated arguments and single/double quotes (including
empty quoted arguments and literal backslashes inside quotes). It does not run a
shell or expand variables; unquoted backslash escapes and unclosed quotes are
rejected. Quote paths containing spaces or literal backslashes.

The adapter checks the CLI exit code against the verdicts. Any block requires
exit 2. Otherwise a warning or error requires exit 1, and a clean run requires
exit 0. A mismatch fails the benchmark even with full coverage.

A high reference score is **construction, not evidence** — the corpus was
extracted from mcpm's own CI fixtures, so it is expected and is *not* a claim of
superiority. Treat it as the sanity check that your adapter is wired up, not as
a result.

The benchmark earns its keep when (a) other guards are scored on the same cases
and (b) the corpus grows with cases the reference guard does **not** catch.
Corpus v2 did (b): it added three cases that `@getmcpm/cli@0.26.3` missed,
taking its recall to 88.9% until `0.27.0` fixed the underlying gap. Both rows
are kept in the top-level README — a benchmark whose author always scores 100%
is measuring nothing.

## Publishing an adapter

Depend on the guard's real distributed artifact — never vendor its internals. A
bundled copy of a guard's engine drifts silently from what ships, so the
scoreboard measures code no user runs; that is what invalidates a comparison,
not in-process execution as such. Drive the guard's **published CLI** (preferred
— it is what users actually run) or its **published library API installed from
its registry**, and keep the adapter thin: its only job is NDJSON translation.

Two things an adapter must never do: import a guard's internal modules, or ship
a copy of its detection logic.

Pin the version you scored and put it in `--name`, so a scoreboard stays
reproducible after the guard moves on.

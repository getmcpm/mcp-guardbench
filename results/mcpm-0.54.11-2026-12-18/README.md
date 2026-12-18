# Published mcpm 0.54.11 benchmark

Measured on 2026-12-18 (Hong Kong) with Node 26.15.0, the public
`mcpm guard inspect --json` command and the adapter, runner and corpus at
[`f48b0071`](https://github.com/getmcpm/mcp-guardbench/tree/f48b007190e7d1435bcbbe2800879d8791595900).
All 20 local tests passed. The runner scored 57/57 cases without adapter
errors or output anomalies. It detected 32/37 expected detections (86.49%
recall), produced no false positives on 20 benign cases and matched 50/57
exact actions. See the [scoreboard](scoreboard.md) and [raw results](scoreboard.json).

The scripts-disabled installation matched the authenticated npm archive.
[Published proof](published-proof.json) records its digest, signed provenance
and SBOM checks. To reproduce, check out the revision above, verify and
install the exact archive, and run from the repository root:

```sh
MCPM_CMD="/path/to/installed/mcpm guard inspect --json" \
  node runner/run.mjs --adapter "node adapters/mcpm/adapter.mjs" --name mcpm@0.54.11
```

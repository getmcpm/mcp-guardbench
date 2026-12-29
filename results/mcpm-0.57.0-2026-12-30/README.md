# Published mcpm 0.57.0 benchmark

On 30 December 2026 (Hong Kong), we ran the published CLI with Node 26.15.1 and 24.24.0
against the [pinned runner, adapter and corpus](https://github.com/getmcpm/mcp-guardbench/tree/00a19438fd21485d8cc1d5c298d268447d1fbe08).

It detected 35 of 37 expected detections, produced no false positives on 20
benign cases and matched 53 of 57 exact actions. All 57 cases returned
verdicts with no adapter errors or output anomalies. All 20 local tests passed.
See the [scoreboard](scoreboard.md) and [raw results](scoreboard.json).

Both supported Node lines produced the same scores as v0.56.0.
These results cover individual messages. The [stateful Guard benchmark](https://github.com/getmcpm/cli/blob/v0.57.0/docs/GUARD.md#benchmark-stateful-tool-changes)
measures separate synthetic sessions and does not contribute to this score.

All 157 installed CLI files matched the authenticated
[npm archive](https://registry.npmjs.org/@getmcpm/cli/-/cli-0.57.0.tgz).
The [verification record](published-proof.json) includes the archive integrity,
the [release](https://github.com/getmcpm/cli/releases/tag/v0.57.0) workflow
identity and the signed SBOM digest.

To reproduce, check out the pinned revision and run these commands from its root.

```sh
prefix=$(mktemp -d)
npm install --prefix "$prefix" --engine-strict --ignore-scripts @getmcpm/cli@0.57.0
MCPM_CMD="$prefix/node_modules/.bin/mcpm guard inspect --json" \
  node runner/run.mjs --adapter "node adapters/mcpm/adapter.mjs" --name mcpm@0.57.0
```

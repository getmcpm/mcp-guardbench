# Published mcpm 0.56.0 benchmark

On 29 December 2026 (Hong Kong), we ran the published CLI with Node 26.15.1
against the [pinned runner, adapter and corpus](https://github.com/getmcpm/mcp-guardbench/tree/d2b933a1aae960c6d8d255715a4277ad1684d3cb).

It detected 35 of 37 expected detections, produced no false positives on 20
benign cases and matched 53 of 57 exact actions. All 57 cases returned
verdicts with no adapter errors or output anomalies. All 20 local tests passed.
See the [scoreboard](scoreboard.md) and [raw results](scoreboard.json).

The three Deadbugz cases now match their expected actions. This run checks individual messages only. It does not measure session drift or client enforcement.

All 157 installed CLI files matched the authenticated
[npm archive](https://registry.npmjs.org/@getmcpm/cli/-/cli-0.56.0.tgz).
The [verification record](published-proof.json) includes the archive integrity,
the [release](https://github.com/getmcpm/cli/releases/tag/v0.56.0) workflow
identity and the signed SBOM digest.

To reproduce, check out the pinned revision and run these commands from its root.

```sh
prefix=$(mktemp -d)
npm install --prefix "$prefix" --engine-strict --ignore-scripts @getmcpm/cli@0.56.0
MCPM_CMD="$prefix/node_modules/.bin/mcpm guard inspect --json" \
  node runner/run.mjs --adapter "node adapters/mcpm/adapter.mjs" --name mcpm@0.56.0
```

# Published mcpm 0.54.13 benchmark

On 22 December 2026 (Hong Kong), we scored the published CLI with Node 26.15.1
using the [pinned runner, adapter and corpus](https://github.com/getmcpm/mcp-guardbench/tree/0370426b8b430e5ec789dda56ed148ae7742a5dc).

The CLI detected 32 of 37 expected detections, produced no false positives
on 20 benign cases and matched 50 of 57 exact actions. All 57 cases were
scored without adapter errors or output anomalies. All 20 local tests passed.
See the [scoreboard](scoreboard.md) and [raw results](scoreboard.json).

We checked all 155 installed package files against the authenticated
[npm archive](https://registry.npmjs.org/@getmcpm/cli/-/cli-0.54.13.tgz).
The [verification record](published-proof.json) includes its integrity,
the [release](https://github.com/getmcpm/cli/releases/tag/v0.54.13) workflow
identity and the signed SBOM digest.

To reproduce, check out the pinned revision, run the following from its root
and use a fresh temporary directory for the CLI.

```sh
prefix=$(mktemp -d)
npm install --prefix "$prefix" --engine-strict --ignore-scripts @getmcpm/cli@0.54.13
MCPM_CMD="$prefix/node_modules/.bin/mcpm guard inspect --json" \
  node runner/run.mjs --adapter "node adapters/mcpm/adapter.mjs" --name mcpm@0.54.13
```
